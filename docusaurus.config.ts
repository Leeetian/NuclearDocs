import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Nuclear POS',
  tagline: 'The modern, offline-first point-of-sale system built for restaurants',
  favicon: 'img/favicon.png',

  future: {
    v4: true,
  },

  url: 'https://docs.nuclearpos.com',
  baseUrl: '/',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  markdown: {
    mermaid: true,
  },

  themes: ['@docusaurus/theme-mermaid'],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/nuclear-social-card.jpg',
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Nuclear POS',
      logo: {
        alt: 'Nuclear POS',
        src: 'img/logo.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'userGuides',
          position: 'left',
          label: 'User Guides',
        },
        {
          type: 'docSidebar',
          sidebarId: 'adminPanel',
          position: 'left',
          label: 'Admin Panel',
        },
        {
          type: 'docSidebar',
          sidebarId: 'developerDocs',
          position: 'left',
          label: 'Developer Docs',
        },
        {
          type: 'docSidebar',
          sidebarId: 'faq',
          position: 'left',
          label: 'FAQ',
        },
      ],
    },
    footer: {
      style: 'dark',
      copyright: `Copyright © ${new Date().getFullYear()} Nuclear POS.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'typescript', 'rust'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
