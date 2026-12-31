import { createRoute } from '@tanstack/react-router';
import { CHANGELOG_URL } from '@/lib/site';
import { rootRoute } from './__root';

/**
 * The changelog moved into the rio repository (raphamorim/rio#2048). This
 * page keeps the old rioterm.com/changelog links working: a meta refresh
 * sends browsers to the file, and the text links there for everything else.
 */
function Changelog() {
  return (
    <main
      className="container"
      style={{ padding: '6rem 0 8rem', textAlign: 'center' }}
    >
      <h1 style={{ fontSize: '2rem' }}>The changelog moved</h1>
      <p
        style={{
          color: 'var(--text-5)',
          marginTop: '1rem',
          fontSize: '1.0625rem',
        }}
      >
        Release notes now live next to the code, in{' '}
        <a href={CHANGELOG_URL}>CHANGELOG.md in the rio repository</a>.
        Redirecting you there.
      </p>
    </main>
  );
}

export const changelogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/changelog',
  head: () => ({
    meta: [
      { title: 'Changelog · Rio Terminal' },
      { httpEquiv: 'refresh', content: `0; url=${CHANGELOG_URL}` },
      { name: 'robots', content: 'noindex' },
    ],
    links: [{ rel: 'canonical', href: CHANGELOG_URL }],
  }),
  component: Changelog,
});
