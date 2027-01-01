# RELAX Cinema

Target release: v0.5.0
Milestone: 005

## Objective

Create an immersive, performance-first media commerce
experience for Shopify Online Store 2.0.

NatureRelaxation.com is the flagship implementation.
RELAX Cinema must remain reusable across other catalogs.

## Architectural Principles

- Native Shopify media takes precedence where appropriate.
- External video players load only when required.
- Existing product and purchasing functionality is preserved.
- Media presentation must support Coast and Tide.
- Accessibility and reduced motion are foundational.
- No third-party storefront runtime libraries.
- No independent production application server.

## Legacy Compatibility

The existing NatureRelaxation storefront uses product SKUs
to associate products with YouTube videos.

RELAX must support a controlled migration away from this
legacy convention without losing existing associations.

The final provider precedence and SKU validation rules
will be documented before implementation.

## Development Fixture

A 12-second silent H.264 MP4 preview is available for
development testing.

- Resolution: 1280 x 720
- Frame rate: 24 FPS
- Duration: 12 seconds
- Aspect ratio: 16:9

The fixture is stored separately from theme runtime assets
and should be uploaded to the development product catalog.

## Planned Components

- Media source resolution
- Legacy SKU compatibility
- Deferred video facade
- Cinematic product template
- Film metadata and specifications
- Cinematic product cards
- Configurable hero sections
- Featured film collections
- Editorial content sections
- Theater mode

## Validation Requirements

- Native Shopify video playback
- YouTube and Vimeo embed compatibility
- Deferred media requests
- Keyboard accessibility
- Responsive media sizing
- Reduced-motion behavior
- Missing and invalid media fallbacks
- Product and cart regression testing
- Coast and Tide compatibility
- RTL presentation
- Storefront performance

## YouTube Catalog Compatibility

NatureRelaxation's established YouTube associations
are retained as a first-class Cinema feature.

The first product variant SKU represents the legacy
product-level YouTube identifier.

Selected variant changes must not alter this association.

### YouTube Source Precedence

1. Explicit supported YouTube preview metafield URL.
2. Native Shopify YouTube external media association.
3. Validated first variant SKU, when legacy mode is enabled.

Unsupported explicit preview URLs fail closed.

The legacy SKU feature is disabled by default and can be
enabled once per product template.

Original inventory SKUs are never modified by RELAX.

### Deferred Playback

The initial video facade uses Shopify-hosted poster imagery.

No YouTube iframe or remote thumbnail is requested before
customer activation.

Playback uses YouTube privacy-enhanced embeds.

A direct YouTube link provides a fallback when JavaScript
is unavailable or embedding fails.

Native uploaded videos remain supported by Commerce.

Vimeo and other preview sources require subsequent
provider-specific implementation.

Store privacy requirements and external provider behavior
remain subject to final integration validation.

## Film Specifications and Cinematic Product Templates

The film specifications section reads typed product data
from the existing relax metafield namespace.

Supported presentation fields:

- duration_minutes
- resolution
- locations
- audio_type
- film_style

Missing or incorrectly typed fields must not introduce
fabricated product information or empty specification panels.

The licensing_enabled metafield remains reserved for RELAX
Licensing.

The standard product template includes optional Cinema
sections that render only when applicable data exists.

The alternate product.cinema.json template enables a
wider video presentation while retaining Commerce purchasing
and Discover recommendation functionality.

Legacy SKU compatibility remains merchant-configurable
on both templates.

## Cinematic Product Cards

RELAX Cinema provides a reusable film-specific product card
and configurable Featured Film Collection section.

### Card capabilities

- Responsive 16:9 artwork.
- Optional preview poster metafield.
- Featured product image fallback.
- Typed duration and resolution metadata.
- Native Shopify pricing and availability.
- Coast and Tide appearance compatibility.
- Responsive layout and RTL support.
- Reduced-motion-aware image transitions.

### Merchant configuration

Add a Featured Film Collection section using the Shopify
theme editor and select an existing product collection.

Merchants may configure the section heading, number of
films displayed and collection navigation link.

Unconfigured sections are hidden from customers.

### Performance constraints

Film cards must not instantiate video players, fetch
YouTube thumbnails or download third-party player scripts.

Playback remains a deliberate customer action on the
associated product page.

Standard RELAX Discover product cards remain available
for general merchandise.

## Catalog Presentation

RELAX provides three merchant-configurable catalog
presentation modes under Theme settings > Catalog.

| Mode | Behavior |
| --- | --- |
| Standard | Uses RELAX Discover product cards. |
| Cinema | Uses cinematic cards for all catalog products. |
| Automatic | Uses cinematic cards for products assigned to the cinema template. |

Standard remains the theme default.

Collection pages, full search results and product
recommendations share the centralized product-card
rendering interface.

Non-product search results retain their existing
presentation.

Featured Film Collection sections always use cinematic
cards regardless of the global catalog preference.

Cinema card selection does not depend on legacy SKUs.

Both card types use native Shopify currency formatting.
No additional storefront runtime dependencies or video
players are introduced by catalog presentation.

## Cinematic Video Hero

The Cinematic Video Hero is an optional merchant-configurable
section available through the Shopify theme editor.

### Media modes

- Responsive static imagery.
- Deferred YouTube playback.
- Deferred Shopify-hosted video playback.

### Merchant configuration

- Desktop and mobile poster images.
- Compact, medium, large and full viewport layouts.
- Start, center and end content alignment.
- Adjustable image overlay opacity.
- Heading and rich text description.
- Two configurable external or internal navigation links.
- Optional customer-activated video playback.

### Playback architecture

The hero shares the existing relax-video-preview custom
element used by product Cinema previews.

Only one RELAX Cinema player may remain active at a time.

YouTube embeds use the privacy-enhanced playback domain.

Shopify-hosted video markup remains inside an inert template
until playback is activated.

Closing playback removes the player and restores the hero
content and activation control.

No third-party player libraries are required.

### Performance

Hero artwork uses responsive Shopify CDN images.

The first template section receives eager image loading
and high fetch priority. Later hero sections are lazy-loaded.

Video playback remains customer initiated.

Static imagery and navigation remain available when
JavaScript is disabled.

## Deferred Cinema Enhancements

The initial Cinema release retains native YouTube controls
and browser-provided native video controls.

Advanced custom playback interfaces are deferred until
Milestone 008.

Any future YouTube customization must preserve required
player functionality, branding and accessibility.

Cinematic metadata overlays must remain optional.
Product presentation must not assume a fixed number
or structure of Shopify product variants.

Existing merchant product variants and SKUs must be
preserved unless an explicitly approved migration is
performed.
