import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function read(path) {
  return readFileSync(
    new URL(`../${path}`, import.meta.url),
    'utf8'
  );
}

const collection = read('sections/main-collection.liquid');
const filters = read('snippets/catalog-filters.liquid');
const card = read('snippets/product-card.liquid');
const pagination = read('snippets/catalog-pagination.liquid');
const template = JSON.parse(read('templates/collection.json'));

test('collection template references the main section', () => {
  assert.equal(template.sections.main.type, 'main-collection');
});

test('collection supports configurable pagination', () => {
  assert.ok(
    collection.includes(
      'paginate collection.products by section.settings.products_per_page'
    )
  );
});

test('collections use native Shopify filters', () => {
  assert.ok(filters.includes('catalog.filters'));
  assert.ok(filters.includes('value.param_name'));
  assert.ok(filters.includes('value.active'));
});

test('collection filters support price ranges', () => {
  assert.ok(filters.includes("'price_range'"));
  assert.ok(filters.includes('filter.min_value.param_name'));
  assert.ok(filters.includes('filter.max_value.param_name'));
});

test('collection sorting uses native sort options', () => {
  assert.ok(filters.includes('catalog.sort_options'));
  assert.ok(filters.includes('name="sort_by"'));
});

test('product cards support price and availability', () => {
  assert.ok(card.includes('product.price_min'));
  assert.ok(card.includes('product.price_varies'));
  assert.ok(card.includes('product.available'));
});

test('pagination supports previous and next pages', () => {
  assert.ok(pagination.includes('paginate.previous'));
  assert.ok(pagination.includes('paginate.next'));
});
