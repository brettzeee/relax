import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function read(path) {
  return readFileSync(
    new URL(`../${path}`, import.meta.url),
    'utf8'
  );
}

const footer = read('sections/core-footer.liquid');
const menu = read('snippets/footer-menu.liquid');
const newsletter = read('snippets/newsletter-form.liquid');

const schemaMatch = footer.match(
  /{% schema %}([\s\S]*?){% endschema %}/
);

assert.ok(schemaMatch);

const schema = JSON.parse(schemaMatch[1]);

test('footer supports configurable menu columns', () => {
  assert.ok(
    schema.blocks.some(block => block.type === 'menu_column')
  );
});

test('footer menu uses native Shopify navigation', () => {
  assert.ok(menu.includes('for link in menu.links'));
});

test('newsletter is disabled by default', () => {
  const setting = schema.settings.find(
    item => item.id === 'show_newsletter'
  );

  assert.equal(setting.default, false);
});

test('newsletter uses native Shopify customer form', () => {
  assert.ok(newsletter.includes("form 'customer'"));
  assert.ok(newsletter.includes('name="contact[email]"'));
  assert.ok(newsletter.includes('type="email"'));
  assert.ok(newsletter.includes('required'));
});

test('newsletter includes success and error feedback', () => {
  assert.ok(newsletter.includes('form.errors'));
  assert.ok(newsletter.includes('form.posted_successfully?'));
  assert.ok(newsletter.includes('role="alert"'));
  assert.ok(newsletter.includes('role="status"'));
});

test('footer retrieves Shopify store policies', () => {
  assert.ok(footer.includes('for policy in shop.policies'));
  assert.ok(footer.includes('policy.url'));
});

test('footer preserves localization controls', () => {
  assert.ok(
    footer.includes("render 'localization-controls'")
  );
});

test('footer supports merchant-configurable social links', () => {
  for (const id of [
    'youtube_url',
    'instagram_url',
    'facebook_url',
    'x_url'
  ]) {
    assert.ok(
      schema.settings.some(setting => setting.id === id)
    );
  }
});
