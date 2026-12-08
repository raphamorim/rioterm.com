import { createRoute } from '@tanstack/react-router';
import BenchmarksSection from '@/components/BenchmarksSection';
import Hero from '@/components/Hero';
import WasmDemoSection from '@/components/WasmDemoSection';
import { seo } from '@/lib/site';
import { rootRoute } from './__root';

function Home() {
  return (
    <>
      <Hero />
      <main>
        <WasmDemoSection />
        <BenchmarksSection />
      </main>
    </>
  );
}

export const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  head: () => seo({ path: '/' }),
  component: Home,
});
