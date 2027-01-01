import { readFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { Window } from 'happy-dom';
import { platformGuides } from '../src/data/platformGuides.ts';
import { blogPosts } from '../src/data/blogPosts.ts';

const output = new URL('../dist/', import.meta.url);
const routes = [
  '/', '/about/', '/blog/', ...blogPosts.map((post) => `/blog/${post.slug}/`), '/services/', '/onboarding/', '/services/listing/', '/services/account-management/',
  '/services/ads-scaling/', '/services/custom-on-demand/', '/services/consultation/', '/services/training/', '/case-studies/', '/insights/', '/contact/',
  '/services/amazon-account-management/', '/services/flipkart-account-management/', '/services/quick-commerce-management/',
  '/insights/amazon-seller-growth-guide/', '/insights/india-quick-commerce-report/', '/insights/d2c-marketplace-launch-checklist/',
  ...platformGuides.map((guide) => `/services/${guide.slug}/`),
];
const redirectRoutes = [
  '/sale/', '/services/brand-audit/', '/listing/', '/account-management/', '/ads-scaling/',
  '/consultation/', '/brand-audit/', '/training/', '/custom-on-demand/',
];
const localRoutes = [...routes, ...redirectRoutes];
const sitemapRoutes = routes;
const localFiles = new Set();
const titles = new Set();
const descriptions = new Set();
const inboundRoutes = new Set();
for (const route of routes) {
  const relativeFile = route === '/' ? 'index.html' : `${route.slice(1)}index.html`;
  const html = await readFile(new URL(relativeFile, output), 'utf8');
  const window = new Window({ url: `https://goportals.co${route}`, settings: { disableJavaScriptEvaluation: true, disableCSSFileLoading: true, disableIframePageLoading: true } });
  try {
    window.document.write(html);
    const doc = window.document;
    assert.equal(doc.querySelectorAll('h1').length, 1, `${route} must have one primary heading`);
    assert.equal(doc.querySelectorAll('main').length, 1, `${route} must have one main landmark`);
    assert.ok(doc.title.includes('GoPortals'), `${route} needs a branded title`);
    const description = doc.querySelector('meta[name="description"]')?.content;
    assert.ok(description?.length > 50, `${route} needs a useful description`);
    assert.ok(!descriptions.has(description), `Duplicate page description: ${route}`);
    descriptions.add(description);
    assert.match(doc.querySelector('meta[name="robots"]')?.content ?? '', /\bindex\b/, `${route} must allow indexing`);
    assert.equal(doc.querySelector('meta[property="og:url"]')?.content, `https://goportals.co${route}`, `${route} needs a matching social URL`);
    assert.equal(doc.querySelector('link[rel="canonical"]')?.href, `https://goportals.co${route}`, `${route} canonical must match the route`);
    assert.ok(!titles.has(doc.title), `Duplicate page title: ${doc.title}`);
    titles.add(doc.title);

    const ids = [...doc.querySelectorAll('[id]')].map((element) => element.id);
    assert.equal(new Set(ids).size, ids.length, `${route} must have unique IDs`);
    for (const anchor of doc.querySelectorAll('a[href]')) {
      const href = anchor.getAttribute('href');
      if (href?.startsWith('#')) assert.ok(doc.getElementById(href.slice(1)), `${route} has a broken fragment: ${href}`);
      if (href?.startsWith('/')) {
        const destination = href.split('#')[0];
        assert.ok(localRoutes.includes(destination), `${route} links to an unlisted local route: ${href}`);
        if (destination !== route) inboundRoutes.add(destination);
      }
      assert.doesNotMatch(href ?? '', /^https?:\/\/(www\.)?goportals\.co\/(?!$)/, `Internal link should be local: ${href}`);
    }
    for (const control of doc.querySelectorAll('[aria-controls]')) assert.ok(doc.getElementById(control.getAttribute('aria-controls')), `${route} has a broken aria-controls link`);
    for (const image of doc.querySelectorAll('img')) assert.ok(image.hasAttribute('alt'), `${route} image is missing alt text`);

    for (const element of doc.querySelectorAll('[src], link[href]')) {
      const url = element.getAttribute('src') ?? element.getAttribute('href');
      if (url?.startsWith('/')) localFiles.add(url);
      else if (element.tagName === 'IMG' || element.tagName === 'SCRIPT') assert.fail(`${route} has an unexpected remote resource: ${url}`);
    }
    const structured = JSON.parse(doc.querySelector('script[type="application/ld+json"]')?.textContent ?? '{}');
    assert.ok(structured['@graph']?.some((node) => node.name === 'GoPortals'), `${route} needs Organization structured data`);
  } finally {
    await window.happyDOM.close();
  }
}

for (const route of routes) assert.ok(inboundRoutes.has(route), `Canonical route has no incoming internal links: ${route}`);

for (const file of [...localFiles]) {
  if (!file.endsWith('.css')) continue;
  const css = await readFile(new URL(file.slice(1), output), 'utf8');
  for (const match of css.matchAll(/url\(["']?(\/[^"')]+)["']?\)/g)) localFiles.add(match[1]);
}
for (const file of localFiles) assert.ok((await stat(new URL(file.slice(1), output))).size > 0, `Missing or empty built resource: ${file}`);

const manifest = JSON.parse(await readFile(new URL('../docs/research/goportals/assets.json', import.meta.url), 'utf8'));
assert.equal(manifest.failures.length, 0, 'Source assets have unresolved failures');
for (const asset of manifest.assets) {
  const bytes = await readFile(new URL(asset.local.slice(1), output));
  assert.equal(createHash('sha256').update(bytes).digest('hex'), asset.sha256, `Asset changed: ${asset.local}`);
}
for (const file of ['llms.txt', 'robots.txt', 'sitemap.xml']) assert.ok((await stat(new URL(file, output))).size > 0, `Missing SEO file: ${file}`);
assert.match(await readFile(new URL('llms.txt', output), 'utf8'), /^# GoPortals\n\n> /, 'llms.txt must start with a summary');
const sitemap = await readFile(new URL('sitemap.xml', output), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.equal(new Set(sitemapUrls).size, sitemapUrls.length, 'Sitemap contains duplicate URLs');
assert.equal(sitemapUrls.length, sitemapRoutes.length, 'Sitemap must contain only canonical content routes');
for (const route of sitemapRoutes) assert.ok(sitemap.includes(`https://goportals.co${route}</loc>`), `Sitemap is missing ${route}`);
const vercelConfig = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
const redirectSources = new Set();
for (const redirect of vercelConfig.redirects) {
  assert.ok(!redirectSources.has(redirect.source), `Duplicate Vercel redirect: ${redirect.source}`);
  redirectSources.add(redirect.source);
  assert.equal(redirect.permanent, true, `Expected permanent redirect: ${redirect.source}`);
  assert.notEqual(redirect.source, redirect.destination, 'Redirect must not loop');
  assert.ok(sitemapRoutes.includes(redirect.destination), `Redirect target must be a canonical content route: ${redirect.destination}`);
  assert.ok((await stat(new URL(`${redirect.destination.slice(1)}index.html`, output))).size > 0);
}
for (const path of ['/hello-world/', '/projects/', '/about-leaders/', '/our-customers/']) {
  assert.ok(!sitemap.includes(`https://goportals.co${path}</loc>`), `Legacy URL must not be in sitemap: ${path}`);
}
assert.ok(!vercelConfig.redirects.some((redirect) => ['/projects', '/projects/'].includes(redirect.source)), 'The retired projects URL must not redirect');
assert.ok(!vercelConfig.redirects.some((redirect) => ['/our-customers', '/our-customers/'].includes(redirect.source)), 'The retired customers URL must not redirect');
assert.ok(!vercelConfig.redirects.some((redirect) => ['/about-leaders', '/about-leaders/'].includes(redirect.source)), 'The retired about leaders URL must not redirect');
const notFound = await readFile(new URL('404.html', output), 'utf8');
assert.match(notFound, /name="robots" content="noindex, follow"/, 'The 404 page must not be indexed');
console.log(`Verified ${routes.length} content routes, ${redirectRoutes.length} redirects, ${localFiles.size} local resources, ${manifest.assets.length} source assets, metadata, links and structured data.`);
