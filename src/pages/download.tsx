import { createRoute } from '@tanstack/react-router';
import DownloadSection from '@/components/DownloadSection';
import { seo } from '@/lib/site';
import { rootRoute } from './__root';

function Download() {
  return (
    <main style={{ paddingTop: '3.5rem', paddingBottom: '2rem' }}>
      <header
        className="container"
        style={{ maxWidth: 'var(--container)', marginBottom: '0.5rem' }}
      >
        <h1
          style={{
            fontSize: '2.5rem',
            fontWeight: 800,
            letterSpacing: '-0.03em',
          }}
        >
          Download Rio
        </h1>
        <p
          style={{
            color: 'var(--text-5)',
            fontSize: '1.125rem',
            marginTop: '0.75rem',
            maxWidth: '44rem',
          }}
        >
          Native builds for macOS, Windows, Linux and FreeBSD. Every package
          comes from the same release on GitHub, and the Rust toolchain can
          build it anywhere else.
        </p>
      </header>
      <DownloadSection />
    </main>
  );
}

export const downloadRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/download',
  head: () =>
    seo({
      title: 'Download',
      description: 'Download Rio for macOS, Windows, Linux and FreeBSD.',
      path: '/download',
    }),
  component: Download,
});
