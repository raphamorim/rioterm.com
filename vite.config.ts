import mdx from '@mdx-js/rollup';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { mdxOptions } from './scripts/mdx-options.mjs';

export default defineConfig({
  publicDir: 'public',
  plugins: [
    // Content is .mdx throughout: oj's dev server only routes that extension
    // through the plugin host. It goes before tanstack/react so its output is
    // plain JSX for them. The same remark chain feeds the search index.
    mdx(mdxOptions),
    tanstackStart(),
    react(),
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  ssr: {
    // Browser-only engines: never bundled into the server; the components
    // that use them import them dynamically inside effects.
    external: ['rioterm', 'v86', '@wasmer/sdk'],
  },
});
