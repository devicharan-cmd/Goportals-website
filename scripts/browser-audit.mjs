import { createServer } from 'node:http';
import { readFile, mkdtemp, rm, mkdir, writeFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';

const root = path.resolve('dist');
const output = path.resolve('artifacts/browser-qa');
const chrome = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const scrollAudit = process.env.AUDIT_SCROLL === '1';
const routes = scrollAudit ? ['/', '/services/listing/', '/blog/amazon-india-deal-fees-2027/'] : process.env.AUDIT_BLOG === '1' ? ['/blog/', '/blog/amazon-india-deal-fees-2027/'] : [
  '/', '/services/',
  '/onboarding/', '/services/listing/', '/services/account-management/',
  '/services/ads-scaling/', '/services/custom-on-demand/', '/services/consultation/',
  '/services/training/', '/services/amazon-account-management/',
  '/services/flipkart-account-management/', '/services/quick-commerce-management/',
  ...['myntra', 'nykaa', 'tira', 'ajio', 'jiomart', 'blinkit', 'zepto', 'instamart',
    'flipkart-minutes', 'amazon-now', 'walmart', 'etsy', 'noon', 'takealot', 'amazon-global']
    .map((name) => '/services/' + name + '-account-management/'),
];
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.xml': 'application/xml' };
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = path.resolve(root, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
    if (!file.startsWith(root + path.sep)) throw new Error('Invalid path');
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const profile = await mkdtemp(path.join(tmpdir(), 'goportals-browser-'));
let browser;
let socket;
try {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const origin = 'http://127.0.0.1:' + server.address().port;
  browser = spawn(chrome, ['--headless', '--disable-background-networking', '--no-first-run',
    '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  let browserErrors = '';
  browser.stderr.on('data', (chunk) => { browserErrors += chunk.toString(); });
  browser.on('error', (error) => { browserErrors += error.message; });
  let portFile;
  for (let i = 0; i < 100; i++) {
    try { portFile = await readFile(path.join(profile, 'DevToolsActivePort'), 'utf8'); break; }
    catch { await delay(100); }
  }
  if (!portFile) throw new Error('Chrome did not expose DevToolsActivePort: ' + browserErrors.slice(0, 2000));
  const [port, endpoint] = portFile.trim().split(/\r?\n/);
  socket = new globalThis.WebSocket('ws://127.0.0.1:' + port + endpoint);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let sequence = 0;
  const pending = new Map();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    const request = pending.get(message.id);
    if (request) {
      pending.delete(message.id);
      if (message.error) request.reject(new Error(message.error.message));
      else request.resolve(message.result);
    }
  };
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const id = ++sequence;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params, sessionId }));
  });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const call = (method, params) => send(method, params, sessionId);
  const evaluate = async (expression) => {
    const result = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    return result.result.value;
  };
  await call('Page.enable');
  await call('Page.addScriptToEvaluateOnNewDocument', { source: `
    window.auditMetrics = { lcp: 0, cls: 0, longTaskBlocking: 0 };
    for (const type of ['largest-contentful-paint', 'layout-shift', 'longtask']) {
      try {
        new PerformanceObserver(list => {
          for (const entry of list.getEntries()) {
            if (type === 'largest-contentful-paint') window.auditMetrics.lcp = entry.startTime;
            if (type === 'layout-shift' && !entry.hadRecentInput) window.auditMetrics.cls += entry.value;
            if (type === 'longtask') window.auditMetrics.longTaskBlocking += Math.max(0, entry.duration - 50);
          }
        }).observe({ type, buffered: true });
      } catch {}
    }
  ` });
  await mkdir(output, { recursive: true });
  const results = [];
  for (const width of scrollAudit ? [720, 1440] : [320, 375, 768, 1024, 1440]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height: 850, deviceScaleFactor: 1, mobile: width < 768 });
    for (const route of routes) {
      await call('Page.navigate', { url: origin + route });
      let state;
      for (let i = 0; i < 100; i++) {
        state = await evaluate('({ready:document.readyState,path:location.pathname})');
        if (state?.ready === 'complete' && state.path === route) break;
        await delay(100);
      }
      const report = await evaluate(`(() => ({
        title: document.title, h1: document.querySelectorAll('h1').length,
        canonical: document.querySelector('link[rel=canonical]')?.href,
        description: !!document.querySelector('meta[name=description]')?.content,
        viewport: innerWidth, scrollWidth: document.documentElement.scrollWidth,
        forms: document.querySelectorAll('form').length, lab: window.auditMetrics,
        overflow: [...document.querySelectorAll('body *')].filter(e => {
          const r = e.getBoundingClientRect();
          return r.width && (r.right > innerWidth + 2 || r.left < -2) && getComputedStyle(e).position !== 'fixed';
        }).slice(0, 5).map(e => e.tagName + '.' + String(e.className).slice(0, 60))
      }))()`);
      results.push({ width, route, ...report });
      if (scrollAudit) {
        if (width === 720 && route === '/') {
          await evaluate("document.querySelector('.menu-toggle').click(); document.querySelector('.nav-group-services').open = true");
          await delay(350);
          const before = await evaluate("document.querySelector('.mobile-menu-heading').getBoundingClientRect().top");
          await evaluate("document.querySelector('.main-navigation > .nav-list').scrollTop = 500");
          const menu = await evaluate("({ top: document.querySelector('.mobile-menu-heading').getBoundingClientRect().top, scroll: document.querySelector('.main-navigation > .nav-list').scrollTop, close: document.querySelector('.mobile-menu-close').getBoundingClientRect().bottom })");
          if (menu.top !== before || menu.scroll <= 0 || menu.close >= 200) throw new Error('Menu controls moved: ' + JSON.stringify(menu));
          await evaluate("document.querySelector('.mobile-menu-close').click()");
        }
        await evaluate("window.scrollTo({ top: 0, behavior: 'instant' })");
        await call('Input.dispatchMouseEvent', { type: 'mouseWheel', x: width / 2, y: 400, deltaX: 0, deltaY: 650 });
        await delay(500);
        const scroll = await evaluate("({ y: window.scrollY, documentScroller: document.scrollingElement === document.documentElement, pageOverflow: getComputedStyle(document.querySelector('#page-scroll')).overflowY })");
        if (scroll.y <= 0 || !scroll.documentScroller || scroll.pageOverflow !== 'visible') {
          throw new Error('Document scroll failed: ' + JSON.stringify({ width, route, scroll }));
        }
        console.log('Wheel scroll:', width, route, scroll.y);
      }
      if (process.env.AUDIT_BLOG === '1' && [375, 1440].includes(width)) {
        const shot = await call('Page.captureScreenshot', { format: 'png' });
        await writeFile(path.join(output, route.replaceAll('/', '-').replace(/^-|-$/g, '') + '-' + width + '.png'), Buffer.from(shot.data, 'base64'));
      }
      if (process.env.AUDIT_BLOG === '1' && route.includes('/blog/') && route !== '/blog/' && width === 1440) {
        await evaluate("(() => { const grid = document.querySelector('.reference-article-grid'); window.scrollBy({ top: grid.getBoundingClientRect().top - 120, behavior: 'instant' }); })()");
        await delay(400);
        console.log('Blog sticky sidebar:', await evaluate("({headerBottom:document.querySelector('.site-header').getBoundingClientRect().bottom, sidebarTop:document.querySelector('.reference-sidebar').getBoundingClientRect().top, formFields:[...document.querySelectorAll('[data-contact-form] [name]')].map(e=>e.name)})"));
      }
      if (route === '/services/' && [375, 1440].includes(width)) {
        await evaluate("document.querySelector('.marketplace-cards-section')?.scrollIntoView({block:'start'})");
        await delay(200);
        const shot = await call('Page.captureScreenshot', { format: 'png' });
        await writeFile(path.join(output, 'services-cards-' + width + '.png'), Buffer.from(shot.data, 'base64'));
      }
      if (route.includes('-account-management/') && [375, 1440].includes(width)) {
        const hasVisual = await evaluate("!!document.querySelector('.platform-visual')");
        if (hasVisual) {
          await evaluate("document.querySelector('.platform-visual').scrollIntoView({block: 'start'})");
          await delay(150);
          const visualShot = await call('Page.captureScreenshot', { format: 'png' });
          await writeFile(path.join(output, route.replaceAll('/', '-').replace(/^-|-$/g, '') + '-' + width + '-visual.png'), Buffer.from(visualShot.data, 'base64'));
        }
      }
      if (route === '/onboarding/' && [375, 1440].includes(width)) {
        const shot = await call('Page.captureScreenshot', { format: 'png' });
        await writeFile(path.join(output, 'onboarding-' + width + '.png'), Buffer.from(shot.data, 'base64'));
      }
      if (['/onboarding/', '/services/listing/', '/services/amazon-account-management/',
        '/services/myntra-account-management/', '/services/quick-commerce-management/'].includes(route)
        && [375, 1440].includes(width)) {
        await evaluate("document.querySelector('.service-experience, .channel-composition, .platform-guide')?.scrollIntoView({block:'start'})");
        await delay(150);
        const shot = await call('Page.captureScreenshot', { format: 'png' });
        await writeFile(path.join(output, route.replaceAll('/', '-').replace(/^-|-$/g, '') + '-' + width + '-body.png'), Buffer.from(shot.data, 'base64'));
      }
    }
  }
  await writeFile(path.join(output, 'results.json'), JSON.stringify(results, null, 2));
  console.log(JSON.stringify({ checks: results.length, issues: results.filter((r) =>
    r.h1 !== 1 || !r.canonical || !r.description || r.scrollWidth > r.viewport + 2) }, null, 2));
} finally {
  socket?.close();
  browser?.kill();
  server.close();
  await delay(500);
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}
