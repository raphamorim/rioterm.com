import { rootRoute } from './pages/__root';
import { blogIndexRoute, blogPostRoute, blogRoute } from './pages/blog';
import { changelogRoute } from './pages/changelog';
import { docsIndexRoute, docsPageRoute, docsRoute } from './pages/docs';
import { downloadRoute } from './pages/download';
import { indexRoute } from './pages/index';
import { librioRoute } from './pages/librio';

export const routeTree = rootRoute.addChildren([
  indexRoute,
  docsRoute.addChildren([docsIndexRoute, docsPageRoute]),
  blogRoute.addChildren([blogIndexRoute, blogPostRoute]),
  changelogRoute,
  librioRoute,
  downloadRoute,
]);
