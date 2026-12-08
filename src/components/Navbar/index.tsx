import { Link as RouterLink, useRouterState } from '@tanstack/react-router';
import clsx from 'clsx';
import { useEffect, useState } from 'react';
import {
  ExternalIcon,
  GitHubIcon,
  MenuIcon,
  CloseIcon,
  RioMark,
} from '@/components/Icons';
import Search from '@/components/Search';
import { docs } from '@/lib/content';
import { NAV_LINKS, SITE } from '@/lib/site';
import { NavTree } from '@/components/Docs/NavTree';
import styles from './styles.module.css';

/**
 * Sticky top bar: mark + wordmark, search, section links, GitHub and the
 * outlined Download button. Under 768px the links and, on docs pages, the
 * docs tree move into a full-height menu behind the hamburger.
 */
export default function Navbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const onDocs = pathname === '/docs' || pathname.startsWith('/docs/');

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.classList.toggle('noScroll', open);
    return () => document.body.classList.remove('noScroll');
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={clsx('container-wide', styles.inner)}>
        <RouterLink to="/" className={styles.brand} aria-label="Rio home">
          <RioMark />
          <span className={styles.wordmark}>{SITE.name}</span>
        </RouterLink>

        <div className={styles.actions}>
          <Search />
          <nav className={styles.links} aria-label="Primary">
            {NAV_LINKS.map((l) =>
              l.to ? (
                <RouterLink
                  key={l.label}
                  to={l.to}
                  className={styles.link}
                  activeProps={{
                    className: clsx(styles.link, styles.linkActive),
                  }}
                  activeOptions={{ exact: false }}
                >
                  {l.label}
                </RouterLink>
              ) : (
                <a
                  key={l.label}
                  href={l.href}
                  className={styles.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {l.label === 'GitHub' ? <GitHubIcon size={16} /> : null}
                  {l.label}
                  <ExternalIcon size={13} className={styles.external} />
                </a>
              ),
            )}
          </nav>
          <RouterLink
            to="/download"
            className={clsx('button', 'button-brand', styles.cta)}
          >
            Download
          </RouterLink>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={styles.mobile}
        data-open={open || undefined}
      >
        <div className={styles.mobileInner}>
          <RouterLink
            to="/download"
            className={clsx(
              'button',
              'button-brand',
              'button-large',
              styles.mobileCta,
            )}
          >
            Download
          </RouterLink>
          <ul className={styles.mobileLinks}>
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                {l.to ? (
                  <RouterLink to={l.to} className={styles.mobileLink}>
                    {l.label}
                  </RouterLink>
                ) : (
                  <a
                    href={l.href}
                    className={styles.mobileLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {l.label} <ExternalIcon size={13} />
                  </a>
                )}
              </li>
            ))}
          </ul>
          {onDocs ? (
            <>
              <hr className={styles.mobileBreak} />
              <NavTree
                nodes={docs.nav}
                activeSlug={pathname.replace(/^\/docs\/?/, '')}
              />
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
}
