import { mkdir, readdir, readFile, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const catalogRoot = path.join(root, 'api-catalog');
const outputRoot = path.join(root, 'content', 'articles');
const apiOutputRoot = path.join(outputRoot, 'api');
const guideOutputRoot = path.join(outputRoot, 'guides');
const matrixPath = path.join(root, 'docs', 'API_CATALOG_IMPORT_MATRIX.md');
const sourceDate = '2026-11-29';
const updatedDate = '2026-12-02';

const categoryNames = {
  '01-eloquent-database': 'Laravel / Eloquent & Database',
  '02-http-security': 'Laravel / HTTP & Security',
  '03-queues-events': 'Laravel / Queues & Events',
  '04-content-presentation': 'Laravel / Content & Presentation',
  '05-runtime-operations': 'Laravel / Runtime & Operations',
  '06-first-party-packages': 'Laravel / First-party Packages',
  '07-laravel-13-additions': 'Laravel / Laravel 13',
  '08-core-runtime-apis': 'Laravel / Core Runtime',
  '09-storage-communication': 'Laravel / Storage & Communication',
  '10-testing-developer-tools': 'Laravel / Testing & Tools',
  '11-http-state-and-responses': 'Laravel / HTTP State',
  '12-redis-cache-rate-limiting': 'Laravel / Redis & Cache',
  '13-frontend-and-extensibility': 'Laravel / Frontend & Extensibility',
  '14-local-development-tooling': 'Laravel / Local Tooling',
  '15-search-indexing': 'Laravel / Search & Indexing',
  '16-external-resilience': 'Laravel / External Resilience',
  '17-api-representations': 'Laravel / API Representations',
  '18-first-party-auth-frontend': 'Laravel / Auth & Frontend',
  '19-advanced-database': 'Laravel / Advanced Database',
  '20-configuration-secrets': 'Laravel / Configuration & Secrets',
  '21-performance-capacity': 'Laravel / Performance & Capacity',
  '22-data-lifecycle': 'Laravel / Data Lifecycle',
  '23-upgrade-compatibility': 'Laravel / Upgrade & Compatibility',
  '24-security-abuse-controls': 'Laravel / Security & Abuse Controls',
  '25-application-bootstrap': 'Laravel / Application Bootstrap',
  '26-queue-orchestration': 'Laravel / Queue Orchestration',
  '27-events-observers': 'Laravel / Events & Observers',
};

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/\.md$/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const quote = (value) => `"${value.replaceAll('"', '\\"')}"`;
const firstHeading = (source) => source.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? '';
const cleanRelativeLinks = (source) =>
  source.replace(/\[([^\]]+)\]\((?!https?:\/\/|#)[^)]+\)/g, '$1');

const headings = (source) =>
  [...source.matchAll(/^(#{2,4})\s+(.+)$/gm)].map((match) => ({
    level: match[1].length,
    title: match[2].trim(),
    start: match.index,
    end: match.index + match[0].length,
  }));

const apiTokens = (heading) => [...heading.matchAll(/`([^`]+)`/g)].map((match) => match[1].trim());

const extractUseCase = (section) =>
  section.match(/\*\*Khi dùng\.\*\*\s*([\s\S]*?)(?=\n\n|\n> |\n\*\*|\n```|$)/)?.[1]?.trim() ?? '';

const extractAvoidance = (section) => {
  const withoutUseCase = section.replace(
    /\*\*Khi dùng\.\*\*[\s\S]*?(?=\n\n|\n> |\n\*\*|\n```|$)/,
    '',
  );
  const sentences = withoutUseCase
    .replace(/\n+/g, ' ')
    .split(/(?<=[.!?])\s+/)
    .filter((sentence) => /không dùng|không nên|tránh|đừng/i.test(sentence))
    .map((sentence) => sentence.replace(/^\*\*Khi dùng\.\*\*\s*/, '').trim());
  return sentences.slice(0, 2).join(' ').trim();
};

const sectionFor = (source, sourceHeadings, index) => {
  const heading = sourceHeadings[index];
  const next = sourceHeadings.find(
    (candidate, candidateIndex) => candidateIndex > index && candidate.level <= heading.level,
  );
  return source.slice(heading.end, next?.start ?? source.length).trim();
};

const parentContext = (sourceHeadings, index) =>
  sourceHeadings
    .slice(0, index)
    .filter((heading) => heading.level < 4)
    .slice(-2)
    .map((heading) => heading.title)
    .join(' / ');

const cleanGuideBody = (source) =>
  source
    .trimStart()
    .replace(/^(?:> \[!(?:NOTE|IMPORTANT)\]\n(?:>.*\n?)+\n?)+/, '')
    .replace(/^## Mục lục\n\n(?:- .*\n)+\n?/m, '')
    .trim();

const groups = (await readdir(catalogRoot, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory() && /^\d{2}-/.test(entry.name))
  .sort((a, b) => a.name.localeCompare(b.name));
const entries = [];
const sourceEntries = [];
const sourceFiles = new Set();

for (const group of groups) {
  const files = (await readdir(path.join(catalogRoot, group.name)))
    .filter((file) => file.endsWith('.md') && file !== 'README.md')
    .sort();

  for (const file of files) {
    const relativeSource = path.join(group.name, file);
    sourceFiles.add(relativeSource);
    const source = cleanRelativeLinks(
      await readFile(path.join(catalogRoot, relativeSource), 'utf8'),
    );
    const sourceHeadings = headings(source);
    const sourceTitle = firstHeading(source);
    sourceEntries.push({ group: group.name, relativeSource, source, sourceTitle });
    const apiHeadings = sourceHeadings
      .map((heading, index) => ({ heading, index }))
      .filter(({ heading }) => heading.level === 4 && apiTokens(heading.title).length > 0);

    for (const { heading, index } of apiHeadings) {
      const section = sectionFor(source, sourceHeadings, index);
      const context = parentContext(sourceHeadings, index);

      for (const token of apiTokens(heading.title)) {
        const apiSlug = slugify(token) || `api-${entries.length + 1}`;
        const sourceSlug = slugify(relativeSource.replaceAll('/', '-'));
        entries.push({
          api: token,
          category: categoryNames[group.name],
          context,
          group: group.name,
          id: `catalog-${sourceSlug}-${apiSlug}`,
          relativeSource,
          section,
          sourceTitle,
        });
      }
    }
  }
}

const usedIds = new Map();
for (const entry of entries) {
  const count = (usedIds.get(entry.id) ?? 0) + 1;
  usedIds.set(entry.id, count);
  if (count > 1) entry.id = `${entry.id}-${count}`;
}

const generatedRoots = [outputRoot, apiOutputRoot, guideOutputRoot];
for (const generatedRoot of generatedRoots) {
  try {
    const generatedFiles = (await readdir(generatedRoot)).filter(
      (file) => file.startsWith('catalog-') || file.startsWith('topic-'),
    );
    await Promise.all(generatedFiles.map((file) => unlink(path.join(generatedRoot, file))));
  } catch {
    // The split directories are created on the first sync.
  }
}
await mkdir(apiOutputRoot, { recursive: true });
await mkdir(guideOutputRoot, { recursive: true });

const topicIds = new Map(
  sourceEntries.map((entry) => [
    entry.relativeSource,
    `topic-${slugify(entry.relativeSource.replaceAll('/', '-'))}`,
  ]),
);

for (const entry of sourceEntries) {
  const topicId = topicIds.get(entry.relativeSource);
  const siblingTopics = sourceEntries
    .filter(
      (candidate) =>
        candidate.group === entry.group && candidate.relativeSource !== entry.relativeSource,
    )
    .slice(0, 3)
    .map((candidate) => topicIds.get(candidate.relativeSource));
  const apiEntries = entries.filter(
    (candidate) => candidate.relativeSource === entry.relativeSource,
  );
  const related = [...siblingTopics, ...apiEntries.slice(0, 8).map((candidate) => candidate.id)]
    .filter(Boolean)
    .slice(0, 6);
  const sourceBody = cleanGuideBody(entry.source.replace(/^#\s+.+\n?/, ''));
  const body = `# ${entry.sourceTitle}\n\n## Bản chất\n\nĐây là bài viết tổng hợp chuyên sâu về **${entry.sourceTitle}**, được biên tập từ một source file của API catalog. Bài này giữ context, trade-off và các API liên quan để người đọc hiểu toàn cảnh trước khi đi vào từng API đơn.\n\n## Khi dùng\n\nDùng bài viết này để xây mental model, chọn hướng thiết kế và xác định API cần đọc tiếp. Khi đã biết chính xác method/class cần gọi, chuyển sang tab **API** để đọc bài reference riêng cho API đó.\n\n## Khi không dùng\n\nKhông dùng bài tổng hợp này như substitute cho contract runtime của từng API. Với code production, hãy mở API article tương ứng và kiểm tra owner, version, adapter, exception, side effect và test case.\n\n${sourceBody}\n\n## API liên quan\n\n${related.length ? related.map((id) => `- [${entries.find((candidate) => candidate.id === id)?.api ?? sourceEntries.find((candidate) => topicIds.get(candidate.relativeSource) === id)?.sourceTitle ?? id}](./${id})`).join('\n') : '- Chưa có nội dung liên quan.'}\n\n## Nguồn và kiểm chứng\n\n- Nguồn catalog: \`api-catalog/${entry.relativeSource}\`.\n- Nền tảng catalog: Laravel 13.44.1, framework branch \`13.x\`, đối chiếu ngày ${sourceDate}.\n- Nội dung và snippet được giữ từ catalog, chưa chạy trong ứng dụng này trừ khi bài ghi rõ bằng chứng runtime.\n- Bài viết này là lớp tổng quan; các API đơn được tách riêng và được liên kết trong matrix.\n`;
  const frontmatter = [
    '---',
    `id: ${topicId}`,
    `title: ${entry.sourceTitle}`,
    `summary: ${quote(`Bài viết chuyên sâu về ${entry.sourceTitle}: mental model, trade-off, API liên quan và giới hạn áp dụng.`)}`,
    `category: ${categoryNames[entry.group]}`,
    'language: PHP',
    `source: Laravel Framework 13.x / api-catalog/${entry.relativeSource}`,
    'version: Laravel 13.44.1',
    'level: intermediate',
    `tags: [laravel, api-catalog, article, ${slugify(entry.group.replace(/^\d+-/, ''))}]`,
    `related: [${related.join(', ')}]`,
    `updated: ${updatedDate}`,
    '---',
    '',
  ].join('\n');
  const compactGuideBody = body.replace(
    /^# ([^\n]+)\n\n## Bản chất\n\n[\s\S]*?\n\n## Khi không dùng\n\n[\s\S]*?\n\n(?=\S)/,
    '# $1\n\n',
  );
  await writeFile(
    path.join(guideOutputRoot, `${topicId}.md`),
    frontmatter + compactGuideBody,
    'utf8',
  );
}

for (const [index, entry] of entries.entries()) {
  const sameSource = entries.filter(
    (candidate) => candidate.relativeSource === entry.relativeSource && candidate.id !== entry.id,
  );
  const related = sameSource.slice(0, 3).map((candidate) => candidate.id);
  const tags = [
    'laravel',
    'api-catalog',
    slugify(entry.group.replace(/^\d+-/, '')),
    slugify(entry.api),
  ];
  if (entry.group === '07-laravel-13-additions') tags.push('laravel-13');

  const useCase = extractUseCase(entry.section);
  const avoidance =
    extractAvoidance(entry.section) ||
    'Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.';
  const body = `# ${entry.api}\n\n## Bản chất\n\n\`${entry.api}\` là API được tách riêng từ bài **${entry.sourceTitle}**. Context nguồn: **${entry.context || 'API reference'}**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.\n\n${entry.section}\n\n## Khi dùng\n\n${useCase || `Dùng \`${entry.api}\` khi semantics của nó đúng với flow cần xử lý; xác nhận package, version, input/output và failure mode trước khi đưa vào production.`}\n\n## Khi không dùng\n\n${avoidance}\n\n## API liên quan\n\n${related.length ? related.map((id) => `- [${entries.find((candidate) => candidate.id === id).api}](./${id})`).join('\n') : '- Chưa có API cùng nguồn để liên kết.'}\n\n## Nguồn và kiểm chứng\n\n- Nguồn catalog: \`api-catalog/${entry.relativeSource}\`.\n- Bài nguồn: **${entry.sourceTitle}**; context: **${entry.context || 'API reference'}**.\n- Nền tảng catalog: Laravel 13.44.1, framework branch \`13.x\`, đối chiếu ngày ${sourceDate}.\n- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.\n- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.\n`;

  const frontmatter = [
    '---',
    `id: ${entry.id}`,
    `title: ${entry.api}`,
    `summary: ${quote(`Tra cứu ${entry.api}: semantics, cách dùng, giới hạn và failure mode.`)}`,
    `category: ${entry.category}`,
    'language: PHP',
    `source: Laravel Framework 13.x / api-catalog/${entry.relativeSource}`,
    'version: Laravel 13.44.1',
    'level: intermediate',
    `tags: [${[...new Set(tags)].join(', ')}]`,
    `related: [${related.join(', ')}]`,
    `updated: ${updatedDate}`,
    '---',
    '',
  ].join('\n');

  await writeFile(path.join(apiOutputRoot, `${entry.id}.md`), frontmatter + body, 'utf8');
  if ((index + 1) % 100 === 0) console.log(`Generated ${index + 1} API articles`);
}

const matrixRows = entries.map(
  (entry, index) =>
    `| ${index + 1} | \`${entry.relativeSource}\` | \`${entry.api}\` | \`${entry.id}\` | ${entry.category} | Split API article + normalized template | Static only; runtime not run in this repo |`,
);
const matrix = `# API catalog import matrix\n\nGenerated by \`npm run catalog:sync\` from \`api-catalog/\`. The matrix records API-level extraction separately from runtime proof.\n\n## Summary\n\n- Catalog source files: **68**\n- Extracted API articles: **${entries.length}**\n- Existing hand-written articles retained: **6**\n- Runtime Laravel/PHP execution in this project: **not available**\n- Static checks: frontmatter/related validation, template sections, Prettier, TypeScript and Vite build\n\n## Status contract\n\n- **Split API article + normalized template:** each row maps one extracted inline API token to one project article. When the catalog heading grouped multiple APIs, the importer creates one focused article per token and retains the source section as evidence/context.\n- **Static only; runtime not run in this repo:** catalog claims and snippets are not production/runtime proof. Run them against the target Laravel/PHP/package/driver before relying on them.\n\n## Matrix\n\n| # | Catalog source | API focus | Project article | Category | Work completed | Evidence boundary |\n| ---: | --- | --- | --- | --- | --- | --- |\n${matrixRows.join('\n')}\n`;

const topicRows = sourceEntries.map((entry, index) => {
  const topicId = topicIds.get(entry.relativeSource);
  return `| ${index + 1} | \`${entry.relativeSource}\` | \`${topicId}\` | ${categoryNames[entry.group]} | Professional source article + API links | Static only; runtime not run in this repo |`;
});
const matrixWithTopics = matrix
  .replace('Catalog source files: **68**', `Catalog source files: **${sourceFiles.size}**`)
  .replace(
    `- Extracted API articles: **${entries.length}**`,
    `- Source article pages: **${sourceEntries.length}**\n- Extracted API articles: **${entries.length}**`,
  )
  .replace(
    '## Matrix\n\n| # | Catalog source | API focus | Project article | Category | Work completed | Evidence boundary |',
    `## Source article matrix\n\n| # | Catalog source | Bài viết | Category | Work completed | Evidence boundary |\n| ---: | --- | --- | --- | --- | --- |\n${topicRows.join('\n')}\n\n## API article matrix\n\n| # | Catalog source | API focus | Project article | Category | Work completed | Evidence boundary |`,
  );
await writeFile(matrixPath, matrixWithTopics, 'utf8');
console.log(
  `Extracted API catalog: ${entries.length} articles from ${sourceFiles.size} source files`,
);
