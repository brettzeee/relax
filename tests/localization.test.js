import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function readLocale(filename) {
  return JSON.parse(
    readFileSync(`locales/${filename}`, 'utf8')
  );
}

function translationKeys(object, prefix = '') {
  return Object.entries(object).flatMap(
    ([key, value]) => {
      const path = prefix
        ? `${prefix}.${key}`
        : key;

      return typeof value === 'object' && value !== null
        ? translationKeys(value, path)
        : [path];
    }
  ).sort();
}

const english = readLocale('en.default.json');

for (const language of ['es', 'ar']) {
  test(`${language} locale matches English keys`, () => {
    const locale = readLocale(`${language}.json`);

    assert.deepEqual(
      translationKeys(locale),
      translationKeys(english)
    );
  });

  test(`${language} locale preserves appearance branding`, () => {
    const locale = readLocale(`${language}.json`);

    assert.equal(locale.appearance.coast, 'Coast');
    assert.equal(locale.appearance.tide, 'Tide');
  });
}

test('layout uses native locale direction resolution', () => {
  const layout = readFileSync(
    'layout/theme.liquid',
    'utf8'
  );

  assert.ok(
    layout.includes(
      "render 'text-direction', locale_code: request.locale.iso_code"
    )
  );
});

test('money snippet uses Shopify currency formatting', () => {
  const snippet = readFileSync(
    'snippets/money.liquid',
    'utf8'
  );

  assert.ok(snippet.includes('money_with_currency'));
  assert.ok(snippet.includes('<bdi'));
});
