import { createRoute, notFound } from '@tanstack/react-router';
import clsx from 'clsx';
import Link from '@/components/Link';
import { findPost, formatDate, loadPost, posts, usePost } from '@/lib/content';
import { seo } from '@/lib/site';
import { rootRoute } from './__root';
import styles from './blog.module.css';

function Authors({
  authors,
}: {
  authors: ReturnType<typeof findPost> extends infer P
    ? P extends { authors: infer A }
      ? A
      : never
    : never;
}) {
  return (
    <span className={styles.authors}>
      {authors.map((a) => (
        <a
          key={a.id}
          href={a.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.author}
        >
          {a.image_url ? (
            <img
              src={a.image_url}
              alt=""
              width={24}
              height={24}
              className={styles.avatar}
            />
          ) : null}
          {a.name}
        </a>
      ))}
    </span>
  );
}

function BlogIndex() {
  return (
    <main className={clsx('container', styles.page)}>
      <header className={styles.header}>
        <h1 className={styles.title}>Blog</h1>
        <p className={styles.lede}>
          Release notes, engineering write-ups and where Rio is going next.
        </p>
      </header>
      <ol className={styles.list}>
        {posts.map((post) => (
          <li key={post.url} className={styles.item}>
            <time dateTime={post.date} className={styles.date}>
              {formatDate(post.date)}
            </time>
            <div className={styles.itemBody}>
              <h2 className={styles.itemTitle}>
                <Link to={post.url}>{post.title}</Link>
              </h2>
              {post.description ? (
                <p className={styles.itemText}>{post.description}</p>
              ) : null}
              <Authors authors={post.authors} />
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}

function BlogPost() {
  const { url } = blogPostRoute.useLoaderData();
  const post = findPost(url)!;
  const Mod = usePost(post).default;
  return (
    <main className={clsx('container', styles.page, styles.postPage)}>
      <article className={styles.post}>
        <header className={styles.postHeader}>
          <p className={styles.meta}>
            <Link to="/blog" className={styles.back}>
              ← Blog
            </Link>
            <span aria-hidden>·</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </p>
          <h1 className={styles.postTitle}>{post.title}</h1>
          <Authors authors={post.authors} />
        </header>
        <div className="prose">
          <Mod />
        </div>
      </article>
    </main>
  );
}

export const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/blog',
});

export const blogIndexRoute = createRoute({
  getParentRoute: () => blogRoute,
  path: '/',
  head: () =>
    seo({
      title: 'Blog',
      description:
        'Release notes and engineering write-ups from the Rio terminal.',
      path: '/blog',
    }),
  component: BlogIndex,
});

export const blogPostRoute = createRoute({
  getParentRoute: () => blogRoute,
  path: '$',
  loader: async ({ params }) => {
    const url = `/blog/${(params._splat ?? '').replace(/^\/+|\/+$/g, '')}`;
    const post = findPost(url);
    if (!post) throw notFound();
    await loadPost(post);
    return { url };
  },
  head: ({ loaderData }) => {
    const post = loaderData ? findPost(loaderData.url) : undefined;
    return seo({
      title: post?.title,
      description: post?.description,
      path: post?.url ?? '/blog',
    });
  },
  component: BlogPost,
});
