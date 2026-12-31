import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function read(path) {
  return readFileSync(
    new URL(`../${path}`, import.meta.url),
    'utf8'
  );
}

const header = read('sections/core-header.liquid');
const layout = read('layout/theme.liquid');
const form = read('snippets/predictive-search.liquid');
const predictive = read('sections/predictive-search.liquid');
const search = read('sections/main-search.liquid');
const script = read('assets/relax-search.js');
const template = JSON.parse(read('templates/search.json'));

test('header integrates predictive search', () => {
  assert.ok(header.includes("render 'predictive-search'"));
});

test('predictive search uses a locale-aware Shopify route', () => {
  assert.ok(form.includes('routes.predictive_search_url'));
});

test('standard search works without JavaScript', () => {
  assert.ok(form.includes('routes.search_url'));
  assert.ok(form.includes('name="q"'));
  assert.ok(form.includes('method="get"'));
});

test('search suggestions support four resource types', () => {
  assert.ok(
    predictive.includes('products,collections,pages,articles')
  );
});

test('search script debounces requests', () => {
  assert.ok(script.includes('setTimeout'));
  assert.ok(script.includes('clearTimeout'));
});

test('search script cancels outdated requests', () => {
  assert.ok(script.includes('AbortController'));
  assert.ok(script.includes('this.request?.abort()'));
});

test('search provides accessible status feedback', () => {
  assert.ok(form.includes('role="status"'));
  assert.ok(form.includes('aria-live="polite"'));
});

test('full search results support pagination', () => {
  assert.ok(search.includes('paginate search.results by 24'));
  assert.ok(search.includes('paginate.next'));
  assert.ok(search.includes('paginate.previous'));
});

test('search template references the results section', () => {
  assert.equal(template.sections.main.type, 'main-search');
});

test('search JavaScript is registered in the theme', () => {
  assert.ok(layout.includes('relax-search.js'));
});
