import clsx from 'clsx';
import { useState, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { CheckIcon, CopyIcon, LinkIcon } from '@/components/Icons';
import Link from '@/components/Link';
import styles from './styles.module.css';

type HeadingProps = ComponentPropsWithoutRef<'h2'>;

function heading(Tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6') {
  return function Heading({ id, children, className, ...rest }: HeadingProps) {
    if (!id) {
      return (
        <Tag className={className} {...rest}>
          {children}
        </Tag>
      );
    }
    return (
      <Tag id={id} className={clsx('heading', className)} {...rest}>
        {children}
        <a href={`#${id}`} className="anchor" aria-label="Link to this section">
          <LinkIcon size={15} />
        </a>
      </Tag>
    );
  };
}

function textOf(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (typeof node === 'object' && 'props' in node) {
    return textOf((node as { props: { children?: ReactNode } }).props.children);
  }
  return '';
}

/** Shiki output wrapped with a copy button. */
function Pre({
  children,
  className,
  ...rest
}: ComponentPropsWithoutRef<'pre'>) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(textOf(children).replace(/\n$/, ''));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable: the text is still selectable */
    }
  };
  return (
    <div className="codeBlock">
      <pre className={className} {...rest}>
        {children}
      </pre>
      <button
        type="button"
        className="copy"
        onClick={copy}
        aria-label="Copy code"
        data-copied={copied || undefined}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </button>
    </div>
  );
}

function Anchor({
  href = '',
  children,
  ...rest
}: ComponentPropsWithoutRef<'a'>) {
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}

function Table(props: ComponentPropsWithoutRef<'table'>) {
  return (
    <div className="table-wrap">
      <table {...props} />
    </div>
  );
}

export type Card = { title: string; description: string; href: string };

/** Grid of linked cards, used on the docs landing page. */
export function CardLinks({ cards }: { cards: Card[] }) {
  return (
    <ul className={styles.cards}>
      {cards.map((c) => (
        <li key={c.href} className={styles.card}>
          <Link to={c.href} className={styles.cardLink}>
            <span className={styles.cardTitle}>{c.title}</span>
            <span className={styles.cardText}>{c.description}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ButtonLinks({
  links,
}: {
  links: Array<{ label: string; href: string; brand?: boolean }>;
}) {
  return (
    <div className={styles.buttons}>
      {links.map((l) => (
        <Link
          key={l.href}
          to={l.href}
          className={clsx(
            'button',
            'button-large',
            l.brand && 'button-brand',
            styles.button,
          )}
        >
          {l.label}
        </Link>
      ))}
    </div>
  );
}

export const mdxComponents = {
  h1: heading('h1'),
  h2: heading('h2'),
  h3: heading('h3'),
  h4: heading('h4'),
  h5: heading('h5'),
  h6: heading('h6'),
  pre: Pre,
  a: Anchor,
  table: Table,
  CardLinks,
  ButtonLinks,
};
