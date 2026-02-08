/** @type {import('stylelint').Config} */

export default {
  extends: ['stylelint-order'],
  rules: {
    'declaration-empty-line-before': [
      'always',
      {
        except: ['first-nested'],
        ignore: [
          'after-declaration',
          'after-comment',
          'inside-single-line-block',
        ],
      },
    ],
    'at-rule-empty-line-before': [
      'always',
      {
        ignore: [
          'first-nested',
          'blockless-after-same-name-blockless',
          'after-comment',
        ],
      },
    ],
    'order/order': [
      [
        { type: 'at-rule', name: 'import' },
        { type: 'at-rule', name: 'forward' },
        { type: 'at-rule', name: 'use' },
        'dollar-variables',
        'at-variables',
        'custom-properties',
        { type: 'at-rule', name: 'custom-media' },
        { type: 'at-rule', name: 'function' },
        { type: 'at-rule', name: 'mixin' },
        { type: 'at-rule', name: 'extend' },
        'declarations',
        {
          type: 'rule',
          selector: /^&::[\w-]+/,
          hasBlock: true,
        },
        'rules',
        { type: 'at-rule', name: 'media', hasBlock: true },
      ],
    ],
    'order/properties-order': [
      {
        unspecified: 'bottomAlphabetical',
        emptyLineBeforeUnspecified: 'always',
      },
    ],
  },
};
