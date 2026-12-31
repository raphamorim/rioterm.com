// The TanStack Start route generator insists on a root route file in this
// directory. The site uses the code-based tree in src/routeTree.ts, whose
// real root route lives in src/pages/__root.tsx; this file only satisfies
// the generator, and the routeTree.gen.ts it writes is unused and ignored.
export { rootRoute as Route } from '@/pages/__root';
