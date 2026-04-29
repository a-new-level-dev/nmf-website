module.exports = {
   arrowParens: 'avoid',
   bracketSameLine: false,
   bracketSpacing: true,
   embeddedLanguageFormatting: 'auto', // formats quoted code embedded in the file (e.g. markdown code blocks)
   endOfLine: 'lf',
   htmlWhitespaceSensitivity: 'css',
   insertPragma: false,
   jsxSingleQuote: false,
   printWidth: 100,
   proseWrap: 'never', // this prevents `.md` files from being word wrapped
   quoteProps: 'consistent',
   requirePragma: false,
   semi: true,
   singleQuote: true,
   tabWidth: 3,
   trailingComma: 'all',
   useTabs: false,
   vueIndentScriptAndStyle: true,
   /* ========================================================================== */
   // Are the below "overrides" needed? -- https://prettier.io/docs/en/configuration.html#configuration-overrides
   /* ========================================================================== */
   // overrides: [
   //    {
   //       files: '.prettierrc.js',
   //       options: {
   //          parser: 'js',
   //       },
   //    },
   //    {
   //       files: ['*.ts', '*.tsx'], // should `.tsx` use TypeScript or some variation of React-TypeScript?
   //       options: {
   //          parser: 'typescript',
   //       },
   //    },
   // ],
};
