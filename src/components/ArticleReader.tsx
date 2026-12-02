import { ArrowUpRight, ChevronRight, Clock3, Hash, PanelRightClose } from 'lucide-react';
import type { Article } from '../content';
import { MarkdownContent } from './MarkdownContent';

type ArticleReaderProps = {
  article: Article;
  relatedArticles: Article[];
  onToggleToc: () => void;
  onTagFilter: (tag: string) => void;
  onOpenArticle: (article: Article) => void;
};

export function ArticleReader({
  article,
  relatedArticles,
  onToggleToc,
  onTagFilter,
  onOpenArticle,
}: ArticleReaderProps) {
  return (
    <main className="reader">
      <div className="reader-toolbar">
        <div className="breadcrumbs">
          <span>API INDEX</span>
          <ChevronRight size={13} />
          <span>{article.category.toUpperCase()}</span>
        </div>
        <div className="reader-controls">
          <span className="version-pill">{article.version}</span>
          <button className="toc-toggle icon-button" onClick={onToggleToc} title="Bật/tắt mục lục">
            <PanelRightClose size={16} />
          </button>
        </div>
      </div>
      <article className="article-content">
        <div className="article-kicker">
          <span className="kicker-dot" />
          {article.source}
          <span className="kicker-sep">/</span>
          {article.level.toUpperCase()}
        </div>
        <h1>{article.title}</h1>
        <p className="article-summary">{article.summary}</p>
        <div className="article-meta">
          <span>
            <Clock3 size={13} /> 4 phút đọc
          </span>
          <span className="meta-sep" />
          <span>Cập nhật {article.updated}</span>
          <span className="meta-grow" />
          <span className="lang-chip">{article.language}</span>
        </div>
        <div className="tag-row">
          {article.tags.map((tag) => (
            <button key={tag} onClick={() => onTagFilter(tag)}>
              <Hash size={11} />
              {tag}
            </button>
          ))}
        </div>
        <div className="article-rule" />
        <MarkdownContent html={article.html} />
        <section className="related-section">
          <div className="related-heading">
            <span>ĐỌC TIẾP</span>
            <i />
          </div>
          <div className="related-grid">
            {relatedArticles.map((relatedArticle) => (
              <button
                key={relatedArticle.id}
                className="related-card"
                onClick={() => onOpenArticle(relatedArticle)}
              >
                <small>{relatedArticle.category}</small>
                <strong>{relatedArticle.title}</strong>
                <span>{relatedArticle.summary}</span>
                <ArrowUpRight size={15} />
              </button>
            ))}
          </div>
        </section>
        <footer className="article-footer">
          <span>Được biên soạn để hiểu sâu, không chỉ tra cú pháp.</span>
          <span>
            Wiki API INDEX <i>· OPEN REFERENCE</i>
          </span>
        </footer>
      </article>
    </main>
  );
}
