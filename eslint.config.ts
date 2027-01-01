import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { defineConfig } from 'eslint/config';
import stylistic from '@stylistic/eslint-plugin';
import { nestedObjectNewline } from './eslintRules/nestedObjectNewline';
import { noDetachedJsdoc } from './eslintRules/noDetachedJsdoc';

const controlFlow = { blankLine: 'always', prev: '*', next: ['if', 'for', 'while', 'do', 'switch', 'try'] };

export default defineConfig([
  {
    ignores: [
      'dist/**',
      'coverage/**',
      'docs/api/**',
      'docs/.vitepress/{cache,dist,.temp}/**',
      'playground/oauth2/src/config.ts',
    ],
  },
  {
    files: ['**/*.{js,mjs,cjs,ts}'],
    languageOptions: { parser: tseslint.parser },
    plugins: {
      '@stylistic': stylistic,
      local: {
        rules: {
          'nested-object-newline': nestedObjectNewline,
          'no-detached-jsdoc': noDetachedJsdoc,
        },
      },
    },
    rules: {
      'local/nested-object-newline': 'error',
      curly: ['error', 'all'],
      'no-nested-ternary': 'error',
      '@stylistic/indent': [
        'error',
        2,
        {
          offsetTernaryExpressions: true,
          ignoredNodes: [
            'TSUnionType > TSTupleType',
            'TSConditionalType[checkType.type="TSTupleType"]',
            'TSIntersectionType > TSConditionalType',
            'TSIntersectionType > TSMappedType',
            'TSUnionType > TSIndexedAccessType > TSMappedType',
          ],
        },
      ],
      '@stylistic/brace-style': ['error', '1tbs'],
      '@stylistic/padded-blocks': ['error', { blocks: 'never', switches: 'never' }],
      '@stylistic/padding-line-between-statements': ['error', controlFlow],
    },
  },
  {
    files: ['src/**/*.{js,mjs,cjs,ts}'],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      'no-empty': ['error', { allowEmptyCatch: true }],
      '@stylistic/comma-dangle': ['error', 'always-multiline'],
      '@stylistic/lines-between-class-members': [
        'error',
        'always',
        {
          exceptAfterOverload: true,
          exceptAfterSingleLine: true,
        },
      ],
      '@stylistic/no-trailing-spaces': 'error',
      '@stylistic/list-style': ['error', { overrides: { '{}': { singleLine: { spacing: 'always' } } } }],
      '@stylistic/padding-line-between-statements': [
        'error',
        controlFlow,
        { blankLine: 'always', prev: '*', next: 'return' },
        { blankLine: 'always', prev: 'import', next: '*' },
        { blankLine: 'any', prev: 'import', next: 'import' },
      ],
      '@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
      '@stylistic/semi': ['error', 'always'],
      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          prefer: 'type-imports',
          fixStyle: 'separate-type-imports',
        },
      ],
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/no-redundant-type-constituents': 'off',
      '@typescript-eslint/no-unnecessary-condition': 'error',
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/prefer-optional-chain': 'error',
      'local/no-detached-jsdoc': 'error',
    },
  },
]);
