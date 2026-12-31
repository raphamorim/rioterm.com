import { createRoute } from '@tanstack/react-router';
import Librio from '@/content/librio.mdx';
import { seo } from '@/lib/site';
import { rootRoute } from './__root';
import styles from './librio.module.css';

const DESCRIPTION =
  "librio is Rio's terminal engine as a C ABI. PTY, VT state, scrollback, selection, key encoding and image protocols behind a small C API, shipped as a static library for Swift, C and anything with an FFI.";

function LibrioPage() {
  return (
    <main className={styles.page}>
      <article className={`prose ${styles.article}`}>
        <Librio />
      </article>
    </main>
  );
}

export const librioRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/librio',
  head: () =>
    seo({ title: 'librio', description: DESCRIPTION, path: '/librio' }),
  component: LibrioPage,
});
