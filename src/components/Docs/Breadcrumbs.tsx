import { Link } from '@tanstack/react-router';
import { Fragment } from 'react';
import { ChevronRight } from '@/components/Icons';
import type { NavNode } from '@/lib/content';
import styles from './styles.module.css';

export type Crumb = { title: string; href: string | null };

/** Walks the nav tree to the page and returns the trail, docs root first. */
export function crumbsFor(nav: NavNode[], slug: string): Crumb[] {
  const trail: Crumb[] = [{ title: 'Rio Docs', href: '/docs' }];
  if (!slug) return trail;
  const find = (nodes: NavNode[], acc: Crumb[]): Crumb[] | null => {
    for (const node of nodes) {
      if (node.type === 'link') {
        if (node.slug === slug)
          return [...acc, { title: node.title, href: `/docs/${node.slug}` }];
      } else {
        const self: Crumb = {
          title: node.title,
          href: node.hasPage ? `/docs/${node.slug}` : null,
        };
        if (node.slug === slug) return [...acc, self];
        const deeper = find(node.children, [...acc, self]);
        if (deeper) return deeper;
      }
    }
    return null;
  };
  const found = find(nav, trail);
  if (found) {
    // A folder's "Overview" child is the folder page: drop the duplicate.
    if (found.length >= 2 && found.at(-1)!.href === found.at(-2)!.href)
      found.pop();
    return found;
  }
  return [...trail, ...slug.split('/').map((s) => ({ title: s, href: null }))];
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <ol className={styles.crumbs} aria-label="Breadcrumb">
      {crumbs.map((c, i) => {
        const last = i === crumbs.length - 1;
        return (
          <Fragment key={`${c.title}-${i}`}>
            {i > 0 ? (
              <ChevronRight size={14} className={styles.crumbSep} />
            ) : null}
            <li
              className={last ? styles.crumbLast : undefined}
              aria-current={last ? 'page' : undefined}
            >
              {c.href && !last ? (
                <Link to={c.href}>{c.title}</Link>
              ) : (
                <span>{c.title}</span>
              )}
            </li>
          </Fragment>
        );
      })}
    </ol>
  );
}
