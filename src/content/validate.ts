import type { Article } from './index';

export function validateArticles(articles: Article[]): void {
  const ids = new Set<string>();
  const errors: string[] = [];

  for (const article of articles) {
    if (ids.has(article.id)) errors.push(`Duplicate article id: ${article.id}`);
    ids.add(article.id);
    for (const field of [
      'title',
      'summary',
      'category',
      'language',
      'source',
      'version',
      'level',
      'updated',
    ] as const) {
      if (!article[field]) errors.push(`${article.id}: missing ${field}`);
    }
  }

  for (const article of articles)
    for (const related of article.related) {
      if (!articles.some((candidate) => candidate.id === related))
        errors.push(`${article.id}: unknown related id ${related}`);
    }

  if (errors.length) throw new Error(`Content validation failed:\n${errors.join('\n')}`);
}
