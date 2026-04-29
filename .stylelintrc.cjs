module.exports = {
   extends: [
      'stylelint-config-standard-scss',
      'stylelint-config-prettier-scss',
      'stylelint-prettier/recommended',
   ],
   rules: {
      'alpha-value-notation': 'percentage',
      'color-hex-length': 'long',
      'comment-empty-line-before': ['always', { ignore: ['after-comment', 'stylelint-commands'] }],
      'no-invalid-position-at-import-rule': [
         true,
         {
            ignoreAtRules: ['tailwind'],
         },
      ],
      'property-no-unknown': [
         true,
         {
            ignoreProperties: [
               'actionBlue',
               'actionGreen',
               'actionRed',
               'statusGreen',
               'statusRed',
               'statusYellow',
            ],
         },
      ],
      'scss/at-rule-no-unknown': [
         true,
         {
            ignoreAtRules: [
               'apply',
               'responsive',
               'return',
               'screen',
               'tailwind',
               'use',
               'variants',
            ],
         },
      ],
      'selector-class-pattern': [
         '^[a-z][a-z0-9-]*(_[a-z][a-z0-9-]*)?(--[a-z][a-z0-9-]*)?$',
         {
            message: 'Expected class selector to follow BEM convention: block, block_element, block--modifier, or block_element--modifier',
         },
      ],
      'selector-pseudo-class-no-unknown': [
         true,
         {
            ignorePseudoClasses: ['export'],
         },
      ],
   },
};
