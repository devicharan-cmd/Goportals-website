import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://goportals.co',
  output: 'static',
  server: { port: 4321, strictPort: true },
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
