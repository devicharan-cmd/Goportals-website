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
  const hoverRegion = groups[0].closest('.nav-services-item') ?? groups[0];
  hoverRegion.dispatchEvent(new window.Event('pointerenter'));
  assert.equal(groups[0].open, true);
  document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  assert.equal(groups[0].open, false);
});

test('contact form exposes required fields without submitting during checks', async (t) => {
  const { document, window } = await page(t, '/contact/');
  const form = document.querySelector('[data-contact-form]');
  assert.ok(form.querySelector('[name="name"]'));
  assert.ok(form.querySelector('[name="brandName"]'));
  assert.ok(form.querySelector('[name="email"]'));
  assert.equal(form.querySelector('[name="phone"]').required, true);
  assert.equal(form.querySelector('#form-status').getAttribute('aria-live'), 'polite');
  assert.equal(form.target, document.querySelector('.contact-form-response').name);
  assert.equal(document.querySelector('#form-status').textContent, '');
  assert.equal(window.location.pathname, '/contact/');
});

test('contact form accepts international phone text and clears only after a matching success response', async (t) => {
  const { document, window } = await page(t, '/contact/');
  const form = document.querySelector('[data-contact-form]');
  const phone = form.querySelector('[name="phone"]');
  const name = form.querySelector('[name="name"]');
  const requestId = form.querySelector('[data-request-id]');
  const confirmation = document.querySelector('[data-contact-success-dialog]');

  assert.equal(phone.checkValidity(), false);
  phone.value = '+1 ext ABC 004';
  name.value = 'Form response test';
  assert.equal(phone.checkValidity(), true);
  form.querySelector('[data-started-at]').value = String(Date.now() - 2000);
  form.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
  assert.equal(confirmation.open, false);
  assert.equal(form.querySelector('[data-form-submit]').disabled, true);

  window.dispatchEvent(new window.MessageEvent('message', {
    origin: 'https://n-test.script.googleusercontent.com',
    data: { type: 'goportals-contact-result', requestId: 'unrelated', ok: true },
  }));
  assert.equal(phone.value, '+1 ext ABC 004');

  window.dispatchEvent(new window.MessageEvent('message', {
    origin: 'https://n-test.script.googleusercontent.com',
    data: { type: 'goportals-contact-result', requestId: requestId.value, ok: true },
  }));
  assert.equal(phone.value, '');
  assert.equal(name.value, '');
  assert.equal(confirmation.open, true);
  confirmation.querySelector('[data-contact-success-close]').click();
  assert.equal(confirmation.open, false);
});

test('blog enquiry uses the contact endpoint and shows confirmation only after a matching save response', async (t) => {
  const { document, window } = await page(t, '/blog/amazon-india-deal-fees-2027/');
  const form = document.querySelector('[data-contact-form]');
  const phone = form.querySelector('[name="phone"]');
  const email = form.querySelector('[name="email"]');
  const confirmation = document.querySelector('[data-contact-success-dialog]');
  assert.match(form.getAttribute('action'), /^https:\/\/script\.google\.com\/macros\/s\//);
  assert.equal(form.target, document.querySelector('.contact-form-response').name);
  assert.equal(phone.required, true);
  phone.value = '+44 123 456 789';
  email.value = 'test@example.com';
  form.querySelector('[data-started-at]').value = String(Date.now() - 2000);
  form.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
  assert.equal(confirmation.open, false);
  window.dispatchEvent(new window.MessageEvent('message', {
    origin: 'https://n-test.script.googleusercontent.com',
    data: { type: 'goportals-contact-result', requestId: form.querySelector('[data-request-id]').value, ok: true },
  }));
  assert.equal(phone.value, '');
  assert.equal(email.value, '');
  assert.equal(confirmation.open, true);
});
