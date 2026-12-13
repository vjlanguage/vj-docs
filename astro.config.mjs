import { defineConfig } from 'astro/config';
import { readFileSync } from 'node:fs';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://vjlanguage.github.io',
  base: '/vj-docs',
  integrations: [starlight({
    title: 'VJ Language',
    description: 'Learn VJ Language: installation, tutorials and API reference.',
    social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/vjlanguage/vj-language' }],
    locales: { root: { label: 'English', lang: 'en' }, zh: { label: '简体中文', lang: 'zh-CN' } },
    sidebar: [
      { label: 'Start here', translations: { 'zh-CN': '开始使用' }, items: [{ autogenerate: { directory: 'start' } }] },
      { label: 'Language guide', translations: { 'zh-CN': '语言指南' }, items: [{ autogenerate: { directory: 'guide' } }] },
      { label: 'API reference', translations: { 'zh-CN': 'API 参考' }, items: [{ autogenerate: { directory: 'api' } }] },
    ],
    customCss: ['./src/styles/custom.css'],
    expressiveCode: { shiki: { langs: [JSON.parse(readFileSync(new URL('./src/syntax/vj.tmLanguage.json', import.meta.url), 'utf8'))] } },
  })],
});
