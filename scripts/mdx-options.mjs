// Shared MDX pipeline: the Vite plugin compiles docs and blog posts with it,
// and scripts/generate.mjs reuses the remark half to extract headings for
// the table of contents and the search index, so anchors always match.

import rehypeShiki from '@shikijs/rehype';
import rehypeSlug from 'rehype-slug';
import remarkDirective from 'remark-directive';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import { visit } from 'unist-util-visit';

const CALLOUTS = {
  note: 'Note',
  tip: 'Tip',
  info: 'Info',
  warning: 'Warning',
  caution: 'Caution',
  danger: 'Danger',
};

/**
 * `:::tip[Title]` … `:::` containers become a callout block, as plain hast
 * (a div) so the content files stay framework-free Markdown.
 */
export function remarkCallouts() {
  return (tree) => {
    visit(tree, 'containerDirective', (node) => {
      const type = node.name in CALLOUTS ? node.name : 'note';
      const labelIndex = node.children.findIndex(
        (c) => c.data && c.data.directiveLabel,
      );
      let title = CALLOUTS[type];
      if (labelIndex !== -1) {
        const label = node.children[labelIndex];
        title = label.children.map((c) => c.value ?? '').join('');
        node.children.splice(labelIndex, 1);
      }
      node.data ??= {};
      node.data.hName = 'div';
      node.data.hProperties = {
        className: ['callout', `callout-${type}`],
        'data-callout': type,
      };
      node.children.unshift({
        type: 'paragraph',
        data: { hName: 'p', hProperties: { className: ['callout-title'] } },
        children: [{ type: 'text', value: title }],
      });
    });
  };
}

/** Copy-friendly code blocks: the language survives as a data attribute. */
function rehypeCodeMeta() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'pre') return;
      const code = node.children.find((c) => c.tagName === 'code');
      const cls = (code?.properties?.className ?? []).find((c) =>
        String(c).startsWith('language-'),
      );
      if (cls) node.properties['data-language'] = String(cls).slice(9);
    });
  };
}

export const remarkPlugins = [
  remarkFrontmatter,
  remarkGfm,
  remarkDirective,
  remarkCallouts,
];

export const rehypePlugins = [
  rehypeSlug,
  [
    rehypeShiki,
    {
      theme: 'vesper',
      defaultLanguage: 'text',
      fallbackLanguage: 'text',
    },
  ],
  rehypeCodeMeta,
];

/** @type {import('@mdx-js/rollup').Options} */
export const mdxOptions = {
  providerImportSource: '@mdx-js/react',
  remarkPlugins,
  rehypePlugins,
};
