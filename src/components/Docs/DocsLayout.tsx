import clsx from 'clsx';
import type { ReactNode } from 'react';
import { PencilIcon } from '@/components/Icons';
import { Breadcrumbs, crumbsFor } from '@/components/Docs/Breadcrumbs';
import { NavTree } from '@/components/Docs/NavTree';
import { Toc } from '@/components/Docs/Toc';
import { docs } from '@/lib/content';
import type { DocHeading } from '@/lib/content';
import { SITE } from '@/lib/site';
import styles from './styles.module.css';

type Props = {
  slug: string;
  title: string;
  description?: string;
  headings?: DocHeading[];
  file?: string;
  hideToc?: boolean;
  children: ReactNode;
};

/**
 * Three columns: sticky nav tree, the article with breadcrumbs
 * and a title block, and the table of contents. The tree hides under 784px
 * (the navbar menu takes over) and the TOC under 1276px.
 */
export function DocsLayout({
  slug,
  title,
  description,
  headings = [],
  file,
  hideToc,
  children,
}: Props) {
  const crumbs = crumbsFor(docs.nav, slug);
  return (
    <div className={styles.page}>
      <div className={styles.sidebar}>
        <NavTree nodes={docs.nav} activeSlug={slug} />
      </div>
      <main className={clsx(styles.main, hideToc && styles.mainNoToc)}>
        <article className={styles.article}>
          <div className={styles.crumbBar}>
            <Breadcrumbs crumbs={crumbs} />
          </div>
          <header className={styles.titleBlock}>
            <h1 className={styles.title}>{title}</h1>
            {description ? (
              <p className={styles.description}>{description}</p>
            ) : null}
          </header>
          <div className="prose">{children}</div>
          {file ? (
            <footer className={styles.articleFooter}>
              <a
                href={`${SITE.repo}/edit/main/docs/${file}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.edit}
              >
                <PencilIcon /> Edit this page on GitHub
              </a>
            </footer>
          ) : null}
        </article>
        {hideToc ? null : <Toc headings={headings} />}
      </main>
    </div>
  );
}
