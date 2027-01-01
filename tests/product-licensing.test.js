import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(path, 'utf8');

const section = read('sections/product-licensing.liquid');
const form = read('snippets/licensing-form.liquid');
const css = read('assets/relax-licensing.css');

const schema = JSON.parse(
  section.match(/{% schema %}([\s\S]*?){% endschema %}/)[1]
);

test('product licensing is available in the theme editor', () => {
  assert.ok(schema.presets.length > 0);
});

test('product licensing is restricted to product templates', () => {
  assert.deepEqual(
    schema.enabled_on.templates,
    ['product']
  );
});

test('product licensing can be merchant configured', () => {
  assert.ok(
    schema.settings.some(setting => setting.id === 'heading')
  );

  assert.ok(
    schema.settings.some(setting => setting.id === 'description')
  );
});

test('product licensing uses the reusable inquiry form', () => {
  assert.match(section, /render 'licensing-form'/);
  assert.match(section, /licensing_product: product/);
});

test('product context is optional for general inquiries', () => {
  assert.match(form, /if licensing_product != blank/);
});

test('product licensing includes product identification', () => {
  assert.match(form, /contact\[product_id\]/);
  assert.match(form, /contact\[product_title\]/);
  assert.match(form, /contact\[product_handle\]/);
  assert.match(form, /contact\[product_url\]/);
});

test('product licensing escapes product context', () => {
  assert.match(
    form,
    /licensing_product\.title \| escape/
  );

  assert.match(
    form,
    /licensing_product\.handle \| escape/
  );

  assert.match(
    form,
    /append: licensing_product\.url \| escape/
  );
});

test('product licensing uses native disclosure controls', () => {
  assert.match(form, /<details/);
  assert.match(form, /<summary>/);
});

test('product disclosure opens after submission feedback', () => {
  assert.match(
    form,
    /if form\.posted_successfully\? or form\.errors\s*%}\s*open/
  );
});

test('licensing does not depend on product variants or SKUs', () => {
  assert.doesNotMatch(section, /product\.variants|\.sku\b/);
  assert.doesNotMatch(form, /licensing_product\.variants|\.sku\b/);
});

test('product licensing supports accessible focus styling', () => {
  assert.match(
    css,
    /licensing-form__disclosure summary:focus-visible/
  );
});

test('product licensing requires no JavaScript', () => {
  assert.doesNotMatch(section, /<script\b/);
  assert.doesNotMatch(form, /<script\b/);
});

for (const locale of ['en.default', 'es', 'ar']) {
  test(`${locale} includes product licensing translations`, () => {
    const data = JSON.parse(read(`locales/${locale}.json`));

    for (const key of [
      'commercial_heading',
      'commercial_description',
      'request_information',
      'product_of_interest'
    ]) {
      assert.ok(data.licensing[key], `Missing ${key}`);
    }
  });
}
