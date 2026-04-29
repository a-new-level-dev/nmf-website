/* ========================================================================== */
// ALL REQUIRED IMPORTS
/* ========================================================================== */
// Vue
// Packages
import { builtinModules } from 'module';
import path from 'path';
// Context / Stores / Routers
// Components / Classes / Controllers / Services
// Assets
// Constants / Models / Interfaces / Types
// Utils / Methods / Mocks / Decorators
// Styles

/* ========================================================================== */
// HELPERS, INTERFACES, VARS & SET UP
/* ========================================================================== */
const PACKAGE_ROOT: string = __dirname;

/* ========================================================================== */
// DEFINING THE `NUXT CONFIG` OBJECT
/* ========================================================================== */
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
   compatibilityDate: '2025-07-01',
   css: ['assets/styles/css/app.css', 'animate.css'],

   devServer: {
      // this port is the "starting"/default port for my projects
      // update this to be the correct port when it becomes a "real" project
      port: 3000,
   },

   devtools: {
      enabled: true,
   },

   modules: ['@nuxt/icon', '@nuxtjs/tailwindcss', '@nuxt/test-utils/module'],

   postcss: {
      plugins: {
         'postcss-import': {},
         'tailwindcss/nesting': {},
         'tailwindcss': {},
         'autoprefixer': {},
      },
   },

   tailwindcss: {
      config: 'tailwind.config.js',
      // viewer: true, // default `true` in dev mode, keeping for ref
   },

   vite: {
      base: './',
      build: {
         assetsDir: './assets',
         emptyOutDir: true,
         minify: process.env.MODE !== 'development',
         outDir: 'dist',
         rollupOptions: {
            external: [...builtinModules],
         },
         sourcemap: true,
      },
      mode: process.env.MODE,
      plugins: [],
      resolve: {
         alias: {
            '~': path.resolve(PACKAGE_ROOT, './'),
            '~assets': path.resolve(PACKAGE_ROOT, './assets'),
            '~lib': path.resolve(PACKAGE_ROOT, './lib'),
            '~styles': path.resolve(PACKAGE_ROOT, './styles'),
            '~tests': path.resolve(PACKAGE_ROOT, './tests'),
            '~types': path.resolve(PACKAGE_ROOT, './@types'),
            '~utils': path.resolve(PACKAGE_ROOT, './utils'),
         },
      },
      root: PACKAGE_ROOT,
      server: {
         fs: {
            strict: true,
         },
      },
   },
});
