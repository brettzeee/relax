import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (path) =>
  fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const cart = read('sections/main-cart.liquid');
const item = read('snippets/cart-item.liquid');
const summary = read('snippets/cart-summary.liquid');
const link = read('snippets/cart-link.liquid');

test('cart template references the main cart section', () => {
  const template = JSON.parse(read('templates/cart.json'));
  assert.equal(template.sections.main.type, 'main-cart');
});

test('cart uses native Shopify form submission', () => {
  assert.match(cart, /action="{{ routes.cart_url }}"/);
  assert.match(cart, /method="post"/);
});

test('cart renders native line items', () => {
  assert.match(cart, /for item in cart.items/);
  assert.match(cart, /render 'cart-item'/);
});

test('cart supports quantity updates without JavaScript', () => {
  assert.match(item, /name="updates\[\]"/);
  assert.match(cart, /name="update"/);
});

test('cart supports native item removal', () => {
  assert.match(item, /item.url_to_remove/);
});

test('cart displays selected product options', () => {
  assert.match(item, /item.options_with_values/);
});

test('cart uses Shopify line item pricing', () => {
  assert.match(item, /item.final_line_price \| money/);
  assert.match(item, /item.original_line_price \| money/);
});

test('cart exposes line item discount allocations', () => {
  assert.match(item, /item.line_level_discount_allocations/);
});

test('cart summary supports cart-level discounts', () => {
  assert.match(summary, /cart.cart_level_discount_applications/);
});

test('cart summary uses Shopify calculated totals', () => {
  assert.match(summary, /cart.total_price \| money/);
});

test('cart supports native Shopify checkout', () => {
  assert.match(summary, /type="submit"/);
  assert.match(summary, /name="checkout"/);
});

test('cart includes an empty state', () => {
  assert.match(cart, /cart.item_count == 0/);
});

test('header cart link displays Shopify item count', () => {
  assert.match(link, /routes.cart_url/);
  assert.match(link, /cart.item_count/);
  assert.match(link, /aria-hidden="true"/);
});

test('header integrates cart link', () => {
  assert.match(
    read('sections/core-header.liquid'),
    /render 'cart-link'/
  );
});

test('layout loads cart stylesheet', () => {
  assert.match(
    read('layout/theme.liquid'),
    /relax-cart.css/
  );
});

for (const locale of ['en.default', 'es', 'ar']) {
  test(`${locale} contains essential cart translations`, () => {
    const raw = read(`locales/${locale}.json`);
    const data = JSON.parse(raw.slice(raw.indexOf('{')));

    for (const key of [
      'title',
      'empty',
      'quantity',
      'remove',
      'update',
      'summary',
      'checkout',
      'estimated_total',
      'continue_shopping',
      'checkout_notice'
    ]) {
      assert.ok(data.cart[key], `Missing cart.${key}`);
    }
  });
}
