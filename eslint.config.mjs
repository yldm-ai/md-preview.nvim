// @ts-check
import js from '@eslint/js'
import prettier from 'eslint-config-prettier'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  {
    ignores: ['node_modules/**', 'app/node_modules/**', 'app/lib/**', 'app/out/**', 'app/.next/**', 'app/bin/**', 'app/_static/**', 'app/pages/markdown-it-imsize.js'],
  },
  {
    files: ['src/**/*.ts'],
    extends: [js.configs.recommended, ...tseslint.configs.recommended, prettier],
    languageOptions: { globals: globals.node },
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
  {
    files: ['app/**/*.js', 'app/**/*.jsx', 'scripts/**/*.mjs', 'eslint.config.mjs'],
    extends: [js.configs.recommended, prettier],
    linterOptions: { reportUnusedDisableDirectives: 'off' },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: {
        ...globals.node,
        ...globals.browser,
        // provided by the scripts in app/_static
        katex: 'readonly',
        mermaid: 'readonly',
        Viz: 'readonly',
        TweenLite: 'readonly',
        Power2: 'readonly',
      },
    },
    rules: {
      'no-unused-vars': 'off',
      'no-empty': 'off',
      'no-useless-assignment': 'off',
    },
  },
)
