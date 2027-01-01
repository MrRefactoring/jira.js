import { copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig } from 'vitepress';
import typedocSidebar from '../api/typedoc-sidebar.json' with { type: 'json' };

const SITE_URL = 'https://mrrefactoring.github.io';
const BASE = '/jira.js/';
const SITE_TITLE = 'jira.js';
const SITE_TAGLINE = 'Jira REST API client for Node.js, TypeScript & browsers';
const SITE_DESCRIPTION_EN =
  'Modern Jira REST API client for JavaScript and TypeScript — Jira Cloud, Data Center, Agile, Service Desk, Assets, Teams, and the organization APIs. ESM, runs in Node.js and browsers, fully typed, tree-shakable.';
const SITE_DESCRIPTION_RU =
  'Современный клиент Jira REST API для JavaScript и TypeScript — Jira Cloud, Data Center, Agile, Service Desk, Assets, Teams и API организации. ESM, работает в Node.js и браузерах, строгая типизация, tree-shaking.';
const OG_IMAGE = `${SITE_URL}${BASE.slice(0, -1)}/og-image.png`;

const signatureGuide = { text: 'API signature types', link: '/guide/api-types' };

const guideSidebar = (prefix = '') => [
  {
    text: prefix ? 'Руководство' : 'Guide',
    items: [
      { text: prefix ? 'Быстрый старт' : 'Getting Started', link: `${prefix}/guide/getting-started` },
      { text: prefix ? 'Установка' : 'Installation', link: `${prefix}/guide/installation` },
      { text: prefix ? 'Аутентификация' : 'Authentication', link: `${prefix}/guide/authentication` },
      { text: 'OAuth 2.0 (3LO)', link: `${prefix}/guide/oauth2-authentication` },
      { text: 'Jira Data Center', link: `${prefix}/guide/data-center` },
      { text: 'Jira Service Management Data Center', link: `${prefix}/guide/service-management-data-center` },
      { text: 'Assets', link: `${prefix}/guide/assets` },
      { text: 'Teams', link: `${prefix}/guide/teams` },
      { text: prefix ? 'Контекст тенанта' : 'Tenant Context', link: `${prefix}/guide/tenant-context` },
      {
        text: prefix ? 'Администрирование организации' : 'Organization Administration',
        link: `${prefix}/guide/administration`,
      },
      { text: prefix ? 'Вебхуки' : 'Webhooks', link: `${prefix}/guide/webhooks` },
      { text: prefix ? 'Обработка ошибок' : 'Error Handling', link: `${prefix}/guide/error-handling` },
      { text: 'JQL', link: '/guide/jql' },
      signatureGuide,
      { text: prefix ? 'Работа с задачами' : 'Issue operations', link: `${prefix}/guide/issue-operations` },
      { text: prefix ? 'Пагинация' : 'Pagination', link: `${prefix}/guide/pagination` },
      { text: prefix ? 'Валидация ответов' : 'Response Validation', link: `${prefix}/guide/response-validation` },
      { text: 'Tree-Shaking', link: `${prefix}/guide/tree-shaking` },
    ],
  },
];

const apiSidebar = [{ text: 'API Reference', items: [signatureGuide, ...typedocSidebar] }];

export default defineConfig({
  buildEnd: site => copyFile(resolve(site.root, '../llms.txt'), resolve(site.outDir, 'llms.txt')),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION_EN,
  base: BASE,
  cleanUrls: true,
  metaChunk: true,
  vite: {
    build: {
      rollupOptions: { maxParallelFileOps: 64 },
    },
  },
  markdown: {
    config(md) {
      const fence = md.renderer.rules.fence!;
      const signature = (code: string) => `<pre tabindex="0" v-pre><code>${md.utils.escapeHtml(code)}</code></pre>`;
      md.renderer.rules.fence = (tokens, index, options, env, renderer) => {
        const generated = env.relativePath?.startsWith('api/') && tokens[index].info.trim() === 'ts';

        return fence(tokens, index, generated ? { ...options, highlight: signature } : options, env, renderer);
      };
    },
  },
  lastUpdated: false,
  ignoreDeadLinks: true,

  sitemap: {
    hostname: SITE_URL + BASE,
  },

  head: [
    [
      'script',
      {},
      `(function(){try{var K='jira-js:locale',B='${BASE}',p=location.pathname,isRu=p.indexOf(B+'ru/')===0||p===B+'ru'||p===B+'ru/';var s=localStorage.getItem(K);if(s)return;if(isRu){localStorage.setItem(K,'ru');return;}var L=(navigator.language||'').toLowerCase();if(L.indexOf('ru')===0&&p.indexOf(B)===0){localStorage.setItem(K,'ru');location.replace(p.replace(B,B+'ru/')+location.search+location.hash);}else{localStorage.setItem(K,'en');}}catch(e){}})();`,
    ],
    ['link', { rel: 'icon', href: `${BASE}favicon.svg`, type: 'image/svg+xml' }],
    ['meta', { name: 'theme-color', content: '#0052CC' }],
    ['meta', { name: 'author', content: 'Vladislav Tupikin' }],

    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: SITE_TITLE }],
    ['meta', { property: 'og:title', content: `${SITE_TITLE} — ${SITE_TAGLINE}` }],
    ['meta', { property: 'og:description', content: SITE_DESCRIPTION_EN }],
    ['meta', { property: 'og:url', content: SITE_URL + BASE }],
    ['meta', { property: 'og:image', content: OG_IMAGE }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:type', content: 'image/png' }],
    ['meta', { property: 'og:image:alt', content: `${SITE_TITLE} — ${SITE_TAGLINE}` }],

    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: `${SITE_TITLE} — ${SITE_TAGLINE}` }],
    ['meta', { name: 'twitter:description', content: SITE_DESCRIPTION_EN }],
    ['meta', { name: 'twitter:image', content: OG_IMAGE }],

    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareSourceCode',
        name: SITE_TITLE,
        description: SITE_DESCRIPTION_EN,
        codeRepository: 'https://github.com/MrRefactoring/jira.js',
        programmingLanguage: 'TypeScript',
        runtimePlatform: 'Node.js',
        license: 'https://opensource.org/licenses/MIT',
        author: {
          '@type': 'Person',
          name: 'Vladislav Tupikin',
        },
        keywords:
          'jira, jira api, jira cloud, jira rest api, jira agile, jira service desk, jira data center, jira server, atlassian, typescript, javascript, nodejs, api client',
        url: SITE_URL + BASE,
      }),
    ],
  ],

  transformHead: ({ pageData }) => {
    const head: [string, Record<string, string>][] = [];

    const relativePath = pageData.relativePath
      .replace(/\.md$/, '')
      .replace(/(^|\/)index$/, '$1')
      .replace(/\/$/, '');

    const isRu = relativePath === 'ru' || relativePath.startsWith('ru/');
    const enRelative = isRu ? relativePath.replace(/^ru\/?/, '') : relativePath;
    const ruRelative = isRu ? relativePath : ['ru', relativePath].filter(Boolean).join('/');

    const url = (p: string) => `${SITE_URL}${BASE}${p ? p + '/' : ''}`.replace(/\/+$/, '/');

    head.push(['link', { rel: 'canonical', href: url(relativePath) }]);

    const englishOnly = enRelative === 'api' || enRelative.startsWith('api/') || enRelative === 'guide/api-types';
    head.push(['link', { rel: 'alternate', hreflang: 'en', href: url(enRelative) }]);

    if (!englishOnly) {
      head.push(['link', { rel: 'alternate', hreflang: 'ru', href: url(ruRelative) }]);
    }
    head.push(['link', { rel: 'alternate', hreflang: 'x-default', href: url(enRelative) }]);

    return head;
  },

  themeConfig: {
    logo: '/logo.svg',
    search: {
      provider: 'local',
      options: {
        _render(source, env, md) {
          if (env.relativePath.startsWith('api/modules/')) {
            source = source.replace(/^### .+\n\nRe-exports (.+)$/gm, '- $1');
          } else if (env.relativePath.startsWith('api/functions/')) {
            source = source.replace(/^#{2,3} (Parameters|Returns|Type Parameters)$/gm, '**$1**');
          }

          const html = md.render(source, env);

          return env.frontmatter?.search === false ? '' : html;
        },
      },
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/MrRefactoring/jira.js' },
      { icon: 'npm', link: 'https://www.npmjs.com/package/jira.js' },
    ],
  },

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      description: SITE_DESCRIPTION_EN,
      themeConfig: {
        nav: [
          { text: 'Guide', link: '/guide/getting-started' },
          { text: 'API', link: '/api/' },
        ],
        sidebar: {
          '/guide/': guideSidebar(),
          '/api/': apiSidebar,
        },
        editLink: {
          pattern: 'https://github.com/MrRefactoring/jira.js/edit/master/docs/:path',
          text: 'Edit this page on GitHub',
        },
        outline: {
          label: 'On this page',
          level: [2, 3],
        },
        docFooter: {
          prev: 'Previous',
          next: 'Next',
        },
      },
    },
    ru: {
      label: 'Русский',
      lang: 'ru-RU',
      link: '/ru/',
      description: SITE_DESCRIPTION_RU,
      themeConfig: {
        nav: [
          { text: 'Руководство', link: '/ru/guide/getting-started' },
          { text: 'API', link: '/api/' },
        ],
        sidebar: {
          '/ru/guide/': guideSidebar('/ru'),
          '/api/': apiSidebar,
        },
        editLink: {
          pattern: 'https://github.com/MrRefactoring/jira.js/edit/master/docs/:path',
          text: 'Редактировать на GitHub',
        },
        outline: {
          label: 'На этой странице',
          level: [2, 3],
        },
        docFooter: {
          prev: 'Назад',
          next: 'Далее',
        },
      },
    },
  },
});
