import clsx from 'clsx';
import GitHubStars from '@/components/GitHubStars';
import Link from '@/components/Link';
import { SITE } from '@/lib/site';
import styles from './styles.module.css';

export default function Hero() {
  return (
    <header className={clsx('container', styles.header)}>
      <div className={styles.headerText}>
        <h1 className={styles.title}>{SITE.title}</h1>
        <p className={styles.subtitle}>{SITE.tagline}</p>
        <p className={styles.tagline}>
          Open source since 2022, trusted by thousands of developers.
        </p>
        <div className={styles.actions}>
          <Link to="/download" className={styles.actionButton}>
            Download
          </Link>
          <Link to="/docs" className={styles.actionButtonSecondary}>
            Docs
          </Link>
        </div>
        <div className={styles.starSection}>
          <GitHubStars />
        </div>
      </div>
      <div className={styles.logoContainer}>
        <div className={styles.logoBackground} />
        <video
          className={styles.logo}
          autoPlay
          loop={false}
          muted
          playsInline
          preload="auto"
        >
          <source src="/assets/rio-spinning.webm" type="video/webm" />
          <source src="/assets/rio-spinning.mov" type="video/quicktime" />
        </video>
      </div>
    </header>
  );
}
