import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(path, 'utf8');

const schema = JSON.parse(
  read('config/settings_schema.json')
);

const card = read('snippets/product-card.liquid');
const cinema = read('snippets/cinema-product-card.liquid');
const collection = read('sections/main-collection.liquid');
const search = read('sections/main-search.liquid');
const recommendations = read('sections/product-recommendations.liquid');
const featured = read('sections/featured-film-collection.liquid');

const setting = schema
  .flatMap(group => group.settings ?? [])
  .find(setting => setting.id === 'catalog_card_style');

test('catalog presentation is merchant configurable', () => {
  assert.ok(setting);
  assert.equal(setting.type, 'select');
});

test('catalog presentation provides three supported modes', () => {
  assert.deepEqual(
    setting.options.map(option => option.value),
    ['standard', 'cinema', 'automatic']
  );
});

test('catalog presentation defaults to standard', () => {
  assert.equal(setting.default, 'standard');
});

test('product card preserves standard rendering', () => {
  assert.match(card, /class="product-card"/);
  assert.match(card, /assign use_cinema_card = false/);
  assert.match(card, /{% else %}/);
});

test('Cinema mode selects cinematic rendering', () => {
  assert.match(
    card,
    /when 'cinema'\s+assign use_cinema_card = true/
  );

  assert.match(card, /render 'cinema-product-card'/);
});

test('automatic mode uses the Cinema product template', () => {
  assert.match(
    card,
    /product\.template_suffix == 'cinema'/
  );
});

test('catalog presentation does not infer films from SKUs', () => {
  assert.doesNotMatch(card, /\.sku\b/);
});

test('collection uses centralized product card rendering', () => {
  assert.match(collection, /render 'product-card'/);
  assert.match(collection, /image_loading: image_loading/);
});

test('recommendations use centralized product card rendering', () => {
  assert.match(recommendations, /render 'product-card'/);
});

test('search renders product results using the catalog card', () => {
  assert.match(search, /result\.object_type == 'product'/);
  assert.match(search, /render 'product-card'/);
  assert.match(search, /product: result/);
});

test('search preserves non-product result rendering', () => {
  assert.match(search, /class="search-result-card"/);
  assert.match(search, /result\.title \| escape/);
});

test('Cinema cards preserve catalog image loading strategy', () => {
  assert.match(cinema, /loading: image_loading/);
  assert.match(cinema, /default: 'lazy'/);
});

test('Cinema cards provide consistent currency formatting', () => {
  assert.match(
    cinema,
    /film\.price_min \| money_with_currency/
  );
});

test('Cinema cards support contextual heading levels', () => {
  assert.match(cinema, /heading_level == 2/);
  assert.match(cinema, /<h2 class="cinema-card__title">/);
  assert.match(cinema, /<h3 class="cinema-card__title">/);
});

test('featured film collections remain explicitly cinematic', () => {
  assert.match(featured, /render 'cinema-product-card'/);
  assert.doesNotMatch(featured, /settings\.catalog_card_style/);
});

test('catalog cards do not instantiate video players', () => {
  assert.doesNotMatch(card, /<iframe|<video|<script/i);
  assert.doesNotMatch(cinema, /<iframe|<video|<script/i);
});
