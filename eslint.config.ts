// eslint.config.ts
import angular from 'angular-eslint';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  // -----------------------
  // TypeScript files
  // -----------------------
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tseslint.parser,
    },
    extends: [tseslint.configs.recommended, ...angular.configs.tsRecommended],
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app',
          style: 'kebab-case',
        },
      ],

      eqeqeq: 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/explicit-function-return-type': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      'no-eval': 'error',
    },
  },

  // -----------------------
  // Angular HTML templates
  // -----------------------
  {
    files: ['**/*.html'],
    extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
  },
);
