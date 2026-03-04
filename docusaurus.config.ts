import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Tracestory API',
  tagline: 'API Documentation',
  favicon: 'img/favicon.svg',

  url: 'https://tracestory-dev.github.io',
  baseUrl: '/tracestory-api-docs/',
  organizationName: 'tracestory-dev',
  projectName: 'tracestory-api-docs',
  trailingSlash: false,

  onBrokenLinks: 'warn',
  markdown: {
    format: 'mdx',
    mermaid: true,
    preprocessor: ({ filePath, fileContent }) => {
      return fileContent;
    },
    mdx1Compat: {
      comments: true,
      admonitions: true,
      headingIds: true,
    },
  },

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
          docItemComponent: "@theme/ApiItem",
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],
  themes: [
    [
      'docusaurus-theme-openapi-docs',
      {
        // Theme options
      },
    ],
  ],
  plugins: [
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: 'tracestoryApi',
        docsPluginId: 'classic',
        config: {
          tracestoryApi: {
            specPath: 'src/bundle.yaml',
            outputDir: 'docs/api',
            label: 'API Reference',
          },
        },
      },
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'Tracestory API',
      logo: {
        alt: 'Tracestory Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          href: 'https://github.com/tracestory/tracestory-api-docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      copyright: `Copyright ${new Date().getFullYear()} Tracestory. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
