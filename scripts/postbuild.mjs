// After `oj build`: GitHub Pages serves 404.html for unknown paths, so copy
// the prerendered /404 route there, and double check that every prerendered
// route produced a page with content.
import {
  copyFileSync,
  existsSync,
  readFileSync,
  rmSync,
  statSync,
} from 'node:fs';
import { join } from 'node:path';

const client = join(process.cwd(), 'dist', 'client');
const routes = JSON.parse(readFileSync('oj.config.json', 'utf8')).build
  .prerender;
let bad = 0;
for (const route of routes) {
  const file = join(
    client,
    route === '/' ? 'index.html' : `${route.replace(/^\/+/, '')}/index.html`,
  );
  if (!existsSync(file)) {
    console.error(`missing: ${file}`);
    bad++;
    continue;
  }
  const html = readFileSync(file, 'utf8');
  if (statSync(file).size < 2000 || !html.includes('</html>')) {
    console.error(`suspicious: ${route} (${statSync(file).size} bytes)`);
    bad++;
  }
}
copyFileSync(
  join(client, '__not-found__', 'index.html'),
  join(client, '404.html'),
);
rmSync(join(client, '__not-found__'), { recursive: true, force: true });
console.log(
  `postbuild: ${routes.length} routes checked, 404.html written${bad ? `, ${bad} problems` : ''}`,
);
if (bad) process.exit(1);
