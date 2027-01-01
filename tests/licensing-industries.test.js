import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(path, 'utf8');

const section = read('sections/licensing-industries.liquid');
const form = read('snippets/licensing-form.liquid');
const landing = read('sections/main-licensing.liquid');
const css = read('assets/relax-licensing.css');

const schema = JSON.parse(
  section.match(/{% schema %}([\s\S]*?){% endschema %}/)[1]
);

test('industry directory is available in the theme editor', () => {
  assert.ok(schema.presets.length > 0);
});

test('industry directory supports configurable blocks', () => {
  assert.equal(schema.max_blocks, 12);
  assert.equal(schema.blocks[0].type, 'industry');
});

test('industry blocks support merchant artwork', () => {
  assert.ok(schema.blocks[0].settings.some(
    setting => setting.type === 'image_picker'
  ));
});

test('industry blocks support native page selection', () => {
  assert.ok(schema.blocks[0].settings.some(
    setting => setting.type === 'page'
  ));
});

test('industry cards support responsive lazy-loaded imagery', () => {
  assert.match(section, /image_tag/);
  assert.match(section, /widths:/);
  assert.match(section, /loading: 'lazy'/);
});

test('industry cards support descriptive navigation', () => {
  assert.match(section, /licensing\.explore_industry/);
  assert.match(section, /aria-label=/);
});

test('industry directory preserves theme editor block integration', () => {
  assert.match(section, /block\.shopify_attributes/);
});

test('licensing pages support a typed application metafield', () => {
  assert.match(
    landing,
    /page\.metafields\.relax\.licensing_application\.value/
  );
});

test('licensing application is validated against supported choices', () => {
  assert.match(
    form,
    /unless use_cases contains selected_application/
  );
});

test('licensing application can be preselected', () => {
  assert.match(
    form,
    /if use_case == selected_application/
  );
});

test('missing application preserves the default selection', () => {
  assert.match(
    form,
    /if selected_application == blank/
  );
});

test('licensing inquiry includes landing page context', () => {
  assert.match(form, /contact\[landing_page\]/);
  assert.match(form, /contact\[landing_page_url\]/);
});

test('industry directory supports responsive grid layouts', () => {
  assert.match(css, /licensing-industries__grid/);
  assert.match(css, /repeat\(3, minmax\(0, 1fr\)\)/);
});

test('industry preselection does not require JavaScript', () => {
  assert.doesNotMatch(section, /<script\b/);
  assert.doesNotMatch(form, /<script\b/);
});

for (const locale of ['en.default', 'es', 'ar']) {
  test(`${locale} includes industry directory translations`, () => {
    const data = JSON.parse(read(`locales/${locale}.json`));

    for (const key of [
      'industries_heading',
      'explore_industry',
      'learn_more'
    ]) {
      assert.ok(data.licensing[key], `Missing ${key}`);
    }
  });
}
