import { createRoute, notFound } from '@tanstack/react-router';
import { DocsLayout } from '@/components/Docs/DocsLayout';
import { docs, loadDoc, useDoc } from '@/lib/content';
import { seo } from '@/lib/site';
import { rootRoute } from './__root';

const DOCS_INTRO =
  'Rio is a hardware-accelerated, cross-platform terminal emulator written in Rust, with a terminal core you can also embed in your own apps.';

function pageFor(splat: string | undefined) {
  const slug = (splat ?? '').replace(/^\/+|\/+$/g, '');
  const page = docs.pages[slug];
  if (!page) throw notFound();
  return page;
}

function DocsIndex() {
  const page = docs.pages[''];
  const Mod = useDoc(page).default;
  return (
    <DocsLayout slug="" title="Rio Docs" description={DOCS_INTRO} hideToc>
      <Mod />
    </DocsLayout>
  );
}

function DocsPage() {
  const { slug } = docsPageRoute.useLoaderData();
  const page = docs.pages[slug];
  const Mod = useDoc(page).default;
  return (
    <DocsLayout
      slug={page.slug}
      title={page.title}
      description={page.description}
      headings={page.headings}
      file={page.file}
    >
      <Mod />
    </DocsLayout>
  );
}

export const docsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/docs',
});

export const docsIndexRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '/',
  loader: async () => {
    await loadDoc(docs.pages['']);
  },
  head: () => seo({ title: 'Docs', description: DOCS_INTRO, path: '/docs' }),
  component: DocsIndex,
});

export const docsPageRoute = createRoute({
  getParentRoute: () => docsRoute,
  path: '$',
  loader: async ({ params }) => {
    const page = pageFor(params._splat);
    await loadDoc(page);
    return { slug: page.slug };
  },
  head: ({ loaderData }) => {
    const page = loaderData ? docs.pages[loaderData.slug] : undefined;
    return seo({
      title: page?.title,
      description: page?.description,
      path: page ? `/docs/${page.slug}` : '/docs',
    });
  },
  component: DocsPage,
});
