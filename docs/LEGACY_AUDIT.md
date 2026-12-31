# RELAX - Legacy Theme Source Audit

Audit date: 2026-12-31
Target: NatureRelaxation.com
Method: Local theme export and product CSV analysis

## Theme Inventory

- Total files: 277
- Liquid files: 196
- JavaScript files: 39
- Snippets: 104
- Assets: 79
- Sections: 43
- Templates: 39
- Locales: 8

## Legacy Dependencies

The existing theme contains jQuery, Bootstrap, Timber,
Font Awesome, Slick, bxSlider, Fancybox, Isotope,
Selectize, Typeahead, Toastr and other legacy plugins.

RELAX will replace required functionality using native
browser capabilities and Shopify platform functionality
where practical.

The presence of a dependency in the source does not
prove that it loads on every storefront page.

## Video Integration

The product-hero.liquid section uses the first available
variant SKU as a YouTube video identifier.

The hero uses an autoplaying, muted, looping iframe.
A hardcoded fallback video is present.

The product-single-action.liquid snippet uses the
second variant SKU to construct a Watch on Demand URL.

These integrations depend on SKU values, variant
availability and variant positions.

## Product Catalog

- CSV rows: 2394
- Unique product handles: 276
- Populated SKU entries: 481
- Unique SKU values: 474
- Potential YouTube ID entries: 244
- Products with candidate YouTube IDs: 244
- Products with multiple candidate IDs: 0
- Unique candidate YouTube IDs: 243
- Products without candidate IDs: 32

Candidate identifiers require validation before migration.

## Video Modernization Strategy

Use dedicated product-level metafields for video
identifiers and streaming destination URLs.

Preserve original SKU values.

Validate all legacy streaming identifiers and video
associations before migration.

Replace unnecessary eager iframe loading with
poster-driven, on-demand playback.

Provide configurable autoplay behavior that respects
accessibility and reduced motion preferences.

## Licensing

The existing licensing page uses Shopify's native
contact form.

Existing fields include name, email, budget, license
duration and content requirements.

Preserve these capabilities while adding structured
commercial lead qualification and optional product
context.

An independent form backend is not required for the
initial implementation.

## Reviews

Explicit Yotpo integration exists in
product-single-yotpo.liquid.

Historical review migration requires an authorized export
and a compatible review storage and submission solution.

## Limitations

This audit does not include a complete inspection of
installed Shopify applications, merchant administration,
customer data or live platform settings.

The legacy export and catalog remain private and
excluded from public source control.

Production verification will be completed when
authorized access becomes available.
