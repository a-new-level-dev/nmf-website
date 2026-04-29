/* ========================================================================== */
// ALL REQUIRED IMPORTS
/* ========================================================================== */
// Nuxt / Vitest
import { defineVitestConfig } from '@nuxt/test-utils/config';
// Packages
import path from 'path';
// Context / Stores / Routers
// Components / Classes / Controllers / Services
// Assets / Constants
// Interfaces / Models / Types
// Utils / Decorators / Methods / Mocks
// Styles

/* ========================================================================== */
// HELPERS, INTERFACES, VARS & SET UP
/* ========================================================================== */
const PACKAGE_ROOT: string = __dirname;

/* ========================================================================== */
// DEFINING THE `VITEST CONFIG` FILE
/* ========================================================================== */
export default defineVitestConfig({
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
   // https://vitest.dev/config/
   test: {
      environment: 'nuxt', // happy-dom
      globals: true,
      include: [`${PACKAGE_ROOT}/tests/unit/**/*.spec.ts`],
      setupFiles: ['vitest.setup.js'],
      testTimeout: 20_000,
   },
});
