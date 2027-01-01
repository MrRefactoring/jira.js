import { readFileSync } from 'node:fs';

const { exports: subpaths } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

/**
 * Entry points come from the package's own `exports` rather than from a list kept here.
 *
 * That makes the reference document exactly what a caller can import — no internal module reaches it by sitting in a
 * documented directory, and no surface is forgotten the day it is added. `./browser` is the prebuilt bundle and
 * `./package.json` is not code.
 */
const entryPoints = Object.entries(subpaths)
  .filter(([subpath]) => subpath !== './browser' && subpath !== './package.json')
  .map(([, target]) => target.types.replace('./dist/', 'src/').replace(/\.d\.ts$/, '.ts'));

export default {
  $schema: 'https://typedoc.org/schema.json',
  entryPoints,
  entryPointStrategy: 'resolve',
  exclude: ['**/*.test.ts'],
  plugin: ['typedoc-plugin-markdown', 'typedoc-vitepress-theme'],
  out: 'docs/api',
  router: 'kind',
  docsRoot: 'docs',
  cleanOutputDir: true,
  hidePageHeader: true,
  hideBreadcrumbs: true,
  sanitizeComments: true,
  useCodeBlocks: true,
  parametersFormat: 'table',
  sidebar: {
    autoConfiguration: true,
    format: 'vitepress',
  },
  readme: 'none',
  githubPages: false,
  name: 'jira.js',
  externalSymbolLinkMappings: {
    'jira.js': {
      Endpoints: '/guide/api-types#clients',
      Resources: '/guide/api-types#clients',
      Resource: '/guide/api-types#clients',
      PageRequest: '/guide/api-types#pages',
      CollectionMethods: '/guide/api-types#pages',
      Item: '/guide/api-types#pages',
      IssueSelection: '/guide/api-types#issue-selection',
      SelectParameters: '/guide/api-types#issue-selection',
      SelectedIssue: '/guide/api-types#issue-selection',
      SelectedPage: '/guide/api-types#issue-selection',
      IssueMethod: '/guide/api-types#issue-selection',
      IssuePageMethod: '/guide/api-types#issue-selection',
      FieldConfig: '/guide/api-types#custom-fields',
      WithFields: '/guide/api-types#custom-fields',
      WithIssues: '/guide/api-types#custom-fields',
      ClientField: '/guide/api-types#custom-fields',
      Options: '/guide/api-types#refresh-options',
    },
  },
  validation: { notExported: true },
};
