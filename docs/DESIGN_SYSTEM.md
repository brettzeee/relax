# RELAX - Design System

## 1. Project Information

- Project: RELAX
- Module: RELAX Canvas
- Author: Brett Zierath
- Design System Version: 0.1
- Status: Proposed Foundation

## 2. Design Philosophy

RELAX creates a calm, refined and immersive
shopping experience.

The interface should complement the merchant's
content rather than compete with it.

Design principles:

- Simplicity.
- Clarity.
- Generous whitespace.
- Natural visual hierarchy.
- Accessible interactions.
- Consistent components.
- Restrained animation.
- Content-first presentation.
- Mobile-first responsiveness.

## 3. Appearance Presets

### 3.1 Coast

Coast is the default light appearance.

Inspired by warm sand, sea glass, driftwood,
tropical water and natural sunlight.

| Color | Hex | Intended role |
|---|---|---|
| Sea Foam | #F8F5EE | Primary background |
| Sand | #E9DFCD | Secondary background |
| Sea Glass | #8EB8AC | Decorative accent |
| Lagoon | #316F73 | Primary action |
| Driftwood | #A68B70 | Decorative warm accent |
| Deep Ocean | #233D43 | Primary text |
| White | #FFFFFF | Elevated surfaces |

### 3.2 Tide

Tide is the default dark appearance.

Inspired by deep ocean water, moonlit coastlines
and bioluminescence.

| Color | Hex | Intended role |
|---|---|---|
| Midnight | #0C151B | Primary background |
| Deep Tide | #14242D | Elevated surfaces |
| Slate | #223640 | Secondary surfaces |
| Moonlight | #E2ECEC | Primary text |
| Bioluminescence | #74C6BB | Primary action |
| Champagne | #C5A574 | Decorative warm accent |

These palettes are initial visual defaults.

All functional foreground and background
combinations must pass applicable contrast tests.

Decorative colors are not automatically suitable
for small text or interactive controls.

## 4. Semantic Design Tokens

Components must reference semantic tokens
rather than hardcoded palette values.

Planned color tokens:

    --color-background
    --color-surface
    --color-surface-secondary
    --color-surface-elevated
    --color-text
    --color-text-muted
    --color-border
    --color-accent
    --color-accent-contrast
    --color-accent-hover
    --color-link
    --color-focus
    --color-success
    --color-warning
    --color-error
    --color-overlay

Appearance presets provide values for these tokens.

Component styles consume the tokens without
requiring separate light and dark implementations.

Interactive and status tokens must be validated
independently for each appearance preset.

## 5. Typography

Typography should be sophisticated, comfortable
to read and internationally adaptable.

Use merchant-configurable Shopify fonts where
available.

Prefer system font stacks as performant defaults.

Avoid unnecessary externally hosted font requests.

### Initial Type Scale

| Token | Default size |
|---|---|
| xs | 12px |
| sm | 14px |
| base | 16px |
| lg | 18px |
| xl | 20px |
| 2xl | 24px |
| 3xl | 30px |
| 4xl | 36px |
| 5xl | 48px |
| 6xl | 64px |

Implementation should use rem units and
appropriate responsive scaling.

Recommended line heights:

- Headings: 1.15 to 1.3.
- Body: 1.5 to 1.7.
- Captions: 1.4 to 1.5.

Do not prevent customer browser font scaling.

Avoid excessively long line lengths.

Use fluid typography for large headings
where appropriate.

Final font selections remain configurable.

## 6. Spacing System

RELAX uses a consistent spacing scale based
on a four-pixel design increment.

| Token | Default size |
|---|---|
| space-0 | 0px |
| space-1 | 4px |
| space-2 | 8px |
| space-3 | 12px |
| space-4 | 16px |
| space-5 | 20px |
| space-6 | 24px |
| space-8 | 32px |
| space-10 | 40px |
| space-12 | 48px |
| space-16 | 64px |
| space-20 | 80px |
| space-24 | 96px |
| space-32 | 128px |

Prefer generous section spacing and restrained
component padding.

Spacing may adapt responsively.

Avoid arbitrary spacing values when the design
scale provides an appropriate alternative.

## 7. Responsive Layout

RELAX follows a mobile-first design strategy.

Initial viewport testing targets:

| Width | Target |
|---|---|
| 320px | Compact mobile |
| 375px | Standard mobile |
| 390px | Modern mobile |
| 768px | Tablet |
| 1024px | Small desktop |
| 1440px | Desktop |
| 1920px | Large desktop |
| 2560px | Ultrawide |

These are testing targets, not mandatory
breakpoints.

Introduce layout breakpoints according to
content and component needs.

### Container Widths

Proposed design defaults:

- Reading content: 720px maximum.
- Standard content: 1280px maximum.
- Wide content: 1600px maximum.
- Cinematic presentation: Full bleed where enabled.

Merchants may configure applicable widths.

### Grid Behavior

- Compact mobile: 1 or 2 product columns.
- Larger mobile: 2 product columns where suitable.
- Tablet: 2 or 3 product columns.
- Desktop: 3 or 4 product columns.
- Wide desktop: Configurable additional columns.

Maintain readable titles and usable controls
rather than forcing a fixed column count.

## 8. Border Radius

Initial design scale:

| Token | Default size |
|---|---|
| radius-none | 0px |
| radius-sm | 4px |
| radius-md | 8px |
| radius-lg | 12px |
| radius-xl | 16px |
| radius-full | 9999px |

Use understated rounding.

Avoid excessive pill-shaped components.

## 9. Elevation and Borders

Prefer subtle borders and tonal surface
differences over heavy shadows.

Use elevation only when it communicates
meaningful interface depth.

Examples:

- Navigation overlays.
- Cart drawer.
- Modal dialogs.
- Floating controls.

Dark appearance should use surface contrast
rather than relying on black shadows alone.

## 10. Buttons

### Primary

Used for the principal action.

Examples:

- Add to cart.
- Start membership.
- Request licensing quote.

### Secondary

Used for supporting actions.

Examples:

- Watch preview.
- View collection.
- Learn more.

### Tertiary

Used for lower-emphasis actions, typically
represented by a text link or quiet button.

### Required States

- Default.
- Hover.
- Focus-visible.
- Active.
- Loading.
- Disabled.

Controls must retain accessible names and
clear keyboard focus indicators.

Aim for 44px touch targets for principal
interactive controls.

## 11. Forms

Forms must use:

- Persistent visible labels.
- Appropriate input types.
- Clear required-field indicators.
- Helpful error messages.
- Logical keyboard interaction.
- Accessible group labels.
- Success and failure feedback.

Do not use placeholder text as the only label.

Collect only necessary information.

Guided licensing forms should provide a clear
progress indication and retain entered values
when navigating between steps.

## 12. Header and Navigation

The header must prioritize navigation clarity.

For Nature Relaxation, the principal business
journeys are:

- Shop.
- Stream.
- License.

Navigation labels remain merchant-configurable.

Desktop navigation may use an accessible
mega menu.

Mobile navigation uses an accessible drawer.

Utility actions may include:

- Search.
- Appearance selection.
- Country and language selection.
- Customer account.
- Shopping cart.

## 13. Product Cards

Standard product cards support conventional
physical and digital commerce.

Typical content:

- Product image.
- Product title.
- Price.
- Availability.
- Optional rating.
- Applicable purchase action.

Cinema cards additionally support:

- Widescreen imagery.
- Film duration.
- Resolution.
- Audio information.
- Preview action.
- Streaming destination, where applicable.

Do not display empty or irrelevant metadata.

## 14. Product Detail Pages

Standard product pages prioritize purchase
information, media and variant selection.

Cinema product pages prioritize immersive
media presentation without hiding commerce
controls excessively below the first viewport.

Where applicable, distinguish:

- Purchase.
- Watch through membership.
- Commercial licensing.

Avoid presenting ambiguous or competing
primary actions.

## 15. Video Presentation

Default cinematic aspect ratio: 16:9.

Support other appropriate media aspect ratios.

Requirements:

- Optimized poster imagery.
- Stable media dimensions.
- Clearly labeled play controls.
- Visible pause controls where applicable.
- Optional fullscreen or theater experience.
- Keyboard-accessible player interaction.
- No uncontrolled audio.
- Reduced-motion compatibility.
- Graceful provider failure states.

Do not load external players solely to render
product-grid thumbnails.

## 16. Modular Sections

Planned section families:

- Image hero.
- Video hero.
- Editorial image and text.
- Collection grid.
- Featured product.
- Featured films.
- Featured collection.
- Testimonials.
- Review summary.
- FAQ.
- Licensing introduction.
- Membership introduction.
- Device compatibility.
- Contact form.
- Licensing form.
- Newsletter.
- Rich text.
- App integration.

Sections must remain visually consistent
when reordered in the Shopify theme editor.

## 17. Icons

Use a consistent, restrained icon style.

Prefer lightweight inline SVG icons.

Icons must support inherited color and
appropriate accessible labeling.

Decorative icons should be hidden from
assistive technology.

Do not use icon fonts for essential controls.

## 18. Motion

Proposed motion duration tokens:

| Token | Duration |
|---|---|
| instant | 0ms |
| fast | 120ms |
| normal | 200ms |
| slow | 350ms |

Use motion to communicate state changes.

Avoid gratuitous entrance effects, constant
movement, aggressive parallax and animation
that delays access to content.

Honor prefers-reduced-motion.

## 19. Internationalization

All components must accommodate:

- Translated text.
- Longer labels.
- RTL reading direction.
- Different writing systems.
- Localized prices.
- Locale-aware links.

Avoid layouts that depend on English text
having a fixed length.

Use CSS logical properties.

Directional icons must mirror only when
appropriate to their meaning.

## 20. Accessibility

Target WCAG 2.2 Level AA.

The design system must provide:

- Sufficient text contrast.
- Visible focus indicators.
- Non-color status indicators.
- Logical interaction order.
- Accessible dialogs.
- Responsive content reflow.
- Meaningful control labels.
- Reduced-motion alternatives.

Both Coast and Tide must be evaluated.

Passing visual inspection alone does not
establish accessibility conformance.

## 21. Nature Relaxation Implementation

Nature Relaxation is the flagship RELAX
implementation.

Its presentation emphasizes:

- Nature cinematography.
- Coastal visual tones.
- Immersive film discovery.
- Direct film purchases.
- Streaming memberships.
- Commercial licensing.

RELAX must not hardcode Nature Relaxation
branding into its reusable generic components.

Merchant branding, colors, imagery and
destinations remain configurable.

## 22. Design Acceptance Criteria

A component is accepted when:

1. It functions in Coast and Tide.
2. It adapts to supported viewport widths.
3. It accommodates translated content.
4. It supports RTL where applicable.
5. It provides keyboard-accessible controls.
6. Its contrast has been evaluated.
7. It uses approved design tokens.
8. It avoids unnecessary dependencies.
9. It remains consistent with the RELAX philosophy.

## 23. Open Design Decisions

- Final default heading and body font selections.
- Final component-specific color contrast adjustments.
- Final header dimensions and navigation behavior.
- Product card density settings.
- Merchant-specific Nature Relaxation branding.
- Final section presets.

These will be resolved through implementation
and visual testing rather than assumed final.

## 24. Appearance Preference Decision

RELAX supports exactly two visitor-selectable appearances:

- Coast: Light, coastal and restorative.
- Tide: Dark, cinematic and immersive.

Coast is the initial merchant default.

Visitor preferences persist locally.

Automatic operating system color scheme detection
is intentionally excluded to simplify the experience.

Reduced-motion accessibility preferences remain supported
independently of appearance selection.

The appearance selector uses native radio controls
styled as a compact segmented control.
