import { Link as RouterLink } from '@tanstack/react-router';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** Internal path (`/docs/install`), hash (`#download`) or external URL. */
  to?: string;
  href?: string;
  children?: ReactNode;
};

/**
 * One link component for content and chrome. Site paths go through the
 * router so navigation is client-side and prefetched; everything else is a
 * plain anchor, and external URLs open in a new tab.
 */
export default function Link({ to, href, children, ...rest }: Props) {
  const target = to ?? href ?? '#';
  const isInternal = target.startsWith('/') && !target.startsWith('//');
  if (isInternal) {
    const [pathname, hash] = target.split('#');
    return (
      <RouterLink to={pathname} hash={hash} {...(rest as object)}>
        {children}
      </RouterLink>
    );
  }
  const isExternal = /^[a-z]+:/i.test(target);
  return (
    <a
      href={target}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
