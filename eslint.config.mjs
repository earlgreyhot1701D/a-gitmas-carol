import js from '@eslint/js';
import globals from 'globals';

const sharedRules = {
  'no-var': 'error',
  'prefer-const': 'error',
  eqeqeq: 'error',
  curly: ['error', 'multi-line']
};

export default [
  {
    ignores: ['node_modules/**']
  },
  js.configs.recommended,
  {
    files: ['**/*.{js,cjs,mjs}'],
    rules: sharedRules
  },
  {
    files: ['src/**/*.js', 'api/**/*.js', 'test/**/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: globals.node
    }
  },
  {
    files: ['scripts/*.mjs'],
    languageOptions: {
      sourceType: 'module',
      globals: globals.node
    }
  },
  {
    files: ['public/*.js'],
    languageOptions: {
      sourceType: 'script',
      globals: globals.browser
    }
  }
];
