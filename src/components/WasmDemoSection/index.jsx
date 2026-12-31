import RiotermDemo from '@/components/RiotermDemo';
import styles from './styles.module.css';

/**
 * Full-bleed band right under the hero: the Rio VT core running in the
 * reader's browser via riotermjs. The heading sits beside the demo's
 * controls, the terminal spans edge to edge below, so it is the second
 * thing people see, before the download cards.
 */
export default function WasmDemoSection() {
  return (
    <section className={styles.section}>
      <RiotermDemo
        className={styles.demo}
        header={
          <div className={styles.intro}>
            <span className={styles.eyebrow}>live · in your browser</span>
            <h2 className={styles.title}>
              Try Rio without installing anything
            </h2>
            <p className={styles.subtitle}>
              The same terminal core that ships in the desktop app, compiled to
              WebAssembly and booting Linux in this tab. Click in and type.
            </p>
          </div>
        }
      />
      <p className={styles.footnote}>
        Want it on your desktop with GPU rendering?{' '}
        <a href="#download">Jump to downloads ↓</a>
      </p>
    </section>
  );
}
