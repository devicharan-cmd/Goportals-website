import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://goportals.co',
  output: 'static',
  redirects: {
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
