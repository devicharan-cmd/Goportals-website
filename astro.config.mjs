import { defineConfig } from 'astro/config';
import { pruneHomeStyles } from './scripts/prune-home-styles.mjs';

export default defineConfig({
  site: 'https://goportals.co',
  output: 'static',
  integrations: [{
    name: 'homepage-style-pruning',
    hooks: {
      'astro:build:done': async ({ dir }) => pruneHomeStyles(dir),
    },
  }],
  redirects: {
    '/our-customers/': '/case-studies/',
    '/projects/': '/case-studies/',
    '/about-leaders/': '/about/',
    '/sale/': '/case-studies/',
    '/listing/': '/services/listing/',
    '/account-management/': '/services/account-management/',
    '/ads-scaling/': '/services/ads-scaling/',
    '/consultation/': '/services/consultation/',
    '/brand-audit/': '/services/consultation/',
    '/training/': '/services/training/',
    '/custom-on-demand/': '/services/custom-on-demand/',
  },
  server: { port: 4321, strictPort: true },
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
