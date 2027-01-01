import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = path =>
  fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const main = read('sections/main-product.liquid');
const form = read('snippets/product-form.liquid');
const cart = read('sections/main-cart.liquid');
const summary = read('snippets/cart-summary.liquid');
const recommendations = read('sections/product-recommendations.liquid');
const recommendationsJS = read('assets/relax-recommendations.js');
const productJS = read('assets/relax-product.js');
const cartJS = read('assets/relax-cart.js');

function schema(source) {
  const match = source.match(
    /{% schema %}\s*([\s\S]*?)\s*{% endschema %}/
  );

  assert.ok(match);

  return JSON.parse(match[1]);
}

test('product recommendations use the Shopify API route', () => {
  assert.match(recommendations, /routes.product_recommendations_url/);
});

test('recommendations are rendered only when available', () => {
  assert.match(recommendations, /recommendations.performed\?/);
  assert.match(recommendations, /recommendations.products_count > 0/);
});

test('recommendations use the shared product card', () => {
  assert.match(recommendations, /render 'product-card'/);
});

test('recommendations request related products', () => {
  assert.match(recommendations, /intent=related/);
});

test('recommendation loading is deferred', () => {
  assert.match(recommendationsJS, /IntersectionObserver/);
});

test('recommendation requests support cancellation', () => {
  assert.match(recommendationsJS, /AbortController/);
  assert.match(recommendationsJS, /lifecycle\?\.abort\(\)/);
});

test('recommendation section hides unavailable results', () => {
  assert.match(recommendationsJS, /this.hidden = true/);
});

test('product template includes recommendations', () => {
  const raw = read('templates/product.json');
  const template = JSON.parse(raw.slice(raw.indexOf('{')));

  assert.equal(
    template.sections.recommendations.type,
    'product-recommendations'
  );

  assert.ok(template.order.includes('recommendations'));
});

test('product form supports native accelerated checkout', () => {
  assert.match(form, /form \| payment_button/);
});

test('accelerated checkout requires a purchasable variant', () => {
  assert.match(form, /can_purchase and show_accelerated_checkout/);
});

test('accelerated checkout is disabled by default on products', () => {
  const setting = schema(main).settings.find(
    entry => entry.id === 'show_accelerated_checkout'
  );

  assert.equal(setting.default, false);
});

test('variant updates protect accelerated checkout', () => {
  assert.match(productJS, /data-accelerated-checkout/);
  assert.match(productJS, /setAttribute\('inert'/);
});

test('AJAX cart intercepts only the regular purchase submitter', () => {
  assert.match(cartJS, /event.submitter !== button/);
});

test('cart supports native accelerated checkout buttons', () => {
  assert.match(summary, /additional_checkout_buttons/);
  assert.match(summary, /content_for_additional_checkout_buttons/);
});

test('accelerated checkout is disabled by default on cart', () => {
  const setting = schema(cart).settings.find(
    entry => entry.id === 'show_accelerated_checkout'
  );

  assert.equal(setting.default, false);
});

test('product delivery information uses native shipping data', () => {
  assert.match(main, /current_variant.requires_shipping/);
  assert.match(main, /product.no_shipping_required/);
});

test('product schema supports Shopify app blocks', () => {
  assert.ok(
    schema(main).blocks.some(block => block.type === '@app')
  );
});

test('product section renders Shopify app blocks', () => {
  assert.match(main, /render block/);
});

test('app blocks remain outside the replaced product component', () => {
  assert.ok(
    main.indexOf('class="product-app-blocks"') >
      main.indexOf('</relax-product>')
  );
});

for (const locale of ['en.default', 'es', 'ar']) {
  test(`${locale} contains commerce presentation translations`, () => {
    const raw = read(`locales/${locale}.json`);
    const data = JSON.parse(raw.slice(raw.indexOf('{')));

    for (const key of [
      'recommendations',
      'shipping_required',
      'no_shipping_required'
    ]) {
      assert.ok(data.product[key]);
    }
  });
}
