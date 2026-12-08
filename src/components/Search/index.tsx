import { useNavigate } from '@tanstack/react-router';
import clsx from 'clsx';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SearchIcon } from '@/components/Icons';
import styles from './styles.module.css';

type Hit = {
  id: string;
  kind: 'page' | 'section' | 'post';
  title: string;
  breadcrumb: string[];
  text: string;
};

type Engine = { search: (q: string) => Hit[] };

let enginePromise: Promise<Engine> | null = null;

/** Loads minisearch and the build-time index the first time it is needed. */
function getEngine() {
  if (!enginePromise) {
    enginePromise = Promise.all([
      import('minisearch'),
      fetch('/search-index.json').then((r) => r.json() as Promise<Hit[]>),
    ]).then(([{ default: MiniSearch }, docs]) => {
      const ms = new MiniSearch<Hit & { crumbs: string }>({
        fields: ['title', 'crumbs', 'text'],
        storeFields: ['id', 'kind', 'title', 'breadcrumb', 'text'],
        searchOptions: {
          boost: { title: 4, crumbs: 1.5 },
          prefix: true,
          fuzzy: (term) => (term.length > 4 ? 0.2 : false),
          combineWith: 'AND',
          // Docs first: a blog post that mentions a term ranks under the reference for it.
          boostDocument: (_id, _term, stored) =>
            (stored as Hit | undefined)?.breadcrumb[0] === 'Blog' ? 0.6 : 1,
        },
      });
      ms.addAll(docs.map((d) => ({ ...d, crumbs: d.breadcrumb.join(' ') })));
      return {
        search(q: string) {
          let r = ms.search(q);
          if (r.length === 0) r = ms.search(q, { combineWith: 'OR' });
          return r.slice(0, 20) as unknown as Hit[];
        },
      };
    });
  }
  return enginePromise;
}

function snippet(text: string, query: string) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const lower = text.toLowerCase();
  let at = -1;
  for (const t of terms) {
    at = lower.indexOf(t);
    if (at !== -1) break;
  }
  const start = Math.max(0, at === -1 ? 0 : at - 60);
  const slice = text.slice(start, start + 180);
  const parts: Array<string | { m: string }> = [];
  const re = new RegExp(
    `(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
    'ig',
  );
  if (terms.length === 0) return [slice];
  let last = 0;
  for (const m of slice.matchAll(re)) {
    if (m.index! > last) parts.push(slice.slice(last, m.index));
    parts.push({ m: m[0] });
    last = m.index! + m[0].length;
  }
  if (last < slice.length) parts.push(slice.slice(last));
  return (start > 0 ? ['…', ...parts] : parts) as Array<string | { m: string }>;
}

export default function Search() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [hits, setHits] = useState<Hit[]>([]);
  const [active, setActive] = useState(0);
  const [isMac, setIsMac] = useState(true);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === '/' && !open) {
        const t = e.target as HTMLElement;
        if (['INPUT', 'TEXTAREA'].includes(t.tagName) || t.isContentEditable)
          return;
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      requestAnimationFrame(() => input.current?.focus());
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    if (!query.trim()) {
      setHits([]);
      return;
    }
    getEngine().then((e) => {
      if (cancelled) return;
      setHits(e.search(query));
      setActive(0);
    });
    return () => {
      cancelled = true;
    };
  }, [query, open]);

  const go = useCallback(
    (hit: Hit) => {
      setOpen(false);
      const [pathname, hash] = hit.id.split('#');
      navigate({ to: pathname, hash });
    },
    [navigate],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, hits.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter' && hits[active]) {
      e.preventDefault();
      go(hits[active]);
    }
  };

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen(true)}
        onMouseEnter={() => void getEngine()}
        onFocus={() => void getEngine()}
        aria-label="Search docs"
      >
        <SearchIcon size={15} />
        <span className={styles.triggerLabel}>Search docs</span>
        <kbd className={styles.kbd}>{isMac ? '⌘K' : 'Ctrl K'}</kbd>
      </button>

      <dialog
        ref={dialog}
        className={styles.dialog}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) setOpen(false);
        }}
      >
        <div className={styles.panel} onKeyDown={onKeyDown}>
          <div className={styles.inputRow}>
            <SearchIcon size={18} />
            <input
              ref={input}
              className={styles.input}
              type="search"
              placeholder="Search docs and blog…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
              spellCheck={false}
            />
            <kbd className={styles.kbd}>esc</kbd>
          </div>
          {query.trim() ? (
            <ul className={styles.results} role="listbox">
              {hits.length === 0 ? (
                <li className={styles.empty}>No results for “{query}”</li>
              ) : (
                hits.map((hit, i) => (
                  <li key={hit.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={i === active}
                      className={clsx(
                        styles.hit,
                        i === active && styles.hitActive,
                      )}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => go(hit)}
                    >
                      <span className={styles.hitTop}>
                        <span className={styles.kind}>{hit.kind}</span>
                        <span className={styles.hitTitle}>{hit.title}</span>
                      </span>
                      {hit.breadcrumb.length ? (
                        <span className={styles.crumbs}>
                          {hit.breadcrumb.join(' › ')}
                        </span>
                      ) : null}
                      <span className={styles.snippet}>
                        {snippet(hit.text, query).map((p, j) =>
                          typeof p === 'string' ? (
                            p
                          ) : (
                            <mark key={j}>{p.m}</mark>
                          ),
                        )}
                      </span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          ) : (
            <p className={styles.hint}>
              Type to search the documentation. Use ↑ ↓ to move and Enter to
              open.
            </p>
          )}
        </div>
      </dialog>
    </>
  );
}
