import { readdir, readFile, stat } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve('dist');
async function walk(dir) {
  const files = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, e.name);
    if (e.isDirectory()) files.push(...await walk(path));
    else if (path.endsWith('.html') && e.name !== '404.html') files.push(path);
  }
  return files;
}
const files = await walk(root);
let checked = 0;
for (const file of files) {
  const html = await readFile(file, 'utf8');
  if (!html.trim()) throw new Error(`Empty HTML page: ${file.slice(root.length)}`);
  const page = '/' + file.slice(root.length + 1).replace(/index\.html$/, '');
  const url = new URL(`/vj-docs/${page.replace(/^\//, '')}`, 'https://vjlanguage.github.io');
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const value = match[1].replaceAll('&amp;', '&');
    if (value.startsWith('#') || /^(mailto:|tel:|data:|javascript:)/.test(value)) continue;
    const target = new URL(value, url);
    if (target.origin !== url.origin || !target.pathname.startsWith('/vj-docs/')) continue;
    const relative = decodeURIComponent(target.pathname.slice('/vj-docs/'.length));
    let path = resolve(root, relative);
    if (!path.startsWith(root + '/') && path !== root) throw new Error(`Invalid link: ${value}`);
    try {
      const info = await stat(path);
      if (info.isDirectory()) path = join(path, 'index.html');
      await stat(path);
    } catch { throw new Error(`${file.slice(root.length)} links to missing ${value}`); }
    checked++;
  }
}
console.log(`Checked ${checked} local links across ${files.length} pages`);
