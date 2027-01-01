# RELAX Development Catalog

## Purpose

The RELAX development catalog provides repeatable product
fixtures for automated and manual storefront validation.

These products are fictional and must remain in the
dedicated Shopify development store.

## Standard Product

- Title: RELAX Test Product — 001
- Vendor: RELAX Studios
- Product type: Digital Film
- Category: Appropriate Shopify digital video category
- Collection: RELAX Test Collection
- Tags: relax-test, nature, ocean, digital
- Price: $19.99
- Compare-at price: $29.99
- SKU: RELAX-TEST-001
- Inventory: 100
- Requires shipping: No

## Standard Description

Experience the tranquility of the natural world with RELAX.

This immersive nature film showcases peaceful ocean landscapes,
pristine coastlines, and the soothing beauty of our planet.

### Product Highlights

- Stunning nature cinematography
- High-definition and ultra-high-definition viewing options
- Peaceful ambient soundscapes
- Suitable for home relaxation and wellness environments

### Technical Specifications

- Resolution: 1080p / 4K UHD
- Duration: 60 minutes
- Aspect ratio: 16:9
- Format: MP4
- Delivery: Digital download

This is a demonstration product intended exclusively for
RELAX theme development and testing.

These specifications are fictional test data.

## Standard Media Assets

| Filename | Alt text |
|----------|----------|
| relax-test-01.png | Turquoise ocean and tropical coastline |
| relax-test-02.png | Waterfall surrounded by lush green forest |
| relax-test-03.png | Vibrant sunset over the ocean |

All three original placeholder images use a 16:9 aspect ratio.

Upload the images in numerical order.

The images are development fixtures and should not be committed
to the production theme's runtime assets directory.

## Category Metafields

Populate available Shopify category metafields where applicable.

Suggested development values:

- Genre: Documentary
- Language: English
- Audience: All ages
- Media format: Digital

Available attributes depend on Shopify's product taxonomy.

## RELAX Product Metafields

| Namespace and key | Type | Test value |
|-------------------|------|------------|
| relax.duration_minutes | Integer | 60 |
| relax.resolution | List of single-line text | 1080p, 4K UHD |
| relax.locations | List of single-line text | Hawaii, Pacific Ocean |
| relax.audio_type | List of single-line text | Natural Ambience, Relaxing Music |
| relax.film_style | Single-line text | Cinematic Relaxation |
| relax.licensing_enabled | Boolean | True |
| relax.preview_video | URL | Empty until video testing |
| relax.preview_poster | File reference (image) | relax-test-01.png |

These definitions are provisional Cinema and Licensing
fixtures. Their final rendering contract will be established
during the corresponding milestones.

Each list value must be entered as a separate entry.

## Variant Fixture

Options:

- Resolution: 1080p, 4K UHD
- Edition: Standard, Extended

| Resolution | Edition | Price | Compare-at | Inventory |
|------------|---------|-------|------------|-----------|
| 1080p | Standard | $19.99 | $29.99 | 100 |
| 1080p | Extended | $24.99 | None | 25 |
| 4K UHD | Standard | $29.99 | $39.99 | 50 |
| 4K UHD | Extended | $39.99 | None | 0 |

Enable inventory tracking and disable continued selling
when out of stock.

Use unique variant SKUs.

Assign distinct gallery images to available variants.

## Recommended Fixtures

| Product | Purpose |
|---------|---------|
| RELAX Test Product — 001 | Standard product |
| RELAX Test Product — 002 | Multiple variants |
| RELAX Test Product — 003 | Sold-out product |
| RELAX Test Product — 004 | Video and multimedia |
| RELAX Test Product — 005 | Missing optional data |
| RELAX Test Product — 006 | Physical product requiring shipping |

Create additional fixtures as required.

## Validation Coverage

- Product gallery and thumbnail navigation
- Variant selection and availability
- Native product forms
- Dynamic pricing
- Discount presentation
- AJAX cart updates
- Native cart fallback
- Product recommendations
- Product delivery information
- Coast and Tide appearances
- Responsive layouts
- Missing optional product information

## Development Restrictions

Do not copy development products into the production store.

Do not include private merchant information, real payment
credentials, or customer data in repository fixtures.

Live payment processing, actual digital fulfillment, video
playback and installed-app compatibility require separate
validation.
