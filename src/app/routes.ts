import type { ArticleMeta } from '../content';

export type AppRoute = { articleId: string; tag: string; isIndex: boolean };

export const articleUrl = (articleId: string) => `/api/${encodeURIComponent(articleId)}`;
export const tagUrl = (tag: string) => `/tag/${encodeURIComponent(tag)}`;

export function readRoute(): AppRoute {
  const path = window.location.pathname.replace(/\/$/, '');
  if (path.startsWith('/api/'))
    return { articleId: decodeURIComponent(path.slice(5)), tag: '', isIndex: false };
  if (path.startsWith('/tag/'))
    return { articleId: '', tag: decodeURIComponent(path.slice(5)), isIndex: false };
  const articleId = window.location.hash.slice(1);
  return { articleId, tag: '', isIndex: !articleId };
}

export function resolveRouteArticle(route: AppRoute, articleList: ArticleMeta[]): ArticleMeta {
  return (
    articleList.find((article) => article.id === route.articleId) ??
    articleList.find((article) => route.tag && article.tags.includes(route.tag)) ??
    articleList[0]
  );
}
