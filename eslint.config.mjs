import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist/**', '.astro/**', '.next/**', 'node_modules/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  {
    files: ['**/*.mjs'],
    languageOptions: {
      globals: {
        process: 'readonly', Buffer: 'readonly', URL: 'readonly',
        fetch: 'readonly', console: 'readonly', setTimeout: 'readonly',
        AbortSignal: 'readonly',
      },
    },
  },
);
