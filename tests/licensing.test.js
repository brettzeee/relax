import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(path, 'utf8');

const form = read('snippets/licensing-form.liquid');
const section = read('sections/main-licensing.liquid');
const css = read('assets/relax-licensing.css');

const template = JSON.parse(
  read('templates/page.licensing.json')
    .replace(/^\s*\/\*[\s\S]*?\*\/\s*/, '')
);

test('licensing has a dedicated page template', () => {
  assert.equal(template.sections.main.type, 'main-licensing');
});

test('licensing uses native Shopify contact submission', () => {
  assert.match(form, /{% form 'contact'/);
});

test('licensing identifies the inquiry type', () => {
  assert.match(form, /contact\[inquiry_type\]/);
  assert.match(form, /value="Licensing"/);
});

test('licensing requires a valid email input', () => {
  assert.match(
    form,
    /type="email"\s+name="contact\[email\]"/
  );
});

test('licensing supports organization context', () => {
  assert.match(form, /contact\[organization\]/);
  assert.match(form, /autocomplete="organization"/);
});

test('licensing supports commercial application selection', () => {
  assert.match(form, /contact\[application\]/);
  assert.match(form, /healthcare,hospitality,wellness/);
});

test('licensing accepts project details', () => {
  assert.match(form, /contact\[body\]/);
});

test('licensing exposes successful submission feedback', () => {
  assert.match(form, /form\.posted_successfully\?/);
  assert.match(form, /role="status"/);
});

test('licensing exposes native validation errors', () => {
  assert.match(form, /form\.errors \| default_errors/);
  assert.match(form, /role="alert"/);
});

test('licensing uses reusable form rendering', () => {
  assert.match(section, /render 'licensing-form'/);
});

test('licensing preserves merchant page content', () => {
  assert.match(section, /page\.content/);
});

test('licensing supports responsive layouts', () => {
  assert.match(css, /grid-template-columns/);
  assert.match(css, /@media/);
});

test('licensing uses theme appearance tokens', () => {
  assert.match(css, /var\(--color-accent\)/);
  assert.match(css, /var\(--color-surface\)/);
});

test('licensing does not require JavaScript submission', () => {
  assert.doesNotMatch(form, /<script\b/);
  assert.match(form, /type="submit"/);
});

test('licensing stylesheet is registered', () => {
  assert.match(
    read('layout/theme.liquid'),
    /relax-licensing\.css/
  );
});

for (const locale of ['en.default', 'es', 'ar']) {
  test(`${locale} includes licensing translations`, () => {
    const data = JSON.parse(read(`locales/${locale}.json`));

    for (const key of [
      'inquiry_heading',
      'name',
      'email',
      'organization',
      'application',
      'select_application',
      'project_details',
      'submit',
      'required_fields',
      'success'
    ]) {
      assert.ok(data.licensing[key], `Missing ${key}`);
    }

    assert.equal(
      Object.keys(data.licensing.use_cases).length,
      8
    );
  });
}
