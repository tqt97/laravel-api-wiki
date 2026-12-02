import type { ArticleMeta } from '../content';

function updateMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export function updateSeo(article: ArticleMeta, isTagPage: boolean, tagName = article.tags[0]) {
  const pageTitle = isTagPage ? `${tagName} — API Index` : `${article.title} — API Index`;
  const description = isTagPage
    ? `Các API thuộc chủ đề ${tagName} trong API Index.`
    : article.summary;
  const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
  const imageUrl = `${window.location.origin}/api-index-og.svg`;

  document.title = pageTitle;
  updateMeta('name', 'description', description);
  updateMeta('property', 'og:title', pageTitle);
  updateMeta('property', 'og:description', description);
  updateMeta('property', 'og:url', canonicalUrl);
  updateMeta('property', 'og:image', imageUrl);
  updateMeta('property', 'og:type', isTagPage ? 'website' : 'article');
  updateMeta('name', 'twitter:title', pageTitle);
  updateMeta('name', 'twitter:description', description);
  updateMeta('name', 'twitter:image', imageUrl);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;

  let structuredData = document.head.querySelector<HTMLScriptElement>('#article-structured-data');
  if (!structuredData) {
    structuredData = document.createElement('script');
    structuredData.id = 'article-structured-data';
    structuredData.type = 'application/ld+json';
    document.head.appendChild(structuredData);
  }
  structuredData.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': isTagPage ? 'CollectionPage' : 'TechArticle',
    headline: pageTitle,
    description,
    inLanguage: 'vi-VN',
    url: canonicalUrl,
    image: imageUrl,
    dateModified: article.updated,
    author: { '@type': 'Organization', name: 'API Index' },
  });
}

export function updateIndexSeo() {
  const pageTitle = 'Wiki API Index — PHP và Laravel';
  const description =
    'Tra cứu API PHP và Laravel theo semantics, context, failure mode, ví dụ và giới hạn áp dụng.';
  const canonicalUrl = `${window.location.origin}/`;
  const imageUrl = `${window.location.origin}/api-index-og.svg`;

  document.title = pageTitle;
  updateMeta('name', 'description', description);
  updateMeta('property', 'og:title', pageTitle);
  updateMeta('property', 'og:description', description);
  updateMeta('property', 'og:url', canonicalUrl);
  updateMeta('property', 'og:image', imageUrl);
  updateMeta('property', 'og:type', 'website');
  updateMeta('name', 'twitter:title', pageTitle);
  updateMeta('name', 'twitter:description', description);
  updateMeta('name', 'twitter:image', imageUrl);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;

  let structuredData = document.head.querySelector<HTMLScriptElement>('#article-structured-data');
  if (!structuredData) {
    structuredData = document.createElement('script');
    structuredData.id = 'article-structured-data';
    structuredData.type = 'application/ld+json';
    document.head.appendChild(structuredData);
  }
  structuredData.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    headline: pageTitle,
    description,
    inLanguage: 'vi-VN',
    url: canonicalUrl,
    image: imageUrl,
    author: { '@type': 'Organization', name: 'API Index' },
  });
}
