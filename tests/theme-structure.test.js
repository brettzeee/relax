import test from 'node:test';
import assert from 'node:assert/strict';

import {
  existsSync,
  readFileSync,
  readdirSync
} from 'node:fs';

import { join } from 'node:path';

const requiredFiles = [
  'layout/theme.liquid',
  'config/settings_schema.json',
  'config/settings_data.json',
  'locales/en.default.json',
  'templates/index.json',
  'templates/page.json',
  'templates/404.json',
  'sections/header-group.json',
  'sections/footer-group.json',
  'assets/relax-core.css',
  'assets/relax-core.js'
];

test('required foundation files exist', () => {
  for (const file of requiredFiles) {
    assert.ok(existsSync(file), `Missing file: ${file}`);
  }
});

test('theme layout contains required Shopify objects', () => {
  const layout = readFileSync('layout/theme.liquid', 'utf8');

  assert.ok(layout.includes('content_for_header'));
  assert.ok(layout.includes('content_for_layout'));
});

test('theme layout includes both global section groups', () => {
  const layout = readFileSync('layout/theme.liquid', 'utf8');

  assert.ok(layout.includes("{% sections 'header-group' %}"));
  assert.ok(layout.includes("{% sections 'footer-group' %}"));
});

test('theme layout includes skip-to-content navigation', () => {
  const layout = readFileSync('layout/theme.liquid', 'utf8');

  assert.ok(layout.includes('href="#MainContent"'));
  assert.ok(layout.includes('id="MainContent"'));
});

test('JSON templates reference existing sections', () => {
  const templates = readdirSync('templates')
    .filter(file => file.endsWith('.json'));

  for (const file of templates) {
    const data = parseShopifyTemplateJson(
      readFileSync(join('templates', file), 'utf8')
    );

    for (const section of Object.values(data.sections)) {
      const sectionFile = join(
        'sections',
        `${section.type}.liquid`
      );

      assert.ok(
        existsSync(sectionFile),
        `${file} references missing section: ${sectionFile}`
      );
    }

    for (const id of data.order) {
      assert.ok(
        Object.hasOwn(data.sections, id),
        `${file} contains invalid section order: ${id}`
      );
    }
  }
});

test('default locale includes essential translations', () => {
  const locale = JSON.parse(
    readFileSync('locales/en.default.json', 'utf8')
  );

  assert.ok(locale.accessibility.skip_to_content);
  assert.ok(locale.navigation.primary);
  assert.ok(locale.navigation.footer);
  assert.ok(locale.templates['404'].title);
});

test('theme package has no storefront runtime dependencies', () => {
  const pkg = JSON.parse(
    readFileSync('package.json', 'utf8')
  );

  assert.equal(
    Object.keys(pkg.dependencies ?? {}).length,
    0
  );
});


// Shopify's theme editor may prepend a generated block comment.
// Preserve strict JSON validation after removing that header.

function parseShopifyTemplateJson(source) {
  const json = String(source)
    .replace(/^\uFEFF/, '')
    .replace(/^\s*\/\*[\s\S]*?\*\/\s*/, '');

  return JSON.parse(json);
}

test('template parser supports ordinary JSON', () => {
  assert.deepEqual(
    parseShopifyTemplateJson('{"sections": {}}'),
    { sections: {} }
  );
});

test('template parser supports Shopify-generated headers', () => {
  assert.deepEqual(
    parseShopifyTemplateJson(
      '/* Shopify-generated configuration */\n{"sections": {}}'
    ),
    { sections: {} }
  );
});

test('template parser still rejects malformed JSON', () => {
  assert.throws(
    () => parseShopifyTemplateJson(
      '/* Shopify-generated configuration */\n{"sections": }'
    ),
    SyntaxError
  );
});
