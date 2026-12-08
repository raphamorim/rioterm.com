// Lazy MDX modules for docs and blog posts, with a cache the route loaders
// fill before render. On the server the loader runs first, so the component
// finds the module ready; on the client's first hydration the loader does
// not run, so the component suspends on the same promise and React keeps
// the server HTML on screen until the chunk arrives.

import { use } from 'react';
import type { ComponentType } from 'react';
import docsData from '@/generated/docs.json';
import blogData from '@/generated/blog.json';

export type DocHeading = { id: string; depth: number; text: string };
export type DocPage = {
  slug: string;
  file: string;
  title: string;
  description: string;
  headings: DocHeading[];
};
export type NavNode =
  | { type: 'link'; slug: string; title: string }
  | {
      type: 'folder';
      slug: string;
      title: string;
      hasPage: boolean;
      children: NavNode[];
    };
export type BlogPost = {
  url: string;
  file: string;
  title: string;
  description: string;
  date: string;
  authors: Array<{
    id: string;
    name: string;
    title?: string;
    url?: string;
    image_url?: string;
  }>;
};

export const docs = docsData as {
  nav: NavNode[];
  pages: Record<string, DocPage>;
};
export const posts = blogData as BlogPost[];

type MdxModule = {
  default: ComponentType<{ components?: Record<string, unknown> }>;
};

const docModules = import.meta.glob<MdxModule>('/docs/**/*.{md,mdx}');
const blogModules = import.meta.glob<MdxModule>('/blog/*.{md,mdx}');

const cache = new Map<string, MdxModule>();
const pending = new Map<string, Promise<MdxModule>>();

function load(key: string, loaders: Record<string, () => Promise<MdxModule>>) {
  const hit = cache.get(key);
  if (hit) return hit;
  let p = pending.get(key);
  if (!p) {
    const loader = loaders[key];
    if (!loader) throw new Error(`No content module for ${key}`);
    p = loader().then((m) => {
      cache.set(key, m);
      return m;
    });
    pending.set(key, p);
  }
  return p;
}

export const docKey = (page: DocPage) => `/docs/${page.file}`;
export const postKey = (post: BlogPost) => `/blog/${post.file}`;

export function loadDoc(page: DocPage) {
  return load(docKey(page), docModules);
}

export function loadPost(post: BlogPost) {
  return load(postKey(post), blogModules);
}

/** Render-time accessor: synchronous after the loader, suspends otherwise. */
export function useDoc(page: DocPage): MdxModule {
  const r = loadDoc(page);
  return r instanceof Promise ? use(r) : r;
}

export function usePost(post: BlogPost): MdxModule {
  const r = loadPost(post);
  return r instanceof Promise ? use(r) : r;
}

export function findPost(url: string) {
  return posts.find((p) => p.url === url);
}

export function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
