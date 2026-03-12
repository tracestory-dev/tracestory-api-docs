import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/tracestory-api-docs/__docusaurus/debug',
    component: ComponentCreator('/tracestory-api-docs/__docusaurus/debug', '6c1'),
    exact: true
  },
  {
    path: '/tracestory-api-docs/__docusaurus/debug/config',
    component: ComponentCreator('/tracestory-api-docs/__docusaurus/debug/config', '0bf'),
    exact: true
  },
  {
    path: '/tracestory-api-docs/__docusaurus/debug/content',
    component: ComponentCreator('/tracestory-api-docs/__docusaurus/debug/content', '497'),
    exact: true
  },
  {
    path: '/tracestory-api-docs/__docusaurus/debug/globalData',
    component: ComponentCreator('/tracestory-api-docs/__docusaurus/debug/globalData', '1df'),
    exact: true
  },
  {
    path: '/tracestory-api-docs/__docusaurus/debug/metadata',
    component: ComponentCreator('/tracestory-api-docs/__docusaurus/debug/metadata', '2d2'),
    exact: true
  },
  {
    path: '/tracestory-api-docs/__docusaurus/debug/registry',
    component: ComponentCreator('/tracestory-api-docs/__docusaurus/debug/registry', '6a4'),
    exact: true
  },
  {
    path: '/tracestory-api-docs/__docusaurus/debug/routes',
    component: ComponentCreator('/tracestory-api-docs/__docusaurus/debug/routes', '638'),
    exact: true
  },
  {
    path: '/tracestory-api-docs/docs',
    component: ComponentCreator('/tracestory-api-docs/docs', '19d'),
    routes: [
      {
        path: '/tracestory-api-docs/docs',
        component: ComponentCreator('/tracestory-api-docs/docs', '669'),
        routes: [
          {
            path: '/tracestory-api-docs/docs',
            component: ComponentCreator('/tracestory-api-docs/docs', '9fa'),
            routes: [
              {
                path: '/tracestory-api-docs/docs/api/milestone-schemas-list',
                component: ComponentCreator('/tracestory-api-docs/docs/api/milestone-schemas-list', 'e30'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/milestone-schemas-show',
                component: ComponentCreator('/tracestory-api-docs/docs/api/milestone-schemas-show', 'ea5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/milestones-create',
                component: ComponentCreator('/tracestory-api-docs/docs/api/milestones-create', 'ddf'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/milestones-destroy',
                component: ComponentCreator('/tracestory-api-docs/docs/api/milestones-destroy', '5f3'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/milestones-list',
                component: ComponentCreator('/tracestory-api-docs/docs/api/milestones-list', '2ed'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/milestones-update',
                component: ComponentCreator('/tracestory-api-docs/docs/api/milestones-update', '684'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/organizations-create',
                component: ComponentCreator('/tracestory-api-docs/docs/api/organizations-create', 'f72'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/organizations-destroy',
                component: ComponentCreator('/tracestory-api-docs/docs/api/organizations-destroy', '6fa'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/organizations-get',
                component: ComponentCreator('/tracestory-api-docs/docs/api/organizations-get', '2c8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/organizations-list',
                component: ComponentCreator('/tracestory-api-docs/docs/api/organizations-list', '126'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/organizations-search',
                component: ComponentCreator('/tracestory-api-docs/docs/api/organizations-search', 'e13'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/organizations-update',
                component: ComponentCreator('/tracestory-api-docs/docs/api/organizations-update', 'dfd'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/product-schemas-list',
                component: ComponentCreator('/tracestory-api-docs/docs/api/product-schemas-list', '286'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/products-copy',
                component: ComponentCreator('/tracestory-api-docs/docs/api/products-copy', '9c6'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/products-create',
                component: ComponentCreator('/tracestory-api-docs/docs/api/products-create', 'f55'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/products-delete',
                component: ComponentCreator('/tracestory-api-docs/docs/api/products-delete', '111'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/products-get',
                component: ComponentCreator('/tracestory-api-docs/docs/api/products-get', 'ba0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/products-list',
                component: ComponentCreator('/tracestory-api-docs/docs/api/products-list', 'a54'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/products-update',
                component: ComponentCreator('/tracestory-api-docs/docs/api/products-update', 'bd3'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/api/tracestory-api',
                component: ComponentCreator('/tracestory-api-docs/docs/api/tracestory-api', 'a2e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/intro',
                component: ComponentCreator('/tracestory-api-docs/docs/intro', 'b11'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/tracestory-api-docs/docs/use-cases',
                component: ComponentCreator('/tracestory-api-docs/docs/use-cases', '178'),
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
    path: '/tracestory-api-docs/',
    component: ComponentCreator('/tracestory-api-docs/', 'ffa'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
