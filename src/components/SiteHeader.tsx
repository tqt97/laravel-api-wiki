import { ArrowUpRight, BookOpen, Menu, Moon, Sun, X } from 'lucide-react';

type SiteHeaderProps = {
  articleCount: number;
  isDarkMode: boolean;
  isMobileNavigationOpen: boolean;
  onToggleTheme: () => void;
  onToggleMobileNavigation: () => void;
};

export function SiteHeader({
  articleCount,
  isDarkMode,
  isMobileNavigationOpen,
  onToggleTheme,
  onToggleMobileNavigation,
}: SiteHeaderProps) {
  return (
    <header className="topbar">
      <a className="brand" href="/">
        <span className="brand-mark">
          <BookOpen size={18} />
        </span>
        <span>WIKI API INDEX</span>
      </a>
      <div className="header-status">
        <span className="status-dot" /> {articleCount} API
      </div>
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
          aria-label="Mở danh mục"
        >
          {isMobileNavigationOpen ? <X /> : <Menu />}
        </button>
        <a className="github-link" href="https://github.com/tqt97" target="_blank" rel="noreferrer">
          tqt97 <ArrowUpRight size={14} />
        </a>
      </div>
    </header>
  );
}
