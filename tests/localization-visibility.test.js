import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const schema = JSON.parse(
  readFileSync(
    new URL('../config/settings_schema.json', import.meta.url),
    'utf8'
  )
);

const snippet = readFileSync(
  new URL(
    '../snippets/localization-controls.liquid',
    import.meta.url
  ),
  'utf8'
).trim();

test('localization controls are disabled by default', () => {
  const setting = schema
    .flatMap(group => group.settings ?? [])
    .find(item => item.id === 'enable_localization_controls');

  assert.ok(setting);
  assert.equal(setting.type, 'checkbox');
  assert.equal(setting.default, false);
});

test('localization snippet respects merchant visibility setting', () => {
  assert.ok(
    snippet.startsWith(
      '{% if settings.enable_localization_controls %}'
    )
  );

  assert.ok(snippet.endsWith('{% endif %}'));
});
