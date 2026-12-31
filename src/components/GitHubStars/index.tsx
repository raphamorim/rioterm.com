import { useEffect, useState } from 'react';
import { GitHubIcon } from '@/components/Icons';
import { SITE } from '@/lib/site';
import styles from './styles.module.css';

const API = 'https://api.github.com/repos/raphamorim/rio';

/**
 * "Star on GitHub" with the live count. A plain link instead of the ghbtns
 * iframe, so it renders in the prerender and works under cross-origin
 * isolation. The count is fetched client-side; when the API is throttled
 * the button simply shows no number.
 */
export default function GitHubStars() {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(API, {
      signal: ctrl.signal,
      headers: { accept: 'application/vnd.github+json' },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data.stargazers_count === 'number')
          setStars(data.stargazers_count);
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  return (
    <a
      href={SITE.github}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.button}
      aria-label="Star Rio on GitHub"
    >
      <span className={styles.label}>
        <GitHubIcon size={16} />
        Star on GitHub
      </span>
      {stars !== null ? (
        <span className={styles.count}>
          {Intl.NumberFormat('en', {
            notation: 'compact',
            maximumFractionDigits: 1,
          }).format(stars)}
        </span>
      ) : null}
    </a>
  );
}
