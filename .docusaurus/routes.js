import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/docs',
    component: ComponentCreator('/docs', '60a'),
    routes: [
      {
        path: '/docs',
        component: ComponentCreator('/docs', 'e93'),
        routes: [
          {
            path: '/docs',
            component: ComponentCreator('/docs', '9b9'),
            routes: [
              {
                path: '/docs/api/insights-create',
                component: ComponentCreator('/docs/api/insights-create', '2b8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/insights-destroy',
                component: ComponentCreator('/docs/api/insights-destroy', 'd63'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/insights-list',
                component: ComponentCreator('/docs/api/insights-list', '974'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/insights-update',
                component: ComponentCreator('/docs/api/insights-update', '563'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/milestones-create',
                component: ComponentCreator('/docs/api/milestones-create', '865'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/milestones-destroy',
                component: ComponentCreator('/docs/api/milestones-destroy', '84b'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/milestones-list',
                component: ComponentCreator('/docs/api/milestones-list', '6b4'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/milestones-update',
                component: ComponentCreator('/docs/api/milestones-update', '5a4'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/organizations-create',
                component: ComponentCreator('/docs/api/organizations-create', '42c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/organizations-destroy',
                component: ComponentCreator('/docs/api/organizations-destroy', '8e5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/organizations-get',
                component: ComponentCreator('/docs/api/organizations-get', 'c23'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/organizations-list',
                component: ComponentCreator('/docs/api/organizations-list', 'de0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/organizations-search',
                component: ComponentCreator('/docs/api/organizations-search', 'f4c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/organizations-update',
                component: ComponentCreator('/docs/api/organizations-update', 'a00'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/product-schemas-list',
                component: ComponentCreator('/docs/api/product-schemas-list', '311'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/products-copy',
                component: ComponentCreator('/docs/api/products-copy', 'a0f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/products-create',
                component: ComponentCreator('/docs/api/products-create', '4f6'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/products-delete',
                component: ComponentCreator('/docs/api/products-delete', 'dd4'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/products-get',
                component: ComponentCreator('/docs/api/products-get', '224'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/products-list',
                component: ComponentCreator('/docs/api/products-list', '2e8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/products-update',
                component: ComponentCreator('/docs/api/products-update', '09c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/tracestory-api',
                component: ComponentCreator('/docs/api/tracestory-api', '604'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/intro',
                component: ComponentCreator('/docs/intro', '13e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/use-cases',
                component: ComponentCreator('/docs/use-cases', 'f6b'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', 'e5f'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
