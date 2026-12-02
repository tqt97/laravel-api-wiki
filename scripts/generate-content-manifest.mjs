import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const root = process.cwd();
const contentRoot = path.join(root, 'content');
const articleRoot = path.join(contentRoot, 'articles');
const outputPath = path.join(root, 'src', 'content', 'generated', 'manifest.ts');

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

const quote = (value) => JSON.stringify(value);
const files = (await walk(articleRoot)).sort();
const manifest = await Promise.all(
  files.map(async (file) => {
    const source = await readFile(file, 'utf8');
    const frontmatter = source.match(/^---\s*\n([\s\S]*?)\n---/m)?.[1] ?? '';
    const value = (key) => {
      const raw = frontmatter.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'))?.[1]?.trim() ?? '';
      return raw.replace(/^"([\s\S]*)"$/, '$1').replace(/\\"/g, '"');
    };
    const list = (key) =>
      value(key)
        .match(/\[([^\]]*)\]/)?.[1]
        ?.split(',')
        .map((item) => item.trim())
        .filter(Boolean) ?? [];
    const sourcePath = path.relative(contentRoot, file).split(path.sep).join('/');
    return {
      id: value('id'),
      title: value('title'),
      summary: value('summary'),
      category: value('category'),
      language: value('language'),
      source: value('source'),
      version: value('version'),
      level: value('level'),
      tags: list('tags'),
      related: list('related'),
      updated: value('updated'),
      kind: value('id').startsWith('topic-') ? 'article' : 'api',
      sourcePath,
    };
  }),
);

await mkdir(path.dirname(outputPath), { recursive: true });
await writeFile(
  outputPath,
  `import type { ArticleMeta } from '../index';\n\nexport const articleManifest: ArticleMeta[] = ${JSON.stringify(manifest, null, 2)};\n`,
  'utf8',
);
execFileSync(path.join(root, 'node_modules', '.bin', 'prettier'), ['--write', outputPath], {
  stdio: 'ignore',
});

console.log(`Generated content manifest: ${manifest.length} articles`);
