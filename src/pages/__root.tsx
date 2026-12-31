import { MDXProvider } from '@mdx-js/react';
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from '@tanstack/react-router';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { mdxComponents } from '@/components/Mdx/components';
import { NotFound } from '@/pages/404';
import { seo } from '@/lib/site';
import '@/styles/global.css';

export const rootRoute = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1, viewport-fit=cover',
      },
      { name: 'theme-color', content: '#000000' },
      { name: 'color-scheme', content: 'dark' },
      { name: 'darkreader-lock' },
      ...seo({}).meta,
    ],
    links: [
      { rel: 'icon', href: '/assets/rio-logo.ico' },
      { rel: 'icon', type: 'image/svg+xml', href: '/assets/rio-logo.svg' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Noto+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=JetBrains+Mono:wght@400;500&display=swap',
      },
    ],
    scripts: [
      {
        src: 'https://www.googletagmanager.com/gtag/js?id=G-6MKJ1X7CFS',
        async: true,
      },
      {
        children:
          "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-6MKJ1X7CFS',{anonymize_ip:true});",
      },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootComponent() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <MDXProvider components={mdxComponents}>
          <div className="site">
            <Navbar />
            <Outlet />
            <Footer />
          </div>
        </MDXProvider>
        <Scripts />
      </body>
    </html>
  );
}
