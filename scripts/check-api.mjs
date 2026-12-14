import { readdir, readFile, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const vj = process.env.VJ_BIN;
if (!vj || !vj.startsWith('/')) throw new Error('Set VJ_BIN to an absolute executable path');
const dir = resolve('src/content/docs/api');
const work = await mkdtemp(join(tmpdir(), 'vj-docs-api-'));
let count = 0;
try {
  for (const file of await readdir(dir)) {
    if (!file.endsWith('.md') || file === 'index.md') continue;
    const module = file.slice(0, -3);
    const source = await readFile(join(dir, file), 'utf8');
    const block = source.match(/```vj\n([\s\S]*?)\n```/)?.[1];
    if (!block) throw new Error(`Missing declarations: ${file}`);
    const translated = await readFile(join('src/content/docs/zh/api', file), 'utf8');
    const translatedBlock = translated.match(/```vj\n([\s\S]*?)\n```/)?.[1];
    const normalize = (value) => value.replace(/\/\/[^\n]*/g, '').replace(/\s+/g, '');
    if (!translatedBlock || normalize(block) !== normalize(translatedBlock))
      throw new Error(`API declarations differ between languages: ${file}`);
    const declarations = [...block.matchAll(/^(?:async\s+func|func|struct|enum|type)\s+([A-Za-z_]\w*)/gm)].map((m) => m[1]);
    const reexports = source.split('## Re-exported types')[1] || '';
    declarations.push(...[...reexports.matchAll(/^- `([A-Za-z_]\w*)`/gm)].map((m) => m[1]));
    for (const name of declarations) {
      const input = join(work, 'check.vj');
      await writeFile(input, `import { ${name} } from "std.${module}"\nfunc main() -> int { return 0 }\n`);
      const result = spawnSync(vj, ['check', input], { cwd: work, encoding: 'utf8' });
      if (result.error) throw result.error;
      if (result.status !== 0) throw new Error(`std.${module}.${name}: ${result.stderr || result.stdout}`);
      count++;
    }
  }
  if (count === 0) throw new Error('No declarations checked');
  console.log(`Checked ${count} API declaration imports`);
} finally {
  await rm(work, { recursive: true, force: true });
}
