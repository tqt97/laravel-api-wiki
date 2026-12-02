import { marked } from 'marked';
import { articleManifest } from './generated/manifest';
import { validateArticles } from './validate';

export type ArticleKind = 'api' | 'article';

export interface ArticleMeta {
  id: string;
  title: string;
  summary: string;
  category: string;
  language: string;
  source: string;
  version: string;
  level: string;
  tags: string[];
  related: string[];
  updated: string;
  kind: ArticleKind;
  sourcePath: string;
}

export interface Article extends ArticleMeta {
  body: string;
  html: string;
}

const rawArticleLoaders = import.meta.glob<string>('../../content/articles/**/*.md', {
  query: '?raw',
  import: 'default',
});

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

function highlightCode(source: string, language: string): string {
  const normalizedLanguage = language.toLowerCase();
  const escapedSource = escapeHtml(source);
  const placeholders: string[] = [];
  const placeholderStart = 0xe000;
  const preserve = (value: string, className: string) => {
    placeholders.push(`<span class="token-${className}">${value}</span>`);
    return `\u0000${String.fromCharCode(placeholderStart + placeholders.length - 1)}\u0000`;
  };

  let highlighted = escapedSource
    .replace(/(&#039;|&quot;)(?:\\.|(?!\1)[^\\])*?\1/g, (value: string) =>
      preserve(value, 'string'),
    )
    .replace(/(\/\/|#)[^\n]*/g, (value: string) => preserve(value, 'comment'))
    .replace(/\/\*[\s\S]*?\*\//g, (value: string) => preserve(value, 'comment'));

  const keywordSets: Record<string, string> = {
    php: 'abstract as array and break callable case catch class const continue declare default die do echo else elseif empty enddeclare endfor endforeach endif endswitch endwhile extends final finally fn for foreach function global if implements include instanceof interface isset namespace new or private protected public require return static switch throw trait try unset use var while xor yield match readonly',
    javascript:
      'as async await break case catch class const continue debugger default delete do else export extends finally for from function get if implements import in instanceof interface let new of package private protected public return set static super switch this throw try typeof var void while with yield',
    typescript:
      'as async await break case catch class const continue debugger default delete do else export extends finally for from function get if implements import in instanceof interface let new of package private protected public return set static super switch this throw try typeof var void while with yield interface type enum namespace declare readonly',
    sql: 'select from where and or as insert into values update set delete create alter drop table join inner left right on group by order having limit offset distinct null is not like between exists asc desc',
    bash: 'if then else elif fi for in do done case esac function while until select time coproc',
    json: 'true false null',
  };
  const keywordSource = keywordSets[normalizedLanguage] ?? keywordSets.javascript;
  const keywords = new Set(keywordSource.split(' '));
  highlighted = highlighted.replace(/\b[A-Za-z_$][\w$]*\b/g, (value: string) =>
    keywords.has(value.toLowerCase()) ? `<span class="token-keyword">${value}</span>` : value,
  );
  highlighted = highlighted.replace(
    /\b\d+(?:\.\d+)?\b/g,
    (value: string) => `<span class="token-number">${value}</span>`,
  );
  highlighted = highlighted.replace(
    /\u0000([\uE000-\uF8FF])\u0000/g,
    (_match: string, index: string) => placeholders[index.charCodeAt(0) - placeholderStart],
  );
  return highlighted;
}

const markdownRenderer = new marked.Renderer();
markdownRenderer.code = ({ text, lang }) => {
  const language = (lang || 'text').split(/[\s{]/, 1)[0].toLowerCase();
  const label = language === 'text' ? 'TEXT' : language.toUpperCase();
  return `<div class="code-block" data-language="${escapeHtml(language)}"><div class="code-toolbar"><span class="code-language">${label}</span><button type="button" class="code-copy" aria-label="Sao chép đoạn mã" aria-live="polite"><span>Copy</span></button></div><pre><code class="language-${escapeHtml(language)}">${highlightCode(text, language)}</code></pre></div>`;
};
const defaultBlockquoteRenderer = markdownRenderer.blockquote.bind(markdownRenderer);
markdownRenderer.blockquote = (token) => {
  const { text } = token;
  const match = text.match(/^\[!?([A-Z]+)\]\s*\n?([\s\S]*)$/i);
  if (!match || !['NOTE', 'IMPORTANT', 'WARNING', 'TIP'].includes(match[1].toUpperCase())) {
    return defaultBlockquoteRenderer(token);
  }
  const type = match[1].toLowerCase();
  const content = marked.parseInline(match[2].trim());
  return `<aside class="admonition admonition-${type}"><div class="admonition-content">${content}</div></aside>`;
};
const defaultTableRenderer = markdownRenderer.table.bind(markdownRenderer);
markdownRenderer.table = (token) =>
  `<div class="table-scroll">${defaultTableRenderer(token)}</div>`;

function parse(raw: string, metadata: ArticleMeta): Article {
  const body = raw.match(/^---\s*\n[\s\S]*?\n---\s*\n([\s\S]*)$/)?.[1] ?? raw;
  return {
    ...metadata,
    body,
    html: marked.parse(body, { renderer: markdownRenderer }) as string,
  };
}

export const articles = articleManifest;
export const categories = [...new Set(articles.map((a) => a.category))];
validateArticles(articles);

export async function loadArticle(article: ArticleMeta): Promise<Article> {
  const sourceKey = `../../content/${article.sourcePath}`;
  const loader = rawArticleLoaders[sourceKey];
  if (!loader) throw new Error(`Content source not found: ${article.sourcePath}`);
  return parse(await loader(), article);
}
