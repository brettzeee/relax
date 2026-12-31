import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function read(path) {
  return readFileSync(
    new URL(`../${path}`, import.meta.url),
    'utf8'
  );
}

const search = read('sections/main-search.liquid');
const collection = read('sections/main-collection.liquid');
const filters = read('snippets/catalog-filters.liquid');
const breadcrumbs = read('snippets/breadcrumbs.liquid');
const directory = read('sections/main-list-collections.liquid');
const layout = read('layout/theme.liquid');

const template = JSON.parse(
  read('templates/list-collections.json')
);

test('collection directory template references its section', () => {
  assert.equal(
    template.sections.main.type,
    'main-list-collections'
  );
});

test('collection directory supports native pagination', () => {
  assert.ok(directory.includes('paginate collections by 24'));
});

test('collection directory supports image fallback', () => {
  assert.ok(directory.includes('collection.image'));
  assert.ok(
    directory.includes('collection.products.first.featured_image')
  );
});

test('collections and search share the catalog filters', () => {
  assert.ok(collection.includes('catalog: collection'));
  assert.ok(search.includes('catalog: search'));
});

test('search filtering preserves search terms', () => {
  assert.ok(filters.includes('name="q"'));
  assert.ok(filters.includes('catalog.terms'));
});

test('search filter reset preserves the original query', () => {
  assert.ok(search.includes('search.terms | url_encode'));
  assert.ok(search.includes('reset_url: reset_url'));
});

test('breadcrumbs support accessible navigation', () => {
  assert.ok(breadcrumbs.includes('aria-label='));
  assert.ok(breadcrumbs.includes('aria-current="page"'));
});

test('breadcrumbs are registered in the global layout', () => {
  assert.ok(layout.includes("render 'breadcrumbs'"));
});

test('breadcrumbs support product collection context', () => {
  assert.ok(breadcrumbs.includes('collection != blank'));
  assert.ok(breadcrumbs.includes('collection.url'));
});
