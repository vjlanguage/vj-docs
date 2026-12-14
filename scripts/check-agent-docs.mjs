import { readFile, readdir, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';

async function files(dir, extension) {
  const result = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) result.push(...await files(path, extension));
    else if (path.endsWith(extension)) result.push(path);
  }
  return result;
}

const source = await files('src/content/docs', '.md');
const index = await readFile('dist/llms.txt', 'utf8');
const prefix = 'https://vjlanguage.github.io/vj-docs/';
const links = [...index.matchAll(/\]\((https:\/\/vjlanguage\.github\.io\/vj-docs\/[^)]+\.md)\)/g)].map(match => match[1]);
if (links.length !== source.length || new Set(links).size !== source.length) {
  throw new Error(`Expected ${source.length} unique Markdown links, got ${links.length}`);
}
for (const file of source) {
  const path = relative('src/content/docs', file).replaceAll('\\', '/').toLowerCase();
  const url = `${prefix}${path}`;
  if (!links.includes(url)) throw new Error(`Missing Markdown index link: ${url}`);
  const markdown = await readFile(join('dist', path), 'utf8');
  if (!markdown.startsWith('# ') || markdown.trim().length < 20) throw new Error(`Empty Markdown page: ${path}`);
  for (const match of markdown.matchAll(/\]\((https:\/\/vjlanguage\.github\.io\/vj-docs\/[^)#?]+\.md)(?:[?#][^)]*)?\)/g)) {
    await stat(join('dist', decodeURIComponent(match[1].slice(prefix.length))));
  }
}
const full = await readFile('dist/llms-full.txt', 'utf8');
for (const link of links) {
  if (!full.includes(`Source: ${link}\n`)) throw new Error(`Missing full-text page: ${link}`);
}
console.log(`Checked ${links.length} indexed Markdown pages and the full text`);
