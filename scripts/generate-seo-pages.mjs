import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const articleDirectory = path.join(root, 'content', 'articles');
const outputDirectory = path.join(root, 'dist');
const configuredSiteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : '');
const siteUrl = configuredSiteUrl.replace(/\/$/, '');

const escapeHtml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

const encodePathSegment = (value) => encodeURIComponent(value).replace(/%2F/gi, '/');
const addMeta = (html, attribute, key, content) => {
  const pattern = new RegExp(`<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*/>`, 's');
  return html.replace(pattern, `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`);
};

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(target)));
    else if (entry.isFile() && entry.name.endsWith('.md')) files.push(target);
  }
  return files;
}

const files = await walk(articleDirectory);
const articlePages = [];
const tags = new Set();

for (const file of files) {
  const source = await readFile(file, 'utf8');
  const frontmatter = source.match(/^---\s*\n([\s\S]*?)\n---/m)?.[1] ?? '';
  const value = (key) => frontmatter.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'))?.[1]?.trim() ?? '';
  const articleId = value('id');
  const title = value('title');
  const description = value('summary');
  const updated = value('updated');
  const articleTags =
    value('tags')
      .match(/\[([^\]]*)\]/)?.[1]
      ?.split(',')
      .map((tag) => tag.trim())
      .filter(Boolean) ?? [];
  articleTags.forEach((tag) => tags.add(tag));
  articlePages.push({ articleId, title, description, updated });
}

const template = await readFile(path.join(outputDirectory, 'index.html'), 'utf8');
const createPage = ({ title, description, type, route, updated }) => {
  const canonical = `${siteUrl}${route}` || route;
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    );
  html = addMeta(html, 'name', 'description', description);
  html = addMeta(html, 'property', 'og:title', title);
  html = addMeta(html, 'property', 'og:description', description);
  html = addMeta(html, 'property', 'og:type', type);
  html = addMeta(html, 'property', 'og:image', `${siteUrl}/api-index-og.svg`);
  html = addMeta(html, 'name', 'twitter:title', title);
  html = addMeta(html, 'name', 'twitter:description', description);
  html = addMeta(html, 'name', 'twitter:image', `${siteUrl}/api-index-og.svg`);
  html = html.replace(
    '</head>',
    `<meta property="og:url" content="${escapeHtml(canonical)}" />\n  </head>`,
  );
  html = html.replace(
    '</body>',
    `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': type === 'article' ? 'TechArticle' : 'CollectionPage', headline: title, description, dateModified: updated, url: canonical, image: `${siteUrl}/api-index-og.svg` })}</script>\n  </body>`,
  );
  return html;
};

for (const article of articlePages) {
  const route = `/api/${encodePathSegment(article.articleId)}`;
  const destination = path.join(
    outputDirectory,
    'api',
    encodePathSegment(article.articleId),
    'index.html',
  );
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(
    destination,
    createPage({ ...article, title: `${article.title} — API Index`, type: 'article', route }),
    'utf8',
  );
}

for (const tag of tags) {
  const route = `/tag/${encodePathSegment(tag)}`;
  const destination = path.join(outputDirectory, 'tag', encodePathSegment(tag), 'index.html');
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(
    destination,
    createPage({
      title: `${tag} — API Index`,
      description: `Các API thuộc chủ đề ${tag} trong API Index.`,
      type: 'website',
      route,
    }),
    'utf8',
  );
}

console.log(`Generated SEO pages: ${articlePages.length} articles, ${tags.size} tags`);
