/* ========================================================================== */
// ALL REQUIRED IMPORTS
/* ========================================================================== */
import pluginEslintComments from '@eslint-community/eslint-plugin-eslint-comments';
import pluginStylistic from '@stylistic/eslint-plugin';
import pluginPrettierVue from 'eslint-plugin-prettier-vue';
import pluginImportX from 'eslint-plugin-import-x';
import pluginPromise from 'eslint-plugin-promise';
import pluginVue from 'eslint-plugin-vue';
import configPrettier from 'eslint-config-prettier';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import vueParser from 'vue-eslint-parser';

/* ========================================================================== */
// HELPERS, INTERFACES, VARS & SET UP
/* ========================================================================== */
const isProd = process.env.NODE_ENV === 'production';

/* ========================================================================== */
// DEFINING THE `ESLINT CONFIG` FILE
/* ========================================================================== */
export default tseslint.config(
   /* ========================================================================== */
   // IGNORES (replaces .eslintignore)
   /* ========================================================================== */
   {
      ignores: [
         '**/_build/**',
         '**/_tscbuild/**',
         '**/.vscode/**',
         '**/build/**',
         '**/coverage/**',
         '**/dist/**',
         '**/logs/**',
         '**/node_modules/**',
         '**/public/**',
         '**/.nuxt/**',
         '**/.output/**',
         '@types/tailwindcss-classnames.ts',
         '**/*.code-workspace',
         '**/tests_output/**',
         '**/tests/__data__/**',
         '**/tests/__mocks__/**',
         '**/tests/e2e/examples/**',
         '**/tests/e2e/results/**',
         '**/tests/unit/__snapshots__/**',
      ],
   },

   /* ========================================================================== */
   // BASE: typescript-eslint recommended
   /* ========================================================================== */
   ...tseslint.configs.recommended,

   /* ========================================================================== */
   // VUE: flat/recommended (Vue 3)
   /* ========================================================================== */
   ...pluginVue.configs['flat/recommended'],

   /* ========================================================================== */
   // MAIN CONFIG — all JS / TS / Vue files
   /* ========================================================================== */
   {
      files: ['**/*.{js,jsx,ts,tsx,vue}'],

      languageOptions: {
         parser: vueParser,
         parserOptions: {
            ecmaFeatures: {
               jsx: true,
            },
            ecmaVersion: 'latest',
            extraFileExtensions: ['.vue'],
            parser: tseslint.parser,
            project: ['./tsconfig.json'],
            sourceType: 'module',
         },
         globals: {
            ...globals.browser,
            ...globals.node,
            ...globals.es2021,
            Atomics: 'readonly',
            pageData: 'readonly',
            SharedArrayBuffer: 'readonly',
         },
      },

      plugins: {
         '@stylistic': pluginStylistic,
         'eslint-comments': pluginEslintComments,
         'import-x': pluginImportX,
         'prettier-vue': pluginPrettierVue,
         'promise': pluginPromise,
      },

      settings: {
         'import-x/resolver': {
            typescript: {
               project: './tsconfig.json',
            },
         },
         'import-x/parsers': {
            '@typescript-eslint/parser': ['.ts', '.tsx', '.d.ts'],
         },
         'import-x/extensions': ['.js', '.mjs', '.jsx', '.ts', '.tsx', '.d.ts'],
         'import-x/external-module-folders': ['node_modules', 'node_modules/@types'],
      },

      rules: {
         /* ========================================================================== */
         // ESLINT BUILTINS
         /* ========================================================================== */
         'arrow-body-style': ['off'],
         'arrow-parens': ['warn', 'as-needed'],
         'class-methods-use-this': ['off'],
         'consistent-return': ['off'],
         'curly': ['error', 'all'],
         'eqeqeq': ['error', 'always'],
         'func-names': ['off', 'never'],
         'max-len': [
            'error',
            {
               code: 100,
               ignoreComments: true,
               ignoreRegExpLiterals: true,
               ignoreStrings: true,
               ignoreTemplateLiterals: true,
               ignoreTrailingComments: true,
               ignoreUrls: true,
            },
         ],
         'no-console': !isProd ? ['off'] : ['warn', { allow: ['error'] }],
         'no-debugger': isProd ? ['warn'] : ['off'],
         'no-param-reassign': ['error', { props: false }],
         'no-return-assign': ['off'],
         'no-undef': ['off'],
         'no-underscore-dangle': ['off'],
         'no-unused-vars': ['warn', { args: 'none', ignoreRestSiblings: true }],
         'no-use-before-define': ['off'],
         'no-useless-escape': ['off'],
         'operator-linebreak': ['off'],
         'quote-props': ['warn', 'consistent-as-needed'],
         'semi': ['error', 'always'],
         /* ========================================================================== */
         // ESLINT COMMENTS PLUGIN
         /* ========================================================================== */
         'eslint-comments/disable-enable-pair': ['off'],
         'eslint-comments/no-unlimited-disable': ['off'],
         /* ========================================================================== */
         // ESLINT PLUGIN VUE
         /* ========================================================================== */
         'vue/array-bracket-newline': ['error', { multiline: true, minItems: 3 }],
         'vue/attributes-order': ['error', { alphabetical: true }],
         'vue/eqeqeq': ['error', 'always'],
         'vue/html-indent': ['warn', 3],
         'vue/html-self-closing': ['warn', { html: { void: 'any' } }],
         'vue/max-attributes-per-line': ['warn', { multiline: 1, singleline: 50 }],
         /* ========================================================================== */
         // IMPORT-X PLUGIN
         /* ========================================================================== */
         'import-x/extensions': [
            'warn',
            'never',
            {
               vue: 'always',
            },
         ],
         'import-x/no-extraneous-dependencies': ['error', { devDependencies: true }],
         'import-x/order': ['off'],
         'import-x/prefer-default-export': ['off'],
         /* ========================================================================== */
         // PRETTIER-VUE PLUGIN
         /* ========================================================================== */
         'prettier-vue/prettier': ['warn'],
         /* ========================================================================== */
         // PROMISE PLUGIN
         /* ========================================================================== */
         'promise/always-return': ['off'],
         /* ========================================================================== */
         // TYPESCRIPT-ESLINT PLUGIN
         /* ========================================================================== */
         '@typescript-eslint/consistent-type-imports': ['error'],
         '@typescript-eslint/no-require-imports': ['off'],
         '@typescript-eslint/no-undef': ['off'],
         '@typescript-eslint/no-unused-vars': ['off'],
         '@typescript-eslint/no-use-before-define': ['warn'],
      },
   },

   /* ========================================================================== */
   // OVERRIDE — pages & layouts: allow single-word component names
   /* ========================================================================== */
   {
      files: ['pages/**/*.vue', 'layouts/**/*.vue'],
      rules: {
         'vue/multi-word-component-names': ['off'],
      },
   },

   /* ========================================================================== */
   // PRETTIER — must be last (disables formatting rules that conflict)
   /* ========================================================================== */
   configPrettier,
);
