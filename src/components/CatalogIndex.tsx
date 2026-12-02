import { ArrowRight, BookOpen, Braces, ChevronRight } from 'lucide-react';
import type { ArticleMeta } from '../content';

type CatalogIndexProps = {
  apiArticles: ArticleMeta[];
  topicArticles: ArticleMeta[];
  categories: string[];
  contentMode: 'api' | 'articles';
  onContentModeChange: (mode: 'api' | 'articles') => void;
  onOpenArticle: (article: ArticleMeta) => void;
};

export function CatalogIndex({
  apiArticles,
  topicArticles,
  categories,
  contentMode,
  onContentModeChange,
  onOpenArticle,
}: CatalogIndexProps) {
  const activeArticles = contentMode === 'api' ? apiArticles : topicArticles;
  const featured = activeArticles.slice(0, 6);

  return (
    <main className="catalog-index">
      <section className="index-hero">
        <div className="index-eyebrow">
          <span className="kicker-dot" /> WIKI API INDEX / REFERENCE
        </div>
        <h1>Tra cứu đúng API. Hiểu đúng context.</h1>
        <p>
          Một thư viện tra cứu PHP và Laravel được tổ chức theo semantics, nơi thực thi, failure
          mode và trade-off — không chỉ theo tên method.
        </p>
        <div className="index-actions">
          <button
            className={contentMode === 'api' ? 'primary' : ''}
            onClick={() => onContentModeChange('api')}
          >
            <Braces size={16} /> Tra cứu API
          </button>
          <button
            className={contentMode === 'articles' ? 'primary' : ''}
            onClick={() => onContentModeChange('articles')}
          >
            <BookOpen size={16} /> Đọc bài viết
          </button>
        </div>
      </section>

      <section className="index-stats" aria-label="Tổng quan nội dung">
        <div>
          <strong>{apiArticles.length.toLocaleString('vi-VN')}</strong>
          <span>API reference</span>
        </div>
        <div>
          <strong>{topicArticles.length.toLocaleString('vi-VN')}</strong>
          <span>bài viết chuyên sâu</span>
        </div>
        <div>
          <strong>{categories.length}</strong>
          <span>nhóm chủ đề</span>
        </div>
      </section>

      <section className="index-section">
        <div className="index-section-heading">
          <div>
            <span className="index-label">BẮT ĐẦU TỪ ĐÂY</span>
            <h2>{contentMode === 'api' ? 'API nổi bật' : 'Bài viết nền tảng'}</h2>
          </div>
          <span>{activeArticles.length.toLocaleString('vi-VN')} mục</span>
        </div>
        <div className="index-featured-grid">
          {featured.map((article) => (
            <button
              key={article.id}
              className="index-featured-card"
              onClick={() => onOpenArticle(article)}
            >
              <small>{article.category}</small>
              <strong>{article.title}</strong>
              <span>{article.summary}</span>
              <ArrowRight size={16} />
            </button>
          ))}
        </div>
      </section>

      <section className="index-principles">
        <div>
          <span className="index-label">CÁCH ĐỌC</span>
          <h2>Mỗi bài trả lời một quyết định kỹ thuật.</h2>
        </div>
        <ol>
          <li>Nhận diện đúng owner và receiver của API.</li>
          <li>Đọc semantics, return/failure và side effect.</li>
          <li>Kiểm tra version, adapter và runtime trước khi áp dụng.</li>
        </ol>
      </section>

      <footer className="index-footer">
        <span>Markdown source · static reference · Laravel 13.x</span>
        <ChevronRight size={15} />
        <span>Chọn một mục ở sidebar để bắt đầu</span>
      </footer>
    </main>
  );
}
