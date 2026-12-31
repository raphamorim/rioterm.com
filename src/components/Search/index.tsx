import { DocSearch } from '@docsearch/react';
import '@docsearch/css';
import { useRouter } from '@tanstack/react-router';
import './docsearch.css';

// Public, search-only credentials for the site's Algolia DocSearch index.
const ALGOLIA = {
  appId: '6KTBGQQMEX',
  apiKey: 'debd45deb1f0785248bdde28ec768d5a',
  indexName: 'raphamorim',
};

/** The index holds absolute URLs; a hit should stay on whichever host is serving. */
function relative(url: string) {
  try {
    const u = new URL(url);
    return u.hostname === 'rioterm.com' ? u.pathname + u.search + u.hash : url;
  } catch {
    return url;
  }
}

/** Algolia DocSearch: the navbar button and its ⌘K modal. */
export default function Search() {
  const router = useRouter();
  const go = (url: string) => router.history.push(url);

  return (
    <DocSearch
      {...ALGOLIA}
      theme="dark"
      // The index also holds the translated copies of every page.
      indices={[
        {
          name: ALGOLIA.indexName,
          searchParameters: { facetFilters: ['language:en'] },
        },
      ]}
      transformItems={(items) =>
        items.map((item) => ({ ...item, url: relative(item.url) }))
      }
      // Hits navigate through the router instead of reloading the page.
      navigator={{
        navigate: ({ itemUrl }) => go(itemUrl),
        navigateNewTab: ({ itemUrl }) => window.open(itemUrl, '_blank'),
        navigateNewWindow: ({ itemUrl }) => window.open(itemUrl, '_blank'),
      }}
      hitComponent={({ hit, children }) => (
        <a
          href={hit.url}
          onClick={(e) => {
            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
            e.preventDefault();
            go(hit.url);
          }}
        >
          {children}
        </a>
      )}
    />
  );
}
