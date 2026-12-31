# rioterm.com

The website and documentation for [Rio terminal](https://github.com/raphamorim/rio). A [TanStack Start](https://tanstack.com/start) app built by [oj](https://github.com/lovablelabs/oj) and deployed as static HTML.

## Develop

Requires Node 22.15+ and `oj` 0.4.13 or newer (`brew install lovable-oj`, `cargo install oj --locked`, or a binary from the oj releases).

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/client
npm run serve    # serve dist/client like GitHub Pages does
```

`predev` and `prebuild` run two scripts first: `scripts/generate.mjs` turns the content into `src/generated/*.json`, `public/search-index.json` and the `oj.config.json` prerender list, and `scripts/demo-assets.mjs` fetches the Linux image and WASIX bash for the homepage terminal demo (cached in `.v86-cache`).

## Content

- `docs/**/*.mdx`: the documentation. Frontmatter needs a `title`; `description` is optional. Add new pages to `docs/nav.json`, which drives the sidebar and breadcrumbs. `:::tip[Title]`, `:::note`, `:::info`, `:::warning` and `:::caution` blocks render as callouts.
- `blog/YYYY-MM-DD-slug.mdx`: posts, published at `/blog/YYYY/MM/DD/slug`. Authors come from `blog/authors.yml`.
- `src/content/librio.mdx`: the librio page.
- `public/`: static files, copied as they are.

Everything is `.mdx` because oj's dev server only routes that extension through the MDX plugin.

## Layout

- `src/pages/`: the routes (code-based tree in `src/routeTree.ts`). `src/routes/` only holds the stub the Start generator requires.
- `src/components/`: UI. `Docs/` is the three-column docs layout, `Mdx/` the element overrides for rendered Markdown, `RiotermDemo/` the browser terminal.
- `src/styles/global.css`: design tokens and shared content styles. The site is dark only.
- `scripts/mdx-options.mjs`: the remark/rehype pipeline shared by the Vite plugin and the generator.

## Deploy

`.github/workflows/docs.yml` installs oj, builds, and publishes `dist/client` to GitHub Pages. The bash tab of the homepage demo needs cross-origin isolation headers, which GitHub Pages cannot send; `public/_headers` carries them for hosts that read that file (Cloudflare Pages, Netlify).
