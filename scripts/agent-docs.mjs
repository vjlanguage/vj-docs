import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

async function markdownFiles(dir) {
  const result = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) result.push(...await markdownFiles(path));
    else if (entry.name.endsWith('.md')) result.push(path);
  }
  return result.sort();
}

export function agentDocs() {
  let baseUrl;
  return {
    name: 'vj-agent-docs',
    hooks: {
      'astro:config:done': ({ config }) => {
        if (!config.site) throw new Error('Agent documentation requires a site URL');
        baseUrl = new URL(`${config.base.replace(/\/$/, '')}/`, config.site);
      },
      'astro:build:done': async ({ dir }) => {
        const sourceRoot = join(process.cwd(), 'src/content/docs');
        const outputRoot = fileURLToPath(dir);
        const pages = [];
        const routes = new Map();
        for (const file of await markdownFiles(sourceRoot)) {
          const path = relative(sourceRoot, file).split(sep).join('/');
          const slug = path.replace(/\.md$/, '').toLowerCase();
          const route = slug === 'index' ? '' : slug.replace(/(^|\/)index$/, '');
          const markdownPath = `${slug}.md`;
          const source = await readFile(file, 'utf8');
          const frontmatter = source.match(/^---\s*\n([\s\S]*?)\n---\s*\n/);
          const title = frontmatter?.[1].match(/^title:\s*(.+)$/m)?.[1].trim().replace(/^['"]|['"]$/g, '');
          if (!title) throw new Error(`Missing title in ${path}`);
          const page = { path, route, markdownPath, title, body: source.slice(frontmatter[0].length) };
          const routeUrl = new URL(route ? `${route}/` : '', baseUrl).pathname;
          if (routes.has(routeUrl)) throw new Error(`Duplicate documentation route: ${routeUrl}`);
          routes.set(routeUrl, page);
          pages.push(page);
        }

        const sections = new Map();
        const full = [];
        for (const page of pages) {
          const htmlUrl = new URL(page.route ? `${page.route}/` : '', baseUrl);
          const markdownUrl = new URL(page.markdownPath, baseUrl).href;
          const body = page.body.replace(/(\]\()([^\s)]+)(\))/g, (match, before, target, after) => {
            if (target.startsWith('#') || /^(?:https?:|mailto:|tel:|data:)/i.test(target)) return match;
            const resolved = new URL(target, htmlUrl);
            const destination = routes.get(resolved.pathname);
            if (!destination) return match;
            return `${before}${new URL(destination.markdownPath, baseUrl).href}${resolved.search}${resolved.hash}${after}`;
          });
          const content = `# ${page.title}\n\n${body.trim()}\n`;
          const target = join(outputRoot, page.markdownPath);
          await mkdir(dirname(target), { recursive: true });
          await writeFile(target, content);
          const parts = page.path.split('/');
          const language = parts[0] === 'zh' ? 'Chinese' : 'English';
          const section = language === 'Chinese' ? parts[1] : parts[0];
          const group = `${language} — ${{ start: 'Getting started', guide: 'Language guide', api: 'API reference' }[section] || 'Overview'}`;
          if (!sections.has(group)) sections.set(group, []);
          sections.get(group).push(`- [${page.title.replace(/[\[\]]/g, '')}](${markdownUrl})`);
          full.push(`---\n\nSource: ${markdownUrl}\n\n${content}`);
        }
        const header = `# VJ Language documentation\n\n> Official VJ language installation, tutorials and standard-library references for AI agents.\n\nUse the page links below to retrieve Markdown documentation. The [canonical, automatically updated index](${new URL('llms.txt', baseUrl).href}) is hosted on the documentation site. The VJ language distribution and release notes are available at https://github.com/vjlanguage/vj-language/releases.\n\n`;
        const index = header + [...sections].map(([name, links]) => `## ${name}\n\n${links.join('\n')}\n`).join('\n') + `\n## Complete text\n\n- [Full documentation](${new URL('llms-full.txt', baseUrl).href})\n`;
        await writeFile(join(outputRoot, 'llms.txt'), index);
        await writeFile(join(outputRoot, 'llms-full.txt'), `${index}\n${full.join('\n')}`);
        console.log(`Generated agent documentation for ${pages.length} pages`);
      },
    },
  };
}
