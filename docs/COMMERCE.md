# RELAX Commerce

## Project Information

- Project: RELAX
- Module: RELAX Commerce
- Author: Brett Zierath
- Milestone: 004
- Development baseline: v0.3.0
- Target release: v0.4.0
- Status: In development

## 1. Purpose

RELAX Commerce provides a reusable Shopify-native
purchase experience for physical and digital products.

Commerce remains independent of Cinema, Reviews,
Licensing, Stream and external services.

## 2. Implementation Principles

- Shopify remains the authoritative commerce engine.
- Server-rendered content is the initial source of truth.
- Native purchase forms remain functional without JavaScript.
- JavaScript progressively enhances the purchase experience.
- Commerce must not require an independent production server.
- No third-party storefront runtime dependencies.
- Use existing Canvas tokens and Global translations.
- Support Coast, Tide and responsive layouts.
- Preserve accessibility and reduced-motion requirements.

## 3. Product Architecture

The standard product template supports:

- Product title.
- Product description.
- Native Shopify product media.
- Product and variant pricing.
- Compare-at prices.
- Product options and variant selection.
- Product and variant availability.
- Quantity selection and applicable quantity rules.
- Native product purchase form.
- Optional accelerated checkout.
- Merchant-configurable content.
- Shopify app block compatibility.

Film-specific presentation is implemented by Cinema.

## 4. Variant Selection

Use contextual Shopify product option values rather
than depending on a complete variant array.

Variant selection should support granular option
selection URLs and server-rendered variant state.

The interface must handle:

- Single-variant products.
- Products with multiple option groups.
- Available variants.
- Sold-out variants.
- Nonexistent option combinations.
- Variant-specific prices and imagery.
- Direct variant URLs.
- Relevant quantity rules.
- High-variant product architecture.

Option selection must never leave a stale variant ID
in an enabled purchase form.

Actual high-variant catalog compatibility requires
dedicated validation before production release.

Combined listings and selling-plan integrations
require separate compatibility assessment.

## 5. Pricing

Shopify remains responsible for authoritative prices,
discounts and checkout calculations.

Use the existing money snippet for localized
server-rendered monetary presentation.

Support:

- Standard product prices.
- Variant-specific prices.
- Compare-at prices where valid.
- Products with varying prices.
- Cart discounts and line-item pricing.

Do not derive authoritative prices from client-side
assumptions.

Live multi-currency acceptance remains deferred to
Milestone 008.

## 6. Availability

Distinguish available, sold-out and nonexistent
variant selections.

Purchasing must be disabled when the selected
configuration cannot be purchased.

Inventory remains managed by Shopify.

Cart responses must be handled even when inventory
changes after the product page is rendered.

## 7. Product Forms

Use native Shopify product forms.

Forms include the resolved variant identifier,
quantity and applicable product properties.

Progressive enhancements may submit the form
through Shopify's supported Ajax Cart API.

Prevent duplicate submissions while a request is
pending.

Display accessible error and success feedback.

If an add-to-cart request has an uncertain outcome,
refresh authoritative cart state before another
mutation is attempted.

## 8. Cart Architecture

Shopify maintains the authoritative cart session.

RELAX provides:

- Header cart indicator.
- AJAX cart drawer.
- Full cart page.
- Line-item quantity updates.
- Line-item removal.
- Empty cart states.
- Cart subtotal and discount presentation.
- Checkout handoff.
- Accessible mutation feedback.

Cart updates should identify individual lines
rather than treating variant IDs as unique cart lines.

Use server-rendered sections where appropriate to
maintain consistent cart presentation.

The full cart page remains available without
JavaScript.

## 9. Accelerated Checkout

Use Shopify-provided accelerated checkout controls
where supported and merchant-enabled.

Do not implement custom payment processing.

The theme must remain functional when accelerated
checkout is unavailable.

## 10. Physical and Digital Products

Both product types use the standard commerce engine.

Shopify and approved integrations determine:

- Shipping requirements.
- Fulfillment.
- Digital delivery.
- Checkout behavior.
- Order processing.

RELAX must not assume products are physical or digital
based on product titles, SKU formats or collection names.

Actual digital fulfillment validation requires the
merchant's configured delivery integration.

## 11. Product Recommendations

Use Shopify-native product recommendation facilities.

Recommendations must not block product rendering
or purchasing if unavailable.

Render recommendations using reusable product cards.

## 12. Planned Assets

- assets/relax-commerce.css
- assets/relax-product.js
- assets/relax-cart.js
- sections/main-product.liquid
- sections/main-cart.liquid
- sections/cart-drawer.liquid
- templates/product.json
- templates/cart.json

Additional snippets and sections will be introduced
as implementation requirements become clear.

## 13. Implementation Phases

### Phase A - Product Experience

- [ ] Responsive product template
- [ ] Product media presentation
- [ ] Contextual option and variant selection
- [ ] Dynamic pricing
- [ ] Product availability states
- [ ] Quantity controls

### Phase B - Purchase Forms

- [ ] Native Shopify product form
- [ ] Progressive AJAX add-to-cart
- [ ] Pending and error states
- [ ] Accelerated checkout controls

### Phase C - Cart Experience

- [ ] Header cart indicator
- [ ] Accessible cart drawer
- [ ] Full cart page
- [ ] Quantity updates
- [ ] Item removal
- [ ] Discount presentation
- [ ] Empty cart state
- [ ] Checkout handoff

### Phase D - Compatibility and Validation

- [ ] Native product recommendations
- [ ] Shopify app block compatibility
- [ ] Physical product presentation
- [ ] Digital product presentation
- [ ] Desktop and mobile validation
- [ ] Coast and Tide validation
- [ ] Keyboard and accessibility validation
- [ ] Native non-JavaScript purchase validation
- [ ] Automated regression testing
- [ ] Pull request and CI validation
- [ ] Release v0.4.0

## 14. Acceptance Criteria

- A valid product variant can be added to the cart.
- Invalid selections cannot be submitted.
- Variant price and availability remain synchronized.
- Quantity controls respect applicable product rules.
- Cart updates do not create unintended duplicate items.
- Existing cart lines remain distinguishable.
- Empty cart states display correctly.
- Shopify checkout is reached through supported controls.
- Native purchase and cart fallbacks work without JavaScript.
- Optional integrations do not block standard purchases.
- No real payment or production order is required for testing.
- Production fulfillment validation remains a separate task.

## 15. Development Test Catalog

Use representative test products covering:

- A single-variant physical product.
- A multi-variant physical product.
- A digital product.
- A sold-out product.
- A product with mixed variant availability.
- A discounted product.
- Distinct cart lines sharing a variant ID.

Add high-variant and applicable quantity-rule fixtures
when supported by the development catalog.

All testing remains within the RELAX development store.

## 16. References

- https://shopify.dev/docs/storefronts/themes/product-merchandising/variants/support-high-variant-products
- https://shopify.dev/docs/api/ajax
- https://shopify.dev/docs/storefronts/themes/pricing-payments/accelerated-checkout
