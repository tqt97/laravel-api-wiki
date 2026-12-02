import { useEffect, useMemo, useState } from 'react';
import Fuse from 'fuse.js';
import { ArrowUp } from 'lucide-react';
import { articles, categories, type Article } from '../content';
import { ArticleReader } from '../components/ArticleReader';
import { Sidebar } from '../components/Sidebar';
import { SiteHeader } from '../components/SiteHeader';
import { TableOfContents } from '../components/TableOfContents';
import { articleUrl, readRoute, resolveRouteArticle, tagUrl } from './routes';
import { updateSeo } from './seo';

export function App() {
  const initialRoute = readRoute();
  const initialArticle = resolveRouteArticle(initialRoute, articles);
  const [selectedArticleId, setSelectedArticleId] = useState(initialArticle.id);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [selectedTag, setSelectedTag] = useState(initialRoute.tag);
  const [isDarkMode, setIsDarkMode] = useState(localStorage.getItem('theme') === 'dark');
  const [isMobileNavigationOpen, setIsMobileNavigationOpen] = useState(false);
  const [isTocVisible, setIsTocVisible] = useState(true);
  const [activeSectionId, setActiveSectionId] = useState('');

  const selectedArticle =
    articles.find((article) => article.id === selectedArticleId) ?? articles[0];
  const searchIndex = useMemo(
    () =>
      new Fuse(articles, {
        keys: [
          { name: 'title', weight: 0.42 },
          { name: 'summary', weight: 0.24 },
          { name: 'tags', weight: 0.14 },
          { name: 'category', weight: 0.1 },
          { name: 'body', weight: 0.1 },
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
      : articles;
    if (selectedCategory !== 'Tất cả')
      items = items.filter((article) => article.category === selectedCategory);
    if (selectedTag) items = items.filter((article) => article.tags.includes(selectedTag));
    return items;
  }, [searchQuery, selectedCategory, selectedTag, searchIndex]);
  const sectionHeadings = useMemo(
    () =>
      [...selectedArticle.body.matchAll(/^## (.+)$/gm)].map((match, index) => ({
        id: `section-${index}`,
        title: match[1],
      })),
    [selectedArticle],
  );
  const relatedArticles = selectedArticle.related
    .map((id) => articles.find((article) => article.id === id))
    .filter((article): article is Article => Boolean(article));
  const availableTags = useMemo(
    () => [...new Set(articles.flatMap((article) => article.tags))].slice(0, 8),
    [],
  );

  useEffect(() => {
    document.documentElement.dataset.theme = isDarkMode ? 'dark' : 'light';
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    const isTagPage = window.location.pathname.startsWith('/tag/');
    if (!isTagPage && window.location.pathname !== articleUrl(selectedArticle.id))
      history.replaceState(null, '', articleUrl(selectedArticle.id));
    updateSeo(selectedArticle, isTagPage, selectedTag);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSectionId(sectionHeadings[0]?.id ?? '');
  }, [selectedArticle.id, selectedArticle.title, selectedTag, sectionHeadings]);

  useEffect(() => {
    const handleRouteChange = () => {
      const route = readRoute();
      setSelectedArticleId(resolveRouteArticle(route, articles).id);
      setSelectedTag(route.tag);
      setSearchQuery('');
      setSelectedCategory('Tất cả');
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
  }, [selectedArticle.id, sectionHeadings]);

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
  }, [selectedArticle.id, isTocVisible]);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        document.querySelector<HTMLInputElement>('#search')?.focus();
      }
      if (event.key === 'Escape') {
        setSearchQuery('');
        document.activeElement instanceof HTMLElement && document.activeElement.blur();
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const openArticle = (article: Article) => {
    setSelectedArticleId(article.id);
    setSelectedTag('');
    setIsMobileNavigationOpen(false);
    history.pushState(null, '', articleUrl(article.id));
  };
  const clearFilters = () => {
    setSearchQuery('');
    setSelectedTag('');
    setSelectedCategory('Tất cả');
    history.pushState(null, '', articleUrl(selectedArticle.id));
  };
  const setTagFilter = (tag: string) => {
    setSelectedTag(tag);
    setSearchQuery('');
    setSelectedCategory('Tất cả');
    history.pushState(null, '', tagUrl(tag));
  };
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setSelectedCategory('Tất cả');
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
        articleCount={articles.length}
        isDarkMode={isDarkMode}
        isMobileNavigationOpen={isMobileNavigationOpen}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
        onToggleMobileNavigation={() => setIsMobileNavigationOpen(!isMobileNavigationOpen)}
      />
      <div className="workspace">
        <Sidebar
          articles={articles}
          categories={categories}
          visibleArticles={visibleArticles}
          selectedArticleId={selectedArticle.id}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          selectedTag={selectedTag}
          isMobileNavigationOpen={isMobileNavigationOpen}
          onSearchChange={handleSearchChange}
          onCategoryChange={setSelectedCategory}
          onClearFilters={clearFilters}
          onOpenArticle={openArticle}
        />
        <ArticleReader
          article={selectedArticle}
          relatedArticles={relatedArticles}
          onToggleToc={() => setIsTocVisible(!isTocVisible)}
          onTagFilter={setTagFilter}
          onOpenArticle={openArticle}
        />
        {isTocVisible && (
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
      >
        <ArrowUp size={16} />
        <span>Đầu trang</span>
      </button>
    </div>
  );
}
