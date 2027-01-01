import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = path =>
  fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const specs = read('sections/film-specifications.liquid');
const icons = read('snippets/cinema-icon.liquid');
const preview = read('sections/cinema-preview.liquid');
const productJS = read('assets/relax-product.js');

test('film specifications use the RELAX namespace', () => {
  assert.match(specs, /product.metafields.relax/);
});

test('duration uses a typed integer metafield', () => {
  assert.match(specs, /duration_minutes.type == 'number_integer'/);
  assert.match(specs, /duration_minutes.value/);
});

test('resolution supports multiple values', () => {
  assert.match(specs, /metadata.resolution.list\?/);
  assert.match(specs, /for resolution in resolutions/);
});

test('locations support multiple values', () => {
  assert.match(specs, /for location in locations/);
});

test('audio supports multiple values', () => {
  assert.match(specs, /for audio in audio_types/);
});

test('film style uses its typed metafield', () => {
  assert.match(specs, /metadata.film_style.value/);
});

test('missing film specifications suppress the entire section', () => {
  assert.match(specs, /if has_specifications/);
});

test('film specifications escape merchant-entered values', () => {
  assert.match(specs, /resolution \| escape/);
  assert.match(specs, /location \| escape/);
  assert.match(specs, /audio \| escape/);
  assert.match(specs, /film_style \| escape/);
});

test('film specifications use semantic description lists', () => {
  assert.match(specs, /<dl\b/);
  assert.match(specs, /<dt>/);
  assert.match(specs, /<dd>/);
});

test('Cinema icons are decorative SVGs', () => {
  assert.match(icons, /<svg\b/);
  assert.match(icons, /aria-hidden="true"/);
});

test('Cinema supports wide presentation', () => {
  assert.match(preview, /"value": "wide"/);
});

test('default product template includes specifications', () => {
  const raw = read('templates/product.json');
  const template = JSON.parse(raw.slice(raw.indexOf('{')));

  assert.equal(
    template.sections.film_specifications.type,
    'film-specifications'
  );
});

test('Cinema template preserves Commerce sections', () => {
  const template = JSON.parse(read('templates/product.cinema.json'));

  assert.equal(template.sections.main.type, 'main-product');
  assert.equal(
    template.sections.recommendations.type,
    'product-recommendations'
  );
});

test('Cinema template defaults to wide video presentation', () => {
  const template = JSON.parse(read('templates/product.cinema.json'));

  assert.equal(template.sections.cinema_preview.settings.presentation, 'wide');
});

test('alternate template preview survives variant selection', () => {
  assert.match(productJS, /searchParams.get\('view'\)/);
  assert.match(productJS, /destination.searchParams.set\('view', view\)/);
});

for (const locale of ['en.default', 'es', 'ar']) {
  test(`${locale} supports film specification translations`, () => {
    const raw = read(`locales/${locale}.json`);
    const data = JSON.parse(raw.slice(raw.indexOf('{')));

    for (const key of [
      'specifications',
      'duration',
      'duration_value',
      'resolution',
      'locations',
      'audio',
      'film_style'
    ]) {
      assert.ok(data.cinema[key]);
    }
  });
}
