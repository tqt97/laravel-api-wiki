import { BookOpen, Command, Github, Menu, Moon, Search, Sun, X } from 'lucide-react';

type SiteHeaderProps = {
  apiCount: number;
  articleCount: number;
  contentMode: 'api' | 'articles';
  isDarkMode: boolean;
  isMobileNavigationOpen: boolean;
  searchQuery: string;
  onContentModeChange: (mode: 'api' | 'articles') => void;
  onSearchChange: (value: string) => void;
  onToggleTheme: () => void;
  onToggleMobileNavigation: () => void;
};

export function SiteHeader({
  apiCount,
  articleCount,
  contentMode,
  isDarkMode,
  isMobileNavigationOpen,
  searchQuery,
  onContentModeChange,
  onSearchChange,
  onToggleTheme,
  onToggleMobileNavigation,
}: SiteHeaderProps) {
  return (
    <header className={`topbar ${isMobileNavigationOpen ? 'mobile-navigation-active' : ''}`}>
      <a className="brand" href="/">
        <span className="brand-mark">
          <BookOpen size={18} />
        </span>
        <span>WIKI API INDEX</span>
      </a>
      <label className="header-search">
        <Search size={15} />
        <input
          id="header-search"
          placeholder="Tìm API, keyword..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          aria-label="Tìm kiếm API và bài viết"
        />
        {!searchQuery && (
          <kbd>
            <Command size={10} /> K
          </kbd>
        )}
        {searchQuery && (
          <button onClick={() => onSearchChange('')} aria-label="Xóa tìm kiếm">
            <X size={14} />
          </button>
        )}
      </label>
      <nav className="content-tabs" aria-label="Loại nội dung">
        <button
          className={contentMode === 'api' ? 'active' : ''}
          onClick={() => onContentModeChange('api')}
        >
          API <b>{apiCount.toLocaleString('vi-VN')}</b>
        </button>
        <button
          className={contentMode === 'articles' ? 'active' : ''}
          onClick={() => onContentModeChange('articles')}
        >
          Bài viết <b>{articleCount.toLocaleString('vi-VN')}</b>
        </button>
      </nav>
      <div className="top-actions">
        <button
          className="icon-button theme-toggle"
          onClick={onToggleTheme}
          aria-label="Đổi giao diện"
        >
          {isDarkMode ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <button
          className="mobile-menu icon-button"
          onClick={onToggleMobileNavigation}
          aria-label={isMobileNavigationOpen ? 'Đóng danh mục' : 'Mở danh mục'}
        >
          {isMobileNavigationOpen ? <X /> : <Menu />}
        </button>
        <a
          className="github-link"
          href="https://github.com/tqt97"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub tqt97"
          title="GitHub tqt97"
        >
          <Github size={17} />
        </a>
      </div>
    </header>
  );
}
