import Link from '@/components/Link';

export function NotFound() {
  return (
    <main
      className="container"
      style={{ padding: '6rem 0 8rem', textAlign: 'center' }}
    >
      <p
        style={{
          color: 'var(--brand)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.875rem',
        }}
      >
        404
      </p>
      <h1 style={{ fontSize: '2.5rem', marginTop: '0.5rem' }}>
        This page does not exist
      </h1>
      <p
        style={{
          color: 'var(--text-5)',
          marginTop: '1rem',
          fontSize: '1.0625rem',
        }}
      >
        The link may be old, or the page moved. The docs are the best place to
        start.
      </p>
      <div
        style={{
          display: 'flex',
          gap: '0.75rem',
          justifyContent: 'center',
          marginTop: '2rem',
          flexWrap: 'wrap',
        }}
      >
        <Link to="/docs" className="button button-brand button-large">
          Go to the docs
        </Link>
        <Link to="/" className="button button-large">
          Back home
        </Link>
      </div>
    </main>
  );
}
