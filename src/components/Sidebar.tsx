import { ChevronRight, Command, Search, X } from 'lucide-react';
import type { Article } from '../content';

type SidebarProps = {
  articles: Article[];
  categories: string[];
  visibleArticles: Article[];
  selectedArticleId: string;
  selectedCategory: string;
  searchQuery: string;
  selectedTag: string;
  isMobileNavigationOpen: boolean;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onClearFilters: () => void;
  onOpenArticle: (article: Article) => void;
};

export function Sidebar({
  articles,
  categories,
  visibleArticles,
  selectedArticleId,
  selectedCategory,
  searchQuery,
  selectedTag,
  isMobileNavigationOpen,
  onSearchChange,
  onCategoryChange,
  onClearFilters,
  onOpenArticle,
}: SidebarProps) {
  return (
    <aside className={`sidebar ${isMobileNavigationOpen ? 'sidebar-open' : ''}`}>
      <label className="search-box">
        <Search size={16} />
        <input
          id="search"
          placeholder="Tìm API, keyword..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        <kbd>
          <Command size={10} /> K
        </kbd>
        {searchQuery && (
          <button onClick={() => onSearchChange('')} aria-label="Xóa tìm kiếm">
            <X size={14} />
          </button>
        )}
      </label>
      <div className="filter-row">
        <span>{visibleArticles.length} MỤC</span>
        {(searchQuery || selectedTag) && <button onClick={onClearFilters}>XÓA LỌC</button>}
      </div>
      <nav className="category-list" aria-label="Nhóm API">
        <button
          className={`category-item ${selectedCategory === 'Tất cả' ? 'selected' : ''}`}
          onClick={() => onCategoryChange('Tất cả')}
        >
          <span>Tất cả API</span>
          <b>{articles.length.toString().padStart(2, '0')}</b>
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={`category-item ${selectedCategory === category ? 'selected' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            <span>{category}</span>
            <b>
              {articles
                .filter((article) => article.category === category)
                .length.toString()
                .padStart(2, '0')}
            </b>
          </button>
        ))}
      </nav>
      <div className="article-list-label">{searchQuery ? 'KẾT QUẢ TÌM KIẾM' : 'GỢI Ý TRA CỨU'}</div>
      <div className="article-list">
        {visibleArticles.length ? (
          visibleArticles.map((article, index) => (
            <button
              key={article.id}
              className={`article-nav ${selectedArticleId === article.id ? 'active' : ''}`}
              onClick={() => onOpenArticle(article)}
            >
              <span className="article-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="article-nav-copy">
                <strong>{article.title}</strong>
                <small>{article.category.split(' / ')[1] ?? article.category}</small>
              </span>
              <ChevronRight size={14} />
            </button>
          ))
        ) : (
          <div className="no-results">
            Không tìm thấy kết quả.
            <br />
            <small>Thử tên API hoặc tình huống sử dụng.</small>
          </div>
        )}
      </div>
      <div className="sidebar-footer">
        <div className="footer-dot" /> Markdown · tìm kiếm local
      </div>
    </aside>
  );
}
