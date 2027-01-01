import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

import {
  parseQuantity,
  plainClick
} from '../assets/relax-cart.js';

const read = path =>
  fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const drawer = read('sections/cart-drawer.liquid');
const script = read('assets/relax-cart.js');
const item = read('snippets/cart-item.liquid');
const css = read('assets/relax-cart.css');

test('quantity parser accepts positive integers', () => {
  assert.equal(parseQuantity('5'), 5);
});

test('quantity parser accepts zero for removal', () => {
  assert.equal(parseQuantity('0'), 0);
});

test('quantity parser rejects negative values', () => {
  assert.equal(parseQuantity('-1'), null);
});

test('quantity parser rejects fractional values', () => {
  assert.equal(parseQuantity('1.5'), null);
});

test('quantity parser rejects invalid values', () => {
  assert.equal(parseQuantity('invalid'), null);
  assert.equal(parseQuantity(''), null);
  assert.equal(parseQuantity('Infinity'), null);
});

test('plain click accepts ordinary primary pointer activation', () => {
  assert.equal(plainClick({ button: 0 }), true);
});

test('plain click preserves modified clicks', () => {
  assert.equal(plainClick({ button: 0, ctrlKey: true }), false);
  assert.equal(plainClick({ button: 0, metaKey: true }), false);
  assert.equal(plainClick({ button: 1 }), false);
});

test('cart drawer uses a native dialog', () => {
  assert.match(drawer, /<dialog/);
  assert.match(drawer, /aria-labelledby="CartDrawerTitle"/);
});

test('cart drawer has an accessible status region', () => {
  assert.match(drawer, /role="status"/);
  assert.match(drawer, /aria-live="polite"/);
});

test('cart drawer uses locale-aware Shopify routes', () => {
  assert.match(drawer, /routes.cart_add_url/);
  assert.match(drawer, /routes.cart_change_url/);
});

test('cart drawer reuses cart item rendering', () => {
  assert.match(drawer, /render 'cart-item'/);
});

test('cart drawer reuses native summary and checkout form', () => {
  assert.match(drawer, /render 'cart-summary'/);
  assert.match(drawer, /action="{{ routes.cart_url }}"/);
});

test('cart item supports quantity step controls', () => {
  assert.match(item, /data-cart-step="-1"/);
  assert.match(item, /data-cart-step="1"/);
});

test('cart mutations identify line items by key', () => {
  assert.match(script, /id: key/);
});

test('cart uses bundled section rendering', () => {
  assert.match(script, /sections: sectionIds\(\)/);
  assert.match(script, /sections_url/);
});

test('cart preserves native product submission guards', () => {
  assert.match(script, /event.defaultPrevented/);
  assert.match(script, /variant.disabled/);
});

test('cart recovers using read-only section refreshes', () => {
  assert.match(script, /async function refreshSections/);
  assert.match(script, /window.location.assign\(dialog.dataset.cartUrl\)/);
});

test('cart drawer supports RTL motion', () => {
  assert.match(css, /relax-cart-enter-rtl/);
});

test('cart drawer respects reduced motion', () => {
  assert.match(css, /prefers-reduced-motion: reduce/);
});

test('layout includes cart drawer and controller', () => {
  const layout = read('layout/theme.liquid');

  assert.match(layout, /section 'cart-drawer'/);
  assert.match(layout, /relax-cart.js/);
});
