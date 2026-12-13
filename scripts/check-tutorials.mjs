import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const examples = new Set();
const developmentExamples = new Set();
async function collectExamples(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await collectExamples(path);
    else if (entry.name.endsWith('.vj')) {
      const example = (await readFile(path, 'utf8')).trim();
      examples.add(example);
      if (path.startsWith('examples/development/')) developmentExamples.add(example);
    }
  }
}
await collectExamples('examples');
let count = 0;
let developmentCount = 0;
for (const locale of ['', 'zh']) {
  for (const section of ['start', 'guide']) {
    const dir = join('src/content/docs', locale, section);
    for (const name of await readdir(dir)) {
      if (!name.endsWith('.md')) continue;
      const page = await readFile(join(dir, name), 'utf8');
      for (const match of page.matchAll(/```vj\n([\s\S]*?)\n```/g)) {
        if (!examples.has(match[1].trim())) throw new Error(`Untested VJ example: ${join(dir, name)}`);
        if (developmentExamples.has(match[1].trim())) developmentCount++;
        count++;
      }
    }
  }
}
if (!count) throw new Error('No tutorial examples found');
console.log(`Matched ${count} tutorial snippets to examples (${developmentCount} development; candidate compiler required)`);
