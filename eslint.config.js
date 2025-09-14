const eslintConfig = require('eslint-config-prettier')
const eslintPlugin = require('eslint-plugin-prettier/recommended')
const parser = require('@typescript-eslint/parser')

module.exports = [
  eslintPlugin,
  eslintConfig,
  {
    settings: {
      'import/parsers': {
        '@typescript-eslint/parser': ['.ts', '.tsx'],
      },
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
        },
      },
    },

    languageOptions: {
      parser,
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        node: true,
        es6: true,
      },
    },
    rules: {
      'max-len': ['error', { code: 120 }],
      '@typescript-eslint/no-unused-vars': ['off'],
      semi: 'off',
    },
    files: ['**/*.ts', '**/*.js'],
    ignores: ['build', 'node_modules', 'migrations/scripts/*'],
  },
]
