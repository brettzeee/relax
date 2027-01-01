import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function read(path) {
  return readFileSync(
    new URL(`../${path}`, import.meta.url),
    'utf8'
  );
}

const product = read('sections/main-product.liquid');
const gallery = read('snippets/product-gallery.liquid');
const media = read('snippets/product-media.liquid');
const price = read('snippets/product-price.liquid');
const availability = read('snippets/product-availability.liquid');
const layout = read('layout/theme.liquid');

test('product uses the selected Shopify variant', () => {
  assert.ok(
    product.includes('product.selected_or_first_available_variant')
  );
});

test('product integrates reusable media gallery', () => {
  assert.ok(product.includes("render 'product-gallery'"));
});

test('product gallery prioritizes variant featured media', () => {
  assert.ok(gallery.includes('current_variant.featured_media'));
});

test('product media supports responsive images', () => {
  assert.ok(media.includes('image_url:'));
  assert.ok(media.includes('widths:'));
});

test('native product video does not autoplay', () => {
  assert.ok(media.includes('video_tag:'));
  assert.ok(media.includes('controls: true'));
  assert.ok(media.includes('autoplay: false'));
});

test('product price supports valid compare-at pricing', () => {
  assert.ok(price.includes('variant.compare_at_price > variant.price'));
  assert.ok(price.includes("render 'money'"));
});

test('product recognizes unavailable and sold-out variants', () => {
  assert.ok(availability.includes('variant == blank'));
  assert.ok(availability.includes('variant.available'));
  assert.ok(availability.includes('product.sold_out'));
});

test('product media ratio is merchant-configurable', () => {
  assert.ok(product.includes('"id": "media_ratio"'));
});

test('commerce stylesheet is registered', () => {
  assert.ok(layout.includes('relax-commerce.css'));
});

const productScript = read('assets/relax-product.js');
const thumbnail = read('snippets/product-media-thumbnail.liquid');

test('gallery includes previous and next media controls', () => {
  assert.ok(gallery.includes('data-gallery-previous'));
  assert.ok(gallery.includes('data-gallery-next'));
});

test('enhanced gallery controls are initially hidden', () => {
  assert.ok(gallery.includes('data-gallery-controls hidden'));
});

test('gallery preserves native thumbnail links', () => {
  assert.ok(thumbnail.includes('href="#ProductMedia-'));
});

test('gallery tracks the current thumbnail', () => {
  assert.ok(productScript.includes('aria-current'));
  assert.ok(productScript.includes('setActive'));
});

test('gallery supports keyboard navigation', () => {
  assert.ok(productScript.includes("'ArrowLeft'"));
  assert.ok(productScript.includes("'ArrowRight'"));
  assert.ok(productScript.includes("'Home'"));
  assert.ok(productScript.includes("'End'"));
});

test('gallery respects reduced motion', () => {
  assert.ok(
    productScript.includes('prefers-reduced-motion: reduce')
  );
});

test('gallery pauses inactive video content', () => {
  assert.ok(productScript.includes('pauseInactiveVideos'));
  assert.ok(productScript.includes('video.pause()'));
});

test('product JavaScript is loaded only on product pages', () => {
  assert.match(
    layout,
    /request\.page_type == 'product'[\s\S]*?relax-product\.js/
  );
});

const variantPicker = read('snippets/variant-picker.liquid');
const productForm = read('snippets/product-form.liquid');

test('variant picker uses contextual Shopify option values', () => {
  assert.ok(variantPicker.includes('product.options_with_values'));
  assert.ok(variantPicker.includes('value.id'));
  assert.ok(variantPicker.includes('option_values='));
});

test('variant picker avoids complete variant serialization', () => {
  assert.ok(!variantPicker.includes('product.variants'));
});

test('variant selection provides native navigation links', () => {
  assert.ok(variantPicker.includes('href="{{ option_url | escape }}"'));
});

test('product purchase form uses native Shopify submission', () => {
  assert.ok(productForm.includes("form 'product', product"));
  assert.ok(productForm.includes('name="id"'));
  assert.ok(productForm.includes('name="quantity"'));
});

test('product purchase form respects variant availability', () => {
  assert.ok(productForm.includes('variant.available'));
  assert.ok(productForm.includes('unless can_purchase'));
  assert.ok(productForm.includes('disabled'));
});

test('product purchase form respects quantity rules', () => {
  assert.ok(productForm.includes('variant.quantity_rule.min'));
  assert.ok(productForm.includes('variant.quantity_rule.max'));
  assert.ok(productForm.includes('variant.quantity_rule.increment'));
});

test('required selling plans are not submitted as standard purchases', () => {
  assert.ok(productForm.includes('variant.requires_selling_plan'));
});

test('variant enhancement requests server-rendered product state', () => {
  assert.ok(productScript.includes('section_id'));
  assert.ok(productScript.includes('this.replaceWith(incoming)'));
});

test('variant enhancement prevents stale purchase submissions', () => {
  assert.ok(productScript.includes('button.disabled = true'));
  assert.ok(productScript.includes('variantField.disabled = true'));
});

test('variant enhancement falls back to native product navigation', () => {
  assert.ok(
    productScript.includes('window.location.assign(destination.href)')
  );
});
