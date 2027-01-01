import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(path, 'utf8');

const section = read('sections/cinema-hero.liquid');
const player = read('assets/relax-cinema.js');
const css = read('assets/relax-cinema-hero.css');
const layout = read('layout/theme.liquid');

const schema = JSON.parse(
  section.match(/{% schema %}([\s\S]*?){% endschema %}/)[1]
);

test('Cinema hero is available in the theme editor', () => {
  assert.ok(schema.presets.length > 0);
});

test('Cinema hero offers three media modes', () => {
  const setting = schema.settings.find(
    setting => setting.id === 'media_mode'
  );

  assert.deepEqual(
    setting.options.map(option => option.value),
    ['image', 'youtube', 'native']
  );

  assert.equal(setting.default, 'image');
});

test('Cinema hero supports native Shopify video pickers', () => {
  assert.ok(schema.settings.some(
    setting => setting.type === 'video'
  ));

  assert.ok(schema.settings.some(
    setting =>
      setting.type === 'video_url' &&
      setting.accept.includes('youtube')
  ));
});

test('Cinema hero validates YouTube identifiers', () => {
  assert.match(section, /render 'cinema-youtube-id'/);
  assert.match(section, /section\.settings\.youtube_video\.id/);
});

test('Cinema hero does not instantiate an initial iframe', () => {
  assert.doesNotMatch(section, /<iframe\b/);
});

test('native hero videos remain in an inert template', () => {
  assert.match(
    section,
    /<template data-video-native>[\s\S]*?video_tag[\s\S]*?<\/template>/
  );
});

test('native hero videos do not automatically start', () => {
  assert.match(section, /autoplay: false/);
  assert.match(section, /preload: 'none'/);
  assert.match(section, /controls: true/);
});

test('Cinema hero preserves a direct playback fallback', () => {
  assert.match(section, /https:\/\/www\.youtube\.com\/watch\?v=/);
  assert.match(section, /href="{{ playback_url \| escape }}"/);
});

test('Cinema hero supports mobile artwork', () => {
  assert.match(section, /mobile_poster/);
  assert.match(section, /<picture/);
  assert.match(section, /srcset=/);
});

test('Cinema hero supports section-aware image loading', () => {
  assert.match(section, /section\.index > 1/);
  assert.match(section, /image_loading = 'lazy'/);
  assert.match(section, /image_priority = 'high'/);
});

test('Cinema hero hides and restores content during playback', () => {
  assert.match(player, /this\.content\.hidden = true/);
  assert.match(player, /this\.content\.hidden = false/);
});

test('Cinema hero supports stopping native playback', () => {
  assert.match(player, /this\.frame\.pause\(\)/);
  assert.match(player, /this\.frame\.load\(\)/);
  assert.match(player, /this\.frame\.remove\(\)/);
});

test('Cinema player prevents duplicate active previews', () => {
  assert.match(
    player,
    /querySelectorAll\('relax-video-preview'\)/
  );

  assert.match(player, /event\.target !== this\.frame/);
});

test('Cinema hero supports reduced motion and viewport sizing', () => {
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /100svh/);
});

test('Cinema hero assets are available outside product pages', () => {
  const productGuard = layout.indexOf(
    "{% if request.page_type == 'product' %}"
  );

  assert.ok(productGuard > -1);

  for (const asset of [
    'relax-cinema.js',
    'relax-cinema.css',
    'relax-cinema-hero.css'
  ]) {
    const index = layout.indexOf(asset);

    assert.ok(index > -1);
    assert.ok(index < productGuard);
  }
});
