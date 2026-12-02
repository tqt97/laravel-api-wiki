import { useEffect, useMemo, useState } from 'react';
import Fuse from 'fuse.js';
import { ArrowUp } from 'lucide-react';
import { articles, categories, loadArticle, type Article, type ArticleMeta } from '../content';
import { CatalogIndex } from '../components/CatalogIndex';
import { ArticleReader } from '../components/ArticleReader';
import { Sidebar } from '../components/Sidebar';
import { SiteHeader } from '../components/SiteHeader';
import { TableOfContents } from '../components/TableOfContents';
import { articleUrl, readRoute, resolveRouteArticle, tagUrl } from './routes';
import { updateIndexSeo, updateSeo } from './seo';

type ContentMode = 'api' | 'articles';

export function App() {
  const initialRoute = readRoute();
  const initialArticle = resolveRouteArticle(initialRoute, articles);
  const apiArticles = articles.filter((article) => !article.id.startsWith('topic-'));
  const topicArticles = articles.filter((article) => article.id.startsWith('topic-'));
  const initialContentMode: ContentMode = initialArticle.id.startsWith('topic-')
    ? 'articles'
    : 'api';
  const [selectedArticleId, setSelectedArticleId] = useState(initialArticle.id);
  const [loadedArticle, setLoadedArticle] = useState<Article | null>(null);
  const [isArticleLoading, setIsArticleLoading] = useState(false);
  const [articleLoadError, setArticleLoadError] = useState<string | null>(null);
  const [isIndexPage, setIsIndexPage] = useState(initialRoute.isIndex);
  const [contentMode, setContentMode] = useState<ContentMode>(initialContentMode);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState(initialRoute.tag);
  const [isDarkMode, setIsDarkMode] = useState(localStorage.getItem('theme') === 'dark');
  const [isMobileNavigationOpen, setIsMobileNavigationOpen] = useState(false);
  const [isTocVisible, setIsTocVisible] = useState(true);
  const [activeSectionId, setActiveSectionId] = useState('');

  const selectedArticleMeta =
    articles.find((article) => article.id === selectedArticleId) ?? articles[0];
  const contentArticles = contentMode === 'api' ? apiArticles : topicArticles;
  const searchIndex = useMemo(
    () =>
      new Fuse(articles, {
        keys: [
          { name: 'title', weight: 0.42 },
          { name: 'summary', weight: 0.24 },
          { name: 'tags', weight: 0.14 },
          { name: 'category', weight: 0.1 },
        ],
        threshold: 0.34,
        includeScore: true,
        ignoreLocation: true,
        minMatchCharLength: 2,
      }),
    [],
  );
  const visibleArticles = useMemo(() => {
    let items = searchQuery.trim()
      ? searchIndex.search(searchQuery.trim()).map((result) => result.item)
      : contentArticles;
    if (searchQuery.trim()) {
      items = items.filter((article) => contentArticles.some((item) => item.id === article.id));
    }
    if (selectedTag) items = items.filter((article) => article.tags.includes(selectedTag));
    return items;
  }, [contentArticles, searchQuery, selectedTag, searchIndex]);
  const sectionHeadings = useMemo(
    () =>
      [...(loadedArticle?.body ?? '').matchAll(/^## (.+)$/gm)].map((match, index) => ({
        id: `section-${index}`,
        title: match[1],
      })),
    [loadedArticle],
  );
  const relatedArticles = selectedArticleMeta.related
    .map((id) => articles.find((article) => article.id === id))
    .filter((article): article is ArticleMeta => Boolean(article));
  const availableTags = useMemo(
    () => [...new Set(contentArticles.flatMap((article) => article.tags))].slice(0, 8),
    [contentArticles],
  );

  useEffect(() => {
    document.documentElement.dataset.theme = isDarkMode ? 'dark' : 'light';
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    if (!isMobileNavigationOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileNavigationOpen]);

  useEffect(() => {
    if (isIndexPage) {
      setLoadedArticle(null);
      setIsArticleLoading(false);
      setArticleLoadError(null);
      return;
    }
    let cancelled = false;
    setIsArticleLoading(true);
    setArticleLoadError(null);
    loadArticle(selectedArticleMeta)
      .then((article) => {
        if (!cancelled) setLoadedArticle(article);
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          console.error(error);
          setArticleLoadError('Không tải được nội dung bài viết này.');
        }
      })
      .finally(() => {
        if (!cancelled) setIsArticleLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isIndexPage, selectedArticleMeta]);

  useEffect(() => {
    const isTagPage = window.location.pathname.startsWith('/tag/');
    if (isIndexPage) {
      updateIndexSeo();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSectionId('');
      return;
    }
    if (!isTagPage && window.location.pathname !== articleUrl(selectedArticleMeta.id))
      history.replaceState(null, '', articleUrl(selectedArticleMeta.id));
    updateSeo(selectedArticleMeta, isTagPage, selectedTag);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSectionId(sectionHeadings[0]?.id ?? '');
  }, [
    isIndexPage,
    selectedArticleMeta.id,
    selectedArticleMeta.title,
    selectedTag,
    sectionHeadings,
  ]);

  useEffect(() => {
    const handleRouteChange = () => {
      const route = readRoute();
      const routeArticle = resolveRouteArticle(route, articles);
      setIsIndexPage(route.isIndex);
      setSelectedArticleId(routeArticle.id);
      setContentMode(routeArticle.id.startsWith('topic-') ? 'articles' : 'api');
      setSelectedTag(route.tag);
      setSearchQuery('');
    };
    window.addEventListener('popstate', handleRouteChange);
    return () => window.removeEventListener('popstate', handleRouteChange);
  }, []);

  useEffect(() => {
    const headings = [...document.querySelectorAll<HTMLElement>('.markdown-body h2')];
    headings.forEach((heading, index) => {
      heading.id = `section-${index}`;
    });
    if (!headings.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleHeading = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visibleHeading) setActiveSectionId(visibleHeading.target.id);
      },
      { rootMargin: '-16% 0px -68% 0px', threshold: [0, 1] },
    );
    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [selectedArticleMeta.id, sectionHeadings]);

  useEffect(() => {
    const updateReadingState = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollableHeight > 0 ? Math.min(100, (window.scrollY / scrollableHeight) * 100) : 0;
      document.documentElement.style.setProperty('--reading-progress', `${progress}%`);
      document.documentElement.dataset.backToTop = window.scrollY > 420 ? 'visible' : 'hidden';
    };
    updateReadingState();
    window.addEventListener('scroll', updateReadingState, { passive: true });
    window.addEventListener('resize', updateReadingState);
    return () => {
      window.removeEventListener('scroll', updateReadingState);
      window.removeEventListener('resize', updateReadingState);
    };
  }, [selectedArticleMeta.id, isTocVisible]);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        document.querySelector<HTMLInputElement>('#header-search')?.focus();
      }
      if (event.key === 'Escape') {
        setSearchQuery('');
        setIsMobileNavigationOpen(false);
        document.activeElement instanceof HTMLElement && document.activeElement.blur();
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const openArticle = (article: ArticleMeta) => {
    setIsIndexPage(false);
    setSelectedArticleId(article.id);
    setContentMode(article.id.startsWith('topic-') ? 'articles' : 'api');
    setSelectedTag('');
    setIsMobileNavigationOpen(false);
    history.pushState(null, '', articleUrl(article.id));
  };
  const switchContentMode = (mode: ContentMode) => {
    setContentMode(mode);
    setIsIndexPage(true);
    setSearchQuery('');
    setSelectedTag('');
    history.pushState(null, '', '/');
  };
  const clearFilters = () => {
    setSearchQuery('');
    setSelectedTag('');
    history.pushState(null, '', articleUrl(selectedArticleMeta.id));
  };
  const setTagFilter = (tag: string) => {
    setSelectedTag(tag);
    setSearchQuery('');
    history.pushState(null, '', tagUrl(tag));
  };
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setSelectedTag('');
  };
  const selectSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="app-shell">
      <div className="reading-progress" aria-hidden="true" />
      <SiteHeader
        apiCount={apiArticles.length}
        articleCount={topicArticles.length}
        contentMode={contentMode}
        isDarkMode={isDarkMode}
        isMobileNavigationOpen={isMobileNavigationOpen}
        searchQuery={searchQuery}
        onContentModeChange={switchContentMode}
        onSearchChange={handleSearchChange}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
        onToggleMobileNavigation={() => setIsMobileNavigationOpen(!isMobileNavigationOpen)}
      />
      {isMobileNavigationOpen && (
        <button
          className="mobile-nav-overlay"
          onClick={() => setIsMobileNavigationOpen(false)}
          aria-label="Đóng danh mục"
        />
      )}
      <div className="workspace">
        <Sidebar
          contentMode={contentMode}
          apiCount={apiArticles.length}
          articleCount={topicArticles.length}
          visibleArticles={visibleArticles}
          selectedArticleId={isIndexPage ? '' : selectedArticleMeta.id}
          searchQuery={searchQuery}
          selectedTag={selectedTag}
          isMobileNavigationOpen={isMobileNavigationOpen}
          onContentModeChange={switchContentMode}
          onClearFilters={clearFilters}
          onOpenArticle={openArticle}
        />
        {isIndexPage ? (
          <CatalogIndex
            apiArticles={apiArticles}
            topicArticles={topicArticles}
            categories={categories}
            contentMode={contentMode}
            onContentModeChange={switchContentMode}
            onOpenArticle={openArticle}
          />
        ) : isArticleLoading ? (
          <main className="reader article-loading">Đang tải nội dung…</main>
        ) : articleLoadError ? (
          <main className="reader article-error" role="alert">
            {articleLoadError}
          </main>
        ) : !loadedArticle ? (
          <main className="reader article-loading">Đang tải nội dung…</main>
        ) : (
          <ArticleReader
            article={loadedArticle}
            relatedArticles={relatedArticles}
            onToggleToc={() => setIsTocVisible(!isTocVisible)}
            onTagFilter={setTagFilter}
            onOpenArticle={openArticle}
          />
        )}
        {!isIndexPage && isTocVisible && (
          <TableOfContents
            headings={sectionHeadings}
            activeSectionId={activeSectionId}
            onSelect={selectSection}
            tags={availableTags}
            onTagFilter={setTagFilter}
          />
        )}
      </div>
      <button
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Về đầu trang"
        title="Về đầu trang"
      >
        <ArrowUp size={16} />
      </button>
    </div>
  );
}
