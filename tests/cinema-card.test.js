import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const card = readFileSync(
  'snippets/cinema-product-card.liquid',
  'utf8'
);

const section = readFileSync(
  'sections/featured-film-collection.liquid',
  'utf8'
);

const css = readFileSync(
  'assets/relax-cinema-cards.css',
  'utf8'
);

const layout = readFileSync(
  'layout/theme.liquid',
  'utf8'
);

const schema = JSON.parse(
  section.match(/{% schema %}([\s\S]*?){% endschema %}/)[1]
);

test('Cinema card supports a dedicated poster metafield', () => {
  assert.match(card, /relax\.preview_poster/);
  assert.match(card, /default: film\.featured_image/);
});

test('Cinema card provides responsive lazy-loaded images', () => {
  assert.match(card, /image_tag/);
  assert.match(card, /widths:/);
  assert.match(card, /sizes:/);
  assert.match(card, /loading: image_loading/);
  assert.match(card, /default: 'lazy'/);
});

test('Cinema card supports missing artwork', () => {
  assert.match(card, /cinema-card__placeholder/);
});

test('Cinema card displays typed film metadata', () => {
  assert.match(card, /relax\.duration_minutes\.value/);
  assert.match(card, /relax\.resolution\.value/);
  assert.match(card, /duration > 0/);
});

test('Cinema card uses native Shopify pricing', () => {
  assert.match(card, /film\.price_min \| money/);
  assert.match(card, /film\.price_varies/);
  assert.match(card, /cinema\.from_price/);
});

test('Cinema card supports unavailable products', () => {
  assert.match(card, /unless film\.available/);
  assert.match(card, /catalog\.sold_out/);
});

test('Cinema card does not embed third-party video players', () => {
  assert.doesNotMatch(
    card,
    /<iframe|<video|youtube\.com|youtube-nocookie\.com|<script/i
  );
});

test('Featured film collection has a collection picker', () => {
  assert.ok(
    schema.settings.some(
      setting =>
        setting.type === 'collection' &&
        setting.id === 'collection'
    )
  );
});

test('Featured film collection limits product rendering', () => {
  assert.match(
    section,
    /limit: section\.settings\.products_to_show/
  );

  const setting = schema.settings.find(
    setting => setting.id === 'products_to_show'
  );

  assert.equal(setting.max, 12);
  assert.equal(setting.default, 4);
});

test('Featured film collection is available in the theme editor', () => {
  assert.ok(schema.presets.length > 0);
  assert.match(section, /request\.design_mode/);
});

test('Cinema cards preserve widescreen artwork', () => {
  assert.match(css, /aspect-ratio:\s*16\s*\/\s*9/);
  assert.match(css, /object-fit:\s*cover/);
});

test('Cinema cards respect reduced motion preferences', () => {
  assert.match(css, /prefers-reduced-motion: no-preference/);
});

test('Cinema card stylesheet is globally available', () => {
  assert.match(layout, /relax-cinema-cards\.css/);
});

for (const locale of ['en.default', 'es', 'ar']) {
  test(`${locale} includes Cinema card translations`, () => {
    const data = JSON.parse(
      readFileSync(`locales/${locale}.json`, 'utf8')
    );

    for (const key of [
      'featured_films',
      'view_collection',
      'choose_collection',
      'from_price',
      'minutes_short'
    ]) {
      assert.ok(data.cinema[key], `Missing ${key}`);
    }
  });
}
