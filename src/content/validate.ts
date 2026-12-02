import type { ArticleMeta } from './index';

export function validateArticles(articles: ArticleMeta[]): void {
  const ids = new Set<string>();
  const sourcePaths = new Set<string>();
  const errors: string[] = [];

  for (const article of articles) {
    if (ids.has(article.id)) errors.push(`Duplicate article id: ${article.id}`);
    if (sourcePaths.has(article.sourcePath))
      errors.push(`Duplicate source path: ${article.sourcePath}`);
    ids.add(article.id);
    sourcePaths.add(article.sourcePath);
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
    if (!article.sourcePath) errors.push(`${article.id}: missing sourcePath`);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.id))
      errors.push(`${article.id}: id must be lowercase kebab-case`);
    if (new Set(article.tags).size !== article.tags.length)
      errors.push(`${article.id}: duplicate tags`);
  }

  for (const article of articles)
    for (const related of article.related) {
      if (related === article.id) errors.push(`${article.id}: related cannot reference itself`);
      if (!articles.some((candidate) => candidate.id === related))
        errors.push(`${article.id}: unknown related id ${related}`);
    }

  if (errors.length) throw new Error(`Content validation failed:\n${errors.join('\n')}`);
}
