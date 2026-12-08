import clsx from 'clsx';
import Link from '@/components/Link';
import { RioMark } from '@/components/Icons';
import { FOOTER_LINKS, SITE } from '@/lib/site';
import styles from './styles.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={clsx('container-wide', styles.inner)}>
        <div className={styles.brand}>
          <RioMark size={28} />
          <p className={styles.tagline}>{SITE.tagline}</p>
          <p className={styles.copy}>
            © 2022–{new Date().getFullYear()} Rio Terminal
          </p>
        </div>
        <div className={styles.columns}>
          {FOOTER_LINKS.map((col) => (
            <div key={col.title} className={styles.column}>
              <h3 className={styles.title}>{col.title}</h3>
              <ul className={styles.list}>
                {col.items.map((item) => (
                  <li key={item.label}>
                    <Link to={item.to} href={item.href} className={styles.link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
