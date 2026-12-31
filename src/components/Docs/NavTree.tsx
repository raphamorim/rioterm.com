import { Link } from '@tanstack/react-router';
import clsx from 'clsx';
import { useState } from 'react';
import { ChevronDown } from '@/components/Icons';
import type { NavNode } from '@/lib/content';
import styles from './styles.module.css';

const hrefFor = (slug: string) => (slug ? `/docs/${slug}` : '/docs');

function Folder({
  node,
  activeSlug,
}: {
  node: Extract<NavNode, { type: 'folder' }>;
  activeSlug: string;
}) {
  const contains =
    activeSlug === node.slug || activeSlug.startsWith(`${node.slug}/`);
  const [open, setOpen] = useState(contains);
  return (
    <li>
      <button
        type="button"
        className={clsx(styles.node, styles.folder)}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{node.title}</span>
        <ChevronDown
          size={16}
          className={clsx(styles.chevron, open && styles.chevronOpen)}
        />
      </button>
      {open ? (
        <ul className={clsx(styles.list, styles.nested)}>
          {node.children.map((child) => (
            <Node key={child.slug} node={child} activeSlug={activeSlug} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

function Node({ node, activeSlug }: { node: NavNode; activeSlug: string }) {
  if (node.type === 'folder')
    return <Folder node={node} activeSlug={activeSlug} />;
  const active = node.slug === activeSlug;
  return (
    <li>
      <Link
        to={hrefFor(node.slug)}
        activeOptions={{ exact: true }}
        className={clsx(styles.node, styles.link, active && styles.active)}
        aria-current={active ? 'page' : undefined}
        data-active={active || undefined}
      >
        {node.title}
      </Link>
    </li>
  );
}

/** The docs sidebar tree. Folders open when they contain the current page. */
export function NavTree({
  nodes,
  activeSlug,
}: {
  nodes: NavNode[];
  activeSlug: string;
}) {
  return (
    <nav aria-label="Docs">
      <ul className={styles.list}>
        <li>
          <Link
            to="/docs"
            activeOptions={{ exact: true }}
            className={clsx(
              styles.node,
              styles.link,
              styles.root,
              activeSlug === '' && styles.active,
            )}
            aria-current={activeSlug === '' ? 'page' : undefined}
          >
            Rio Docs
          </Link>
        </li>
        {nodes.map((node) => (
          <Node key={node.slug} node={node} activeSlug={activeSlug} />
        ))}
      </ul>
    </nav>
  );
}
