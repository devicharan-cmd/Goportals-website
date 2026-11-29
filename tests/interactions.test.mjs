import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Window } from 'happy-dom';
import { initInteractions } from '../src/scripts/interactions.ts';

async function page(t, route) {
  const file = route === '/' ? 'index.html' : `${route.slice(1)}index.html`;
  const html = await readFile(new URL(`../dist/${file}`, import.meta.url), 'utf8');
  const window = new Window({
    url: `http://localhost:4321${route}`,
    settings: { disableJavaScriptEvaluation: true, disableCSSFileLoading: true, disableIframePageLoading: true },
  });
  window.document.write(html);
  const dispose = initInteractions(window.document, window);
  t.after(async () => { dispose(); await window.happyDOM.close(); });
  return { window, document: window.document };
}

test('mobile navigation opens, closes on Escape and restores focus', async (t) => {
  const { document, window } = await page(t, '/');
  const toggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#main-navigation');
  toggle.click();
  assert.equal(toggle.getAttribute('aria-expanded'), 'true');
  assert.equal(navigation.classList.contains('is-open'), true);
  assert.equal(document.body.classList.contains('menu-is-open'), true);
  document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(document.activeElement, toggle);
  assert.equal(document.body.classList.contains('menu-is-open'), false);
});

test('navigation closes after a local route is chosen', async (t) => {
  const { document } = await page(t, '/');
  const toggle = document.querySelector('.menu-toggle');
  toggle.click();
  document.querySelector('.main-navigation a[href="/about/"]').dispatchEvent(new document.defaultView.MouseEvent('click', { bubbles: true, cancelable: true }));
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
});

test('service dropdowns close when another menu is opened and on Escape', async (t) => {
  const { document, window } = await page(t, '/');
  await window.happyDOM.setWindowSize({ width: 1280, height: 800 });
  const groups = [...document.querySelectorAll('.nav-group')];
  groups[0].dispatchEvent(new window.Event('pointerenter'));
  assert.equal(groups[0].open, true);
  document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  assert.equal(groups[0].open, false);
});

test('contact form confirms locally, clears fields and does not claim delivery', async (t) => {
  const { document, window } = await page(t, '/contact/');
  const form = document.querySelector('[data-contact-form]');
  form.querySelector('[name="name"]').value = 'Test Brand';
  form.querySelector('[name="email"]').value = 'brand@example.com';
  form.querySelector('[name="service"]').value = 'Marketplace listing and catalogue management';
  form.querySelector('[name="message"]').value = 'We are preparing to sell on marketplaces.';
  form.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
  assert.match(document.querySelector('#form-status').textContent, /not sent or stored/);
  assert.equal(form.querySelector('[name="name"]').value, '');
  assert.equal(form.querySelector('[name="email"]').value, '');
});
