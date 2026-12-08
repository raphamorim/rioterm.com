import Link from '@/components/Link';
import clsx from 'clsx';
import styles from './styles.module.css';

const RELEASE_BASE =
  'https://github.com/raphamorim/rio/releases/latest/download';

export default function DownloadSection() {
  return (
    <section
      id="download"
      className={clsx('container', styles.downloadSection)}
    >
      <div className={styles.platforms}>
        <div className={styles.platformCard}>
          <h3 className={styles.platformName}>macOS</h3>
          <p className={styles.platformDescription}>
            Universal binary that works on both Apple Silicon and Intel
            machines.
          </p>
          <div className={styles.platformActions}>
            <Link
              href={`${RELEASE_BASE}/rio.dmg`}
              className={styles.downloadButton}
            >
              Download .dmg
            </Link>
          </div>
          <code className={styles.command}>
            <span className={styles.commandPrompt}>$ </span>brew install --cask
            rio
          </code>
          <Link to="/docs/install/macos" className={styles.moreLink}>
            All macOS options →
          </Link>
        </div>

        <div className={styles.platformCard}>
          <h3 className={styles.platformName}>Windows</h3>
          <p className={styles.platformDescription}>
            MSI installer and portable executables for Windows 10 or later.
          </p>
          <div className={styles.platformActions}>
            <Link
              href={`${RELEASE_BASE}/rio-installer-x86_64.msi`}
              className={styles.downloadButton}
            >
              Download .msi
            </Link>
          </div>
          <code className={styles.command}>
            <span className={styles.commandPrompt}>$ </span>winget install -e
            --id raphamorim.rio
          </code>
          <Link to="/docs/install/windows" className={styles.moreLink}>
            All Windows options →
          </Link>
        </div>

        <div className={styles.platformCard}>
          <h3 className={styles.platformName}>Linux</h3>
          <p className={styles.platformDescription}>
            Pre-built packages for Arch, Alpine, Nix, openSUSE, Flathub, Void
            and more — plus .deb and .rpm on GitHub releases.
          </p>
          <div className={styles.platformActions}>
            <Link
              href="https://flathub.org/apps/com.rioterm.Rio"
              className={styles.downloadButton}
            >
              Get it on Flathub
            </Link>
            <Link
              to="/docs/install/build-from-source"
              className={styles.secondaryButton}
            >
              Build from source
            </Link>
          </div>
          <code className={styles.command}>
            <span className={styles.commandPrompt}>$ </span>flatpak install
            flathub com.rioterm.Rio
          </code>
          <code className={styles.command}>
            <span className={styles.commandPrompt}>$ </span>pacman -S rio
          </code>
          <code className={styles.command}>
            <span className={styles.commandPrompt}>$ </span>cargo install
            rioterm --locked
          </code>
          <Link to="/docs/install/linux" className={styles.moreLink}>
            All Linux options →
          </Link>
        </div>

        <div className={styles.platformCard}>
          <h3 className={styles.platformName}>FreeBSD</h3>
          <p className={styles.platformDescription}>
            Available in the FreeBSD Ports collection.
          </p>
          <div className={styles.platformActions}>
            <Link
              href="https://ports.freebsd.org/cgi/ports.cgi?query=rio-terminal&stype=all&sektion=all"
              className={styles.downloadButton}
            >
              FreeBSD Ports
            </Link>
          </div>
          <code className={styles.command}>
            <span className={styles.commandPrompt}>$ </span>pkg install
            rio-terminal
          </code>
          <Link to="/docs/install/freebsd" className={styles.moreLink}>
            All FreeBSD options →
          </Link>
        </div>
      </div>
    </section>
  );
}
