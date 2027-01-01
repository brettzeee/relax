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
