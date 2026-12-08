import clsx from 'clsx';
import { useEffect, useRef, useState } from 'react';
import type { DocHeading } from '@/lib/content';
import styles from './styles.module.css';

/**
 * Right-hand "On this page" list. The active entry follows the heading
 * nearest the top of the viewport (below the sticky header).
 */
export function Toc({ headings }: { headings: DocHeading[] }) {
  const items = headings.filter((h) => h.depth <= 3);
  const [active, setActive] = useState<string>(items[0]?.id ?? '');
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (items.length === 0) return;
    const els = items
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const offset = 64 + 32;
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = els[0]?.id ?? '';
      for (const el of els) {
        if (el.getBoundingClientRect().top - offset <= 0) current = el.id;
        else break;
      }
      // At the very bottom, light up the last entry even if it never reached the top.
      if (
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 2 &&
        els.length
      ) {
        current = els[els.length - 1].id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items.map((i) => i.id).join('|')]);

  useEffect(() => {
    const el = list.current?.querySelector<HTMLElement>(
      `[data-id="${CSS.escape(active)}"]`,
    );
    el?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  if (items.length < 2) return null;

  return (
    <aside className={styles.toc} aria-label="On this page">
      <p className={styles.tocTitle}>On this page</p>
      <ul ref={list} className={styles.tocList}>
        {items.map((h) => (
          <li
            key={h.id}
            data-id={h.id}
            className={clsx(
              styles.tocItem,
              h.depth === 3 && styles.tocItemDeep,
              h.id === active && styles.tocActive,
            )}
          >
            <a href={`#${h.id}`}>{h.text}</a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
