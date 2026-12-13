import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const examples = new Set();
for (const name of await readdir('examples')) {
  if (name.endsWith('.vj')) examples.add((await readFile(join('examples', name), 'utf8')).trim());
}
let count = 0;
for (const locale of ['', 'zh']) {
  for (const section of ['start', 'guide']) {
    const dir = join('src/content/docs', locale, section);
    for (const name of await readdir(dir)) {
      if (!name.endsWith('.md')) continue;
      const page = await readFile(join(dir, name), 'utf8');
      for (const match of page.matchAll(/```vj\n([\s\S]*?)\n```/g)) {
        if (!examples.has(match[1].trim())) throw new Error(`Untested VJ example: ${join(dir, name)}`);
        count++;
      }
    }
  }
}
if (!count) throw new Error('No tutorial examples found');
console.log(`Checked ${count} tutorial snippets against executable examples`);
