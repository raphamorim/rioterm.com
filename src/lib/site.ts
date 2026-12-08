export const SITE = {
  name: 'Rio',
  title: 'Rio Terminal',
  tagline: 'A modern terminal for the 21st century.',
  url: 'https://rioterm.com',
  github: 'https://github.com/raphamorim/rio',
  discord: 'https://discord.gg/2Q4XuqHAe9',
  repo: 'https://github.com/raphamorim/rioterm.com',
  image: '/assets/banner.png',
};

export const CHANGELOG_URL =
  'https://github.com/raphamorim/rio/blob/main/CHANGELOG.md';

export const RELEASE_BASE =
  'https://github.com/raphamorim/rio/releases/latest/download';

/** Top navigation. The Download button is separate and always last. */
export const NAV_LINKS = [
  { to: '/docs', label: 'Docs' },
  { to: '/librio', label: 'Librio' },
  { to: '/blog', label: 'Blog' },
  { href: SITE.discord, label: 'Discord' },
  { href: SITE.github, label: 'GitHub' },
];

export const FOOTER_LINKS = [
  {
    title: 'Docs',
    items: [
      { to: '/docs/install', label: 'Install' },
      { to: '/docs/config', label: 'Configuration' },
      { to: '/docs/features', label: 'Features' },
      { to: '/docs/key-bindings', label: 'Key bindings' },
    ],
  },
  {
    title: 'Projects',
    items: [
      { to: '/librio', label: 'librio' },
      { to: '/docs/rio-vt', label: 'rio-vt' },
      { href: 'https://github.com/raphamorim/riotermjs', label: 'riotermjs' },
    ],
  },
  {
    title: 'More',
    items: [
      { to: '/blog', label: 'Blog' },
      { to: '/download', label: 'Download' },
      { href: CHANGELOG_URL, label: 'Changelog' },
      { href: SITE.discord, label: 'Discord' },
      { href: SITE.github, label: 'GitHub' },
      { href: 'https://github.com/sponsors/raphamorim', label: 'Sponsor' },
    ],
  },
];

export function pageTitle(parts: Array<string | undefined>) {
  return [...parts.filter(Boolean), SITE.title].join(' · ');
}

/** The head() entries every page shares: title, description, social card. */
export function seo({
  title,
  description,
  path = '/',
}: {
  title?: string;
  description?: string;
  path?: string;
}) {
  const full = title
    ? `${title} · ${SITE.title}`
    : `${SITE.title}: ${SITE.tagline}`;
  const desc = description || SITE.tagline;
  const url = `${SITE.url}${path}`;
  return {
    meta: [
      { title: full },
      { name: 'description', content: desc },
      { property: 'og:title', content: full },
      { property: 'og:description', content: desc },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: url },
      { property: 'og:image', content: `${SITE.url}${SITE.image}` },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: full },
      { name: 'twitter:description', content: desc },
      { name: 'twitter:image', content: `${SITE.url}${SITE.image}` },
    ],
    links: [{ rel: 'canonical', href: url }],
  };
}
