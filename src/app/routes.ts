import type { Article } from '../content';

export type AppRoute = { articleId: string; tag: string };

export const articleUrl = (articleId: string) => `/api/${encodeURIComponent(articleId)}`;
export const tagUrl = (tag: string) => `/tag/${encodeURIComponent(tag)}`;

export function readRoute(): AppRoute {
  const path = window.location.pathname.replace(/\/$/, '');
  if (path.startsWith('/api/')) return { articleId: decodeURIComponent(path.slice(5)), tag: '' };
  if (path.startsWith('/tag/')) return { articleId: '', tag: decodeURIComponent(path.slice(5)) };
  return { articleId: window.location.hash.slice(1), tag: '' };
}

export function resolveRouteArticle(route: AppRoute, articleList: Article[]): Article {
  return (
    articleList.find((article) => article.id === route.articleId) ??
    articleList.find((article) => route.tag && article.tags.includes(route.tag)) ??
    articleList[0]
  );
}
