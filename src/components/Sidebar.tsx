import { ChevronDown, ChevronRight } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { ArticleMeta } from '../content';

type SidebarProps = {
  contentMode: 'api' | 'articles';
  apiCount: number;
  articleCount: number;
  visibleArticles: ArticleMeta[];
  selectedArticleId: string;
  searchQuery: string;
  selectedTag: string;
  isMobileNavigationOpen: boolean;
  onContentModeChange: (mode: 'api' | 'articles') => void;
  onClearFilters: () => void;
  onOpenArticle: (article: ArticleMeta) => void;
};

export function Sidebar({
  contentMode,
  apiCount,
  articleCount,
  visibleArticles,
  selectedArticleId,
  searchQuery,
  selectedTag,
  isMobileNavigationOpen,
  onContentModeChange,
  onClearFilters,
  onOpenArticle,
}: SidebarProps) {
  const groupArticleLimit = 80;
  const selectedArticle = visibleArticles.find((article) => article.id === selectedArticleId);
  const [openDomains, setOpenDomains] = useState<string[]>([]);
  const [openCategories, setOpenCategories] = useState<string[]>([]);
  const groupedArticles = useMemo(() => {
    const groups: Record<string, Record<string, ArticleMeta[]>> = {};
    visibleArticles.forEach((article) => {
      const [domain, ...categoryParts] = article.category.split(' / ');
      const category = categoryParts.join(' / ') || domain;
      groups[domain] ??= {};
      groups[domain][category] ??= [];
      groups[domain][category].push(article);
    });
    if (selectedArticle) {
      const [domain, ...categoryParts] = selectedArticle.category.split(' / ');
      const category = categoryParts.join(' / ') || domain;
      const group = groups[domain]?.[category];
      if (group) {
        groups[domain][category] = [
          selectedArticle,
          ...group.filter((article) => article.id !== selectedArticle.id),
        ];
      }
    }
    return groups;
  }, [selectedArticle, visibleArticles]);
  useEffect(() => {
    const domainsToOpen = new Set<string>();
    const categoriesToOpen = new Set<string>();
    if (selectedArticle) {
      const [domain, ...categoryParts] = selectedArticle.category.split(' / ');
      const category = categoryParts.join(' / ') || domain;
      domainsToOpen.add(domain);
      categoriesToOpen.add(`${domain}::${category}`);
    }
    if (searchQuery || selectedTag) {
      visibleArticles.forEach((article) => {
        const [domain, ...categoryParts] = article.category.split(' / ');
        const category = categoryParts.join(' / ') || domain;
        domainsToOpen.add(domain);
        categoriesToOpen.add(`${domain}::${category}`);
      });
    }
    setOpenDomains([...domainsToOpen]);
    setOpenCategories([...categoriesToOpen]);
  }, [contentMode, searchQuery, selectedArticle, selectedTag, visibleArticles]);

  const toggleDomain = (domain: string) => {
    setOpenDomains((current) =>
      current.includes(domain) ? current.filter((item) => item !== domain) : [...current, domain],
    );
  };
  const toggleCategory = (key: string) => {
    setOpenCategories((current) =>
      current.includes(key) ? current.filter((item) => item !== key) : [...current, key],
    );
  };

  return (
    <aside className={`sidebar ${isMobileNavigationOpen ? 'sidebar-open' : ''}`}>
      <nav className="sidebar-tabs" aria-label="Loại nội dung">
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
      {(searchQuery || selectedTag) && (
        <div className="filter-row">
          <span>Đang lọc nội dung</span>
          <button onClick={onClearFilters}>XÓA LỌC</button>
        </div>
      )}
      <div className="sidebar-section-heading article-list-heading">
        <span>NỘI DUNG</span>
      </div>
      <div className="article-list">
        {visibleArticles.length ? (
          Object.entries(groupedArticles).map(([domain, categoryGroups]) => {
            const isDomainOpen = openDomains.includes(domain);
            const domainArticles = Object.values(categoryGroups).flat();
            return (
              <section className={`nav-domain ${isDomainOpen ? 'open' : ''}`} key={domain}>
                <button
                  className="nav-domain-toggle"
                  aria-expanded={isDomainOpen}
                  onClick={() => toggleDomain(domain)}
                >
                  <span>
                    <ChevronDown size={13} />
                    {domain}
                  </span>
                  <b>{domainArticles.length}</b>
                </button>
                {isDomainOpen && (
                  <div className="nav-domain-content">
                    {Object.entries(categoryGroups).map(([category, groupArticles]) => {
                      const categoryKey = `${domain}::${category}`;
                      const isCategoryOpen = openCategories.includes(categoryKey);
                      return (
                        <section
                          className={`api-group ${isCategoryOpen ? 'open' : ''}`}
                          key={categoryKey}
                        >
                          <button
                            className="api-group-toggle"
                            aria-expanded={isCategoryOpen}
                            onClick={() => toggleCategory(categoryKey)}
                          >
                            <span>
                              <ChevronDown size={13} />
                              {category}
                            </span>
                            <b>{groupArticles.length}</b>
                          </button>
                          {isCategoryOpen && (
                            <div className="api-group-items">
                              {groupArticles.slice(0, groupArticleLimit).map((article) => (
                                <button
                                  key={article.id}
                                  className={`article-nav ${selectedArticleId === article.id ? 'active' : ''}`}
                                  onClick={() => onOpenArticle(article)}
                                >
                                  <span className="article-nav-copy">
                                    <strong>{article.title}</strong>
                                  </span>
                                  <ChevronRight size={14} />
                                </button>
                              ))}
                              {groupArticles.length > groupArticleLimit && (
                                <div className="article-list-more">
                                  Hiển thị {groupArticleLimit} / {groupArticles.length} bài trong
                                  nhóm
                                </div>
                              )}
                            </div>
                          )}
                        </section>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })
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
