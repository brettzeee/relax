import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

import {
  isYouTubeId,
  youtubeEmbedURL
} from '../assets/relax-cinema.js';

const read = path =>
  fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const section = read('sections/cinema-preview.liquid');
const resolver = read('snippets/cinema-youtube-id.liquid');
const css = read('assets/relax-cinema.css');

test('accepts a syntactically valid YouTube ID', () => {
  assert.equal(isYouTubeId('AbCdEf12_-3'), true);
});

test('rejects a short ID', () => {
  assert.equal(isYouTubeId('abc'), false);
});

test('rejects an excessively long ID', () => {
  assert.equal(isYouTubeId('abcdefghijkl'), false);
});

test('rejects an ordinary development SKU', () => {
  assert.equal(isYouTubeId('RELAX-TEST-001'), false);
});

test('rejects a URL instead of a raw ID', () => {
  assert.equal(isYouTubeId('https://youtube.com'), false);
});

test('rejects unsafe identifier characters', () => {
  assert.equal(isYouTubeId('abcde/fghij'), false);
});

test('rejects empty and missing values', () => {
  assert.equal(isYouTubeId(''), false);
  assert.equal(isYouTubeId(null), false);
  assert.equal(isYouTubeId(undefined), false);
});

test('constructs privacy-enhanced YouTube embed URL', () => {
  const url = new URL(youtubeEmbedURL('AbCdEf12_-3'));

  assert.equal(url.hostname, 'www.youtube-nocookie.com');
  assert.equal(url.pathname, '/embed/AbCdEf12_-3');
});

test('embed URL enables inline playback', () => {
  const url = new URL(youtubeEmbedURL('AbCdEf12_-3'));
  assert.equal(url.searchParams.get('playsinline'), '1');
});

test('invalid ID cannot generate an embed URL', () => {
  assert.equal(youtubeEmbedURL('invalid'), null);
});

test('Cinema uses the first variant SKU', () => {
  assert.match(section, /product.variants.first/);
  assert.match(section, /source_value: first_variant.sku/);
});

test('Cinema supports explicit preview metafield overrides', () => {
  assert.match(section, /product.metafields.relax.preview_video.value/);
});

test('Cinema supports native Shopify YouTube media', () => {
  assert.match(section, /media.host == 'youtube'/);
  assert.match(section, /media.external_id/);
});

test('legacy SKU integration is merchant-configurable', () => {
  assert.match(section, /section.settings.enable_legacy_sku_video/);

  const schema = JSON.parse(
    section.match(/{% schema %}\s*([\s\S]*?)\s*{% endschema %}/)[1]
  );

  const setting = schema.settings.find(
    entry => entry.id === 'enable_legacy_sku_video'
  );

  assert.equal(setting.default, false);
});

test('Cinema does not render an initial iframe', () => {
  assert.doesNotMatch(section, /<iframe\b/);
});

test('Cinema provides a native YouTube fallback link', () => {
  assert.match(section, /https:\/\/www.youtube.com\/watch\?v=/);
});

test('Liquid resolver validates identifier length and characters', () => {
  assert.match(resolver, /candidate.size == 11/);
  assert.match(resolver, /allowed contains character/);
});

test('Cinema reserves a widescreen media area', () => {
  assert.match(css, /aspect-ratio: 16 \/ 9/);
});

test('Cinema respects reduced motion', () => {
  assert.match(css, /prefers-reduced-motion: reduce/);
});

test('product template includes Cinema preview', () => {
  const raw = read('templates/product.json');
  const template = JSON.parse(raw.slice(raw.indexOf('{')));

  assert.equal(
    template.sections.cinema_preview.type,
    'cinema-preview'
  );
});
