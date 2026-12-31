import test from 'node:test';
import assert from 'node:assert/strict';

import {
  normalizePreference
} from '../assets/relax-appearance.js';

test('accepts Coast appearance', () => {
  assert.equal(
    normalizePreference('coast'),
    'coast'
  );
});

test('accepts Tide appearance', () => {
  assert.equal(
    normalizePreference('tide'),
    'tide'
  );
});

test('rejects unsupported appearance values', () => {
  assert.equal(normalizePreference('invalid'), 'coast');
  assert.equal(normalizePreference(null), 'coast');
});

test('rejects the retired System preference', () => {
  assert.equal(normalizePreference('system'), 'coast');
  assert.equal(normalizePreference('system', 'tide'), 'tide');
});

test('supports a merchant-configured Tide fallback', () => {
  assert.equal(
    normalizePreference(null, 'tide'),
    'tide'
  );
});

test('explicit visitor preference overrides merchant default', () => {
  assert.equal(normalizePreference('coast', 'tide'), 'coast');
  assert.equal(normalizePreference('tide', 'coast'), 'tide');
});

test('invalid merchant fallback defaults to Coast', () => {
  assert.equal(
    normalizePreference('invalid', 'invalid'),
    'coast'
  );
});

import { readFileSync } from 'node:fs';

test('appearance selector offers only Coast and Tide', () => {
  const markup = readFileSync(
    'snippets/appearance-control.liquid',
    'utf8'
  );

  const choices = Array.from(
    markup.matchAll(/value="([^"]+)"/g),
    match => match[1]
  );

  assert.deepEqual(choices, ['coast', 'tide']);
});

test('appearance selector uses native radio controls', () => {
  const markup = readFileSync(
    'snippets/appearance-control.liquid',
    'utf8'
  );

  assert.equal(
    (markup.match(/type="radio"/g) || []).length,
    2
  );

  assert.ok(markup.includes('<fieldset'));
  assert.ok(markup.includes('<legend'));
});
