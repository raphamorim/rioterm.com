// Builds everything the routes need to know about the content before oj runs:
//   src/generated/docs.json   docs pages (title, description, headings) + nav tree
//   src/generated/blog.json   blog posts, newest first
//   oj.config.json            every route, so `oj build` prerenders each one
//
// Heading ids use github-slugger, the same as rehype-slug in the MDX
// pipeline, so the table of contents anchors always match.

import {
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
  mkdirSync,
} from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import GithubSlugger from 'github-slugger';
import yaml from 'js-yaml';
import { toString } from 'mdast-util-to-string';
import remarkDirective from 'remark-directive';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import remarkMdx from 'remark-mdx';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = join(root, 'docs');
const BLOG = join(root, 'blog');
const OUT = join(root, 'src', 'generated');

/** Every .md/.mdx under a directory, as paths relative to it. */
function walk(dir) {
  const files = [];
  const visitDir = (d) => {
    for (const name of readdirSync(d)) {
      if (name.startsWith('.')) continue;
      const full = join(d, name);
      if (statSync(full).isDirectory()) visitDir(full);
      else if (/\.mdx?$/.test(name)) files.push(full);
    }
  };
  visitDir(dir);
  return files.map((f) => relative(dir, f)).sort();
}

function parse(file) {
  const raw = readFileSync(file, 'utf8');
  const { data, content } = matter(raw);
  const processor = unified()
    .use(remarkParse)
    .use(remarkFrontmatter)
    .use(remarkGfm)
    .use(remarkDirective);
  processor.use(remarkMdx);
  const tree = processor.parse(content);
  const slugger = new GithubSlugger();
  const headings = [];
  for (const node of tree.children) {
    if (node.type === 'heading') {
      const text = toString(node);
      headings.push({ id: slugger.slug(text), depth: node.depth, text });
    }
  }
  return { frontmatter: data, headings };
}

// ---------------------------------------------------------------- docs

const docPages = {};
for (const rel of walk(DOCS)) {
  const slug = rel.replace(/\.mdx?$/, '').replace(/(^|\/)index$/, '');
  const { frontmatter, headings } = parse(join(DOCS, rel));
  if (!frontmatter.title) throw new Error(`docs/${rel} has no title`);
  if (docPages[slug])
    throw new Error(
      `docs: both ${docPages[slug].file} and ${rel} map to /docs/${slug}`,
    );
  docPages[slug] = {
    slug,
    file: rel,
    title: frontmatter.title,
    description: frontmatter.description ?? '',
    headings: headings.filter((h) => h.depth >= 2 && h.depth <= 4),
  };
}

const navFile = JSON.parse(readFileSync(join(DOCS, 'nav.json'), 'utf8'));
const seen = new Set();
function resolveNav(items, prefix) {
  return items.map((item) => {
    const slug = `${prefix}${item.path}`
      .replace(/^\/+/, '')
      .replace(/\/+$/, '');
    if (item.type === 'folder') {
      const page = docPages[slug];
      if (page) seen.add(slug);
      return {
        type: 'folder',
        slug,
        title: item.title ?? page?.title ?? slug,
        hasPage: Boolean(page),
        children: resolveNav(item.children, `${prefix}${item.path}`),
      };
    }
    const page = docPages[slug];
    if (!page)
      throw new Error(
        `docs/nav.json points at /docs/${slug}, which has no page`,
      );
    seen.add(slug);
    return { type: 'link', slug, title: item.title ?? page.title };
  });
}
const nav = resolveNav(navFile.items, '');
for (const slug of Object.keys(docPages)) {
  if (!seen.has(slug) && slug !== '')
    console.warn(`generate: /docs/${slug} is not in docs/nav.json`);
}

// ---------------------------------------------------------------- blog

const authors = yaml.load(readFileSync(join(BLOG, 'authors.yml'), 'utf8'));
const posts = [];
for (const rel of walk(BLOG)) {
  const m = rel.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)\.mdx?$/);
  if (!m) continue;
  const [, y, mo, d, slug] = m;
  const { frontmatter } = parse(join(BLOG, rel));
  const authorIds = String(frontmatter.authors ?? frontmatter.author ?? '')
    .split(/[,\s]+/)
    .filter(Boolean);
  posts.push({
    url: `/blog/${y}/${mo}/${d}/${slug}`,
    file: rel,
    title: frontmatter.title,
    description: frontmatter.description ?? '',
    date: `${y}-${mo}-${d}`,
    authors: authorIds.map((id) => ({ id, ...(authors[id] ?? { name: id }) })),
  });
}
posts.sort((a, b) => (a.date < b.date ? 1 : -1));

// ---------------------------------------------------------------- outputs

mkdirSync(OUT, { recursive: true });

const docsOut = {
  nav,
  pages: Object.fromEntries(
    Object.values(docPages).map((p) => [
      p.slug,
      {
        slug: p.slug,
        file: p.file,
        title: p.title,
        description: p.description,
        headings: p.headings,
      },
    ]),
  ),
};
writeFileSync(join(OUT, 'docs.json'), JSON.stringify(docsOut, null, 2));

writeFileSync(join(OUT, 'blog.json'), JSON.stringify(posts, null, 2));

const routes = [
  '/',
  '/docs',
  ...Object.keys(docPages)
    .filter(Boolean)
    .map((s) => `/docs/${s}`),
  '/blog',
  ...posts.map((p) => p.url),
  '/librio',
  '/download',
  '/changelog',
  '/__not-found__',
];
writeFileSync(
  join(root, 'oj.config.json'),
  JSON.stringify({ build: { prerender: routes } }, null, 2) + '\n',
);

console.log(
  `generate: ${Object.keys(docPages).length} docs, ${posts.length} posts, ${routes.length} routes`,
);
