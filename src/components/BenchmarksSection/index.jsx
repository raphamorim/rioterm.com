import Link from '@/components/Link';
import {
  BenchmarkSuites,
  LatencyCurves,
  LatencyStrip,
} from '@/components/Benchmarks';
import clsx from 'clsx';
import styles from './styles.module.css';

export default function BenchmarksSection() {
  return (
    <section className={clsx('container', styles.benchmarksSection)}>
      <h2 className={styles.title}>Fast where it counts</h2>
      <p className={styles.subtitle}>
        Throughput, latency, frame rate and memory, measured with the same
        suites other terminals publish.
      </p>
      <BenchmarkSuites />
      <LatencyStrip />
      <LatencyCurves />
      <Link to="/docs/benchmarks" className={styles.moreLink}>
        Methodology and more charts →
      </Link>
    </section>
  );
}
