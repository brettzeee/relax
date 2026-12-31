import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function read(path) {
  return readFileSync(
    new URL(`../${path}`, import.meta.url),
    'utf8'
  );
}

const header = read('sections/core-header.liquid');
const desktop = read('snippets/desktop-navigation.liquid');
const layout = read('layout/theme.liquid');
const icons = read('snippets/icon.liquid');

test('header supports a merchant-configured logo', () => {
  assert.ok(header.includes('"type": "image_picker"'));
  assert.ok(header.includes('"id": "logo_width"'));
});

test('header integrates the reusable desktop navigation', () => {
  assert.ok(header.includes("render 'desktop-navigation'"));
});

test('desktop navigation supports three menu levels', () => {
  assert.ok(desktop.includes('for link in menu.links'));
  assert.ok(desktop.includes('for child in link.links'));
  assert.ok(desktop.includes('for grandchild in child.links'));
});

test('mega menu uses native disclosure elements', () => {
  assert.ok(desktop.includes('<details'));
  assert.ok(desktop.includes('<summary'));
});

test('mega menu disclosures are grouped by section', () => {
  assert.ok(
    desktop.includes('name="relax-mega-menu-{{ section_id }}"')
  );
});

test('navigation enhancement script is registered', () => {
  assert.ok(layout.includes('relax-navigation.js'));
});

test('discover stylesheet is registered', () => {
  assert.ok(layout.includes('relax-discover.css'));
});

test('shared icons are decorative and non-focusable', () => {
  assert.ok(icons.includes('aria-hidden="true"'));
  assert.ok(icons.includes('focusable="false"'));
});

test('header supports merchant-configured mega menu features', () => {
  assert.ok(header.includes('"type": "mega_promotion"'));
  assert.ok(header.includes('blocks: section.blocks'));
});

test('desktop navigation renders optional featured content', () => {
  assert.ok(desktop.includes('feature_block'));
  assert.ok(desktop.includes("render 'mega-menu-feature'"));
});

test('mega menu featured images are responsive and lazy loaded', () => {
  const feature = read('snippets/mega-menu-feature.liquid');

  assert.ok(feature.includes("loading: 'lazy'"));
  assert.ok(feature.includes('widths:'));
});

const mobile = read('snippets/mobile-navigation.liquid');
const navigationScript = read('assets/relax-navigation.js');

test('header integrates the mobile navigation component', () => {
  assert.ok(header.includes("render 'mobile-navigation'"));
});

test('mobile navigation provides a native dialog', () => {
  assert.ok(mobile.includes('<dialog'));
  assert.ok(mobile.includes('aria-labelledby='));
});

test('mobile navigation preserves a non-JavaScript fallback', () => {
  assert.ok(mobile.includes('<details data-drawer-fallback>'));
});

test('mobile navigation supports three menu levels', () => {
  assert.ok(mobile.includes('for link in menu.links'));
  assert.ok(mobile.includes('for child in link.links'));
  assert.ok(mobile.includes('for grandchild in child.links'));
});

test('mobile drawer uses native modal behavior', () => {
  assert.ok(navigationScript.includes('dialog.showModal()'));
  assert.ok(navigationScript.includes('dialog.close()'));
});

test('mobile drawer cleans up when disconnected', () => {
  assert.ok(navigationScript.includes('disconnectedCallback()'));
  assert.ok(navigationScript.includes('this.controller?.abort()'));
});
