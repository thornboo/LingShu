import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const isProd = process.env.NODE_ENV === 'production';

const config: Config = {
  title: 'LingShu 灵枢',
  tagline: '极简主义的多 Agent 协作编排框架',
  // Use PNG as favicon to avoid introducing an image conversion step in the migration.
  favicon: 'img/logo.png',

  url: 'https://thornboo.github.io',
  // In development, serve at "/" to keep local URLs simple. Production build targets GitHub Pages.
  baseUrl: isProd ? '/LingShu/' : '/',

  organizationName: 'thornboo',
  projectName: 'LingShu',
  trailingSlash: false,

  onBrokenLinks: 'warn',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans', 'en'],
    localeConfigs: {
      'zh-Hans': { label: '简体中文', direction: 'ltr' },
      en: { label: 'English', direction: 'ltr' },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          // Keep all docs inside the website project to avoid cross-directory sync drift.
          path: 'docs',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
          editUrl: ({ locale, docPath }) => {
            const base = locale === 'en'
              ? 'https://github.com/thornboo/LingShu/tree/master/website/i18n/en/docusaurus-plugin-content-docs/current/'
              : 'https://github.com/thornboo/LingShu/tree/master/website/docs/';
            return `${base}${docPath}`;
          },
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    navbar: {
      title: 'LingShu 灵枢',
      logo: {
        alt: 'LingShu Logo',
        src: 'img/logo.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'defaultSidebar',
          position: 'left',
          label: '文档',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/thornboo/LingShu',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '文档',
          items: [
            { label: '快速开始', to: '/docs/guide/getting-started' },
            { label: '系统架构', to: '/docs/architecture/system-architecture' },
          ],
        },
        {
          title: '社区',
          items: [
            { label: 'GitHub', href: 'https://github.com/thornboo/LingShu' },
            { label: 'Issues', href: 'https://github.com/thornboo/LingShu/issues' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} LingShu. Built with Docusaurus.`,
    },
    prism: {
      theme: require('prism-react-renderer').themes.github,
      darkTheme: require('prism-react-renderer').themes.dracula,
      additionalLanguages: ['bash', 'json', 'typescript', 'yaml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
