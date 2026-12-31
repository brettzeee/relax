# RELAX - Accessibility and Inclusive Design Standards

## 1. Project Information

- Project: RELAX
- Author: Brett Zierath
- Standard Version: 0.1
- Status: Pre-Alpha

## 2. Objective

RELAX aims to provide an inclusive ecommerce
experience regardless of a customer's physical
abilities, language, device or interaction method.

Accessibility is a foundational engineering
requirement rather than a post-development task.

## 3. Conformance Target

RELAX targets Web Content Accessibility
Guidelines (WCAG) 2.2 Level AA.

Reference:

https://www.w3.org/TR/WCAG22/

Conformance must be evaluated through automated
and manual testing.

Automated testing alone cannot establish
complete accessibility conformance.

## 4. Accessibility Principles

RELAX follows the four accessibility principles:

- Perceivable.
- Operable.
- Understandable.
- Robust.

All supported appearance modes and applicable
storefront templates must be evaluated.

## 5. Semantic HTML

Use semantic HTML elements appropriate to
their intended purpose.

Requirements:

- Meaningful document title.
- Correct document language.
- Correct text direction.
- Header landmark.
- Navigation landmark.
- Main content landmark.
- Footer landmark.
- Meaningful page-level heading.
- Logical heading hierarchy.
- Semantic lists.
- Native buttons for actions.
- Native links for navigation.

Prefer native HTML functionality over custom
ARIA implementations wherever practical.

## 6. Keyboard Accessibility

Essential storefront functionality must be
operable using a keyboard.

Requirements:

- Logical focus order.
- Visible focus indicators.
- Skip-to-content link.
- Keyboard-accessible navigation.
- Keyboard-accessible product selection.
- Keyboard-accessible forms.
- Keyboard-accessible cart controls.
- Keyboard-accessible video controls.
- Escape handling for applicable overlays.
- Focus restoration following dialog dismissal.
- No unintended keyboard traps.

Do not remove default focus indicators without
providing an accessible replacement.

Avoid positive tabindex values.

## 7. Color and Contrast

Minimum WCAG AA contrast targets:

| Element | Contrast ratio |
|---|---|
| Normal text | 4.5:1 |
| Large text | 3:1 |
| Applicable UI component boundaries | 3:1 |
| Applicable meaningful graphics | 3:1 |

Evaluate text and controls in their actual
rendered state and background context.

Both Coast and Tide must be evaluated.

Do not use color alone to communicate:

- Errors.
- Warnings.
- Availability.
- Selection.
- Success.
- Required fields.
- Product status.

Decorative palette values must not be assumed
appropriate for functional text.

## 8. Typography and Readability

- Use readable default text sizes.
- Support browser zoom.
- Support customer font scaling.
- Maintain comfortable line spacing.
- Avoid long uninterrupted text blocks.
- Maintain meaningful visual hierarchy.
- Do not rely on text embedded in images.
- Accommodate longer translated text.
- Avoid unnecessary uppercase text.

Text must remain readable when customer
accessibility preferences are applied.

## 9. Responsive Reflow

Storefront content must adapt to different
viewport sizes and browser zoom levels.

Requirements:

- Support compact mobile layouts.
- Evaluate reflow at 320 CSS pixels.
- Evaluate text resizing to 200 percent.
- Avoid unintended horizontal scrolling.
- Prevent clipped text.
- Prevent overlapping controls.
- Avoid fixed elements obstructing content.
- Preserve access to essential actions.

Content requiring a genuinely two-dimensional
layout may use appropriate scrolling behavior.

## 10. Touch and Pointer Interaction

- Aim for 44px touch targets for principal controls.
- Meet applicable WCAG 2.2 AA target-size criteria.
- Maintain spacing between adjacent controls.
- Avoid hover-only essential functionality.
- Avoid precision-dependent interactions.
- Provide alternatives to gesture-only actions.
- Avoid unnecessary drag-only controls.

Interactive components must accommodate touch,
mouse, keyboard and assistive technologies.

## 11. Navigation

Desktop and mobile navigation must provide:

- Meaningful accessible names.
- Logical keyboard navigation.
- Clear expanded and collapsed states.
- Accessible submenu controls.
- Predictable focus movement.
- Escape behavior where appropriate.
- Clear active navigation indicators.

Mobile navigation drawers must manage focus
appropriately when opened and closed.

Do not require pointer hover to access
essential navigation destinations.

## 12. Dialogs and Drawers

Applicable components include:

- Mobile navigation.
- Search overlay.
- Cart drawer.
- Quick-view dialog.
- Video theater mode.
- Localization selector.
- Collection filter drawer.

Requirements:

- Accessible dialog name.
- Appropriate dialog semantics.
- Predictable initial focus.
- Focus containment for modal dialogs.
- Escape handling where appropriate.
- Visible close control.
- Focus restoration after dismissal.
- Prevent interaction with obscured content
  when the dialog is modal.

Prefer native dialog functionality where suitable.

## 13. Forms

Applicable forms include:

- Product forms.
- Contact forms.
- Licensing inquiries.
- Newsletter forms.
- Review submissions.
- Search forms.
- Localization forms.

Requirements:

- Persistent visible field labels.
- Correct input types.
- Appropriate autocomplete attributes.
- Accessible field grouping.
- Clear required-field indicators.
- Accessible error messages.
- Programmatic error associations.
- Meaningful submission feedback.
- Preserve entered values following errors.
- Avoid unnecessary required fields.

Placeholder text is not a substitute for a label.

Guided forms must communicate the current step
and support returning to previous steps.

## 14. Commerce Accessibility

Customers must be able to:

- Understand product pricing.
- Identify available variants.
- Change product options.
- Understand availability.
- Add products to the cart.
- Update quantities.
- Remove products.
- Navigate to Shopify checkout.

Dynamic updates must communicate meaningful
changes to assistive technologies.

Do not communicate sold-out or selected states
using color alone.

Shopify remains responsible for the hosted
checkout experience.

## 15. Status Announcements

Provide appropriate accessible announcements
for significant dynamic updates.

Examples:

- Product added to cart.
- Cart quantity changed.
- Product unavailable.
- Variant price updated.
- Search results returned.
- Collection filters updated.
- Licensing inquiry submitted successfully.
- Form submission failed.

Use live regions appropriately.

Avoid excessive announcements during routine
interface activity.

Do not announce success until confirmed.

## 16. Image Accessibility

- Provide meaningful alternative text for
  informative images.
- Use empty alternative text for purely
  decorative images.
- Preserve merchant-provided alternative text.
- Avoid duplicating adjacent text unnecessarily.
- Ensure linked images have accessible purpose.
- Avoid filenames as alternative text.

Cinematic imagery must not be the sole source
of essential product information.

## 17. Video and Multimedia

RELAX Cinema must provide:

- Meaningful video titles.
- Accessible playback controls.
- Keyboard-compatible player interaction.
- Clearly identified play and pause actions.
- Accessible poster buttons.
- Appropriate fullscreen controls.
- Graceful playback failure states.
- No uncontrolled audio playback.

Provide captions, transcripts, audio descriptions
or other media alternatives where applicable.

The merchant must provide appropriate accessible
media assets when required.

Third-party player accessibility limitations
must be documented and evaluated.

Moving content must provide appropriate pause,
stop or hide functionality where required.

## 18. Reduced Motion

Honor the prefers-reduced-motion media query.

Reduced-motion behavior should minimize:

- Parallax.
- Decorative entrance effects.
- Smooth scrolling.
- Animated transitions.
- Non-essential background video.
- Continuous decorative movement.

No essential information or functionality may
depend on animation.

Avoid flashing content that could violate
applicable accessibility requirements.

## 19. Appearance Accessibility

All supported appearance modes must be usable:

- Light.
- Dark.
- System.

Requirements:

- Accessible appearance selector.
- Meaningful selected state.
- Valid contrast in both palettes.
- Visible focus in both palettes.
- Readable form fields.
- Readable disabled-state presentation.
- Compatibility with browser color preferences.

Evaluate forced-colors mode where supported.

Do not assume appearance inversion produces
an accessible dark color scheme.

## 20. Internationalization

Internationalization is part of inclusive design.

Requirements:

- Translatable storefront interface strings.
- Translatable accessibility labels.
- Translatable validation messages.
- Translatable theme editor settings.
- Appropriate document language.
- Localized number and currency formatting.
- Locale-aware navigation routes.
- Configurable country selection.
- Configurable language selection.

Avoid hardcoded English strings in reusable
customer-facing components.

Do not assume all languages use the same
word lengths, punctuation or writing systems.

## 21. RTL Support

Use logical CSS properties wherever practical.

Evaluate:

- Header and navigation.
- Breadcrumbs.
- Cart drawer.
- Filter drawer.
- Forms.
- Product cards.
- Product galleries.
- Buttons and icons.
- Text alignment.
- Pagination.
- Dialogs.
- Licensing form progression.

Directional controls should mirror when
appropriate to their meaning.

Do not mirror logos, photography, media content
or universally recognized non-directional icons.

Handle mixed-direction text and numeric
content appropriately.

## 22. Localization Testing

Initial test scenarios:

- English left-to-right locale.
- A supported non-English left-to-right locale.
- Arabic or Hebrew right-to-left locale.
- Long translated interface strings.
- Localized currency presentation.
- Mixed-direction product titles.
- Locale-aware internal navigation.

Availability of actual storefront locales
depends on merchant configuration.

## 23. Screen Reader Testing

Planned manual testing environments:

| Platform | Assistive technology |
|---|---|
| Windows | NVDA with Chrome or Firefox |
| macOS | VoiceOver with Safari |
| iOS | VoiceOver with Safari |
| Android | TalkBack with Chrome |

Additional testing environments may be
introduced when available.

Testing must verify meaningful interaction,
not merely the absence of automated errors.

## 24. Automated Testing

Planned tools:

- axe-core.
- Lighthouse accessibility audits.
- Playwright accessibility regression tests.
- Shopify Theme Check.
- Browser accessibility inspection.

Automated testing should identify regressions
in supported templates and components.

Automated tests supplement manual evaluation.

## 25. Manual Accessibility Checklist

For each representative template:

- [ ] Verify meaningful heading structure.
- [ ] Verify appropriate landmarks.
- [ ] Verify document language.
- [ ] Verify keyboard navigation.
- [ ] Verify visible focus.
- [ ] Verify accessible control names.
- [ ] Verify modal focus behavior.
- [ ] Verify screen reader announcements.
- [ ] Verify form labels and error handling.
- [ ] Verify image alternatives.
- [ ] Verify color contrast.
- [ ] Verify browser zoom and reflow.
- [ ] Verify mobile touch interaction.
- [ ] Verify reduced-motion behavior.
- [ ] Verify Coast appearance.
- [ ] Verify Tide appearance.
- [ ] Verify RTL where applicable.

## 26. Merchant Responsibility

RELAX supplies accessible theme foundations
and merchant-configurable components.

Merchant content can affect accessibility.

Examples:

- Missing image alternative text.
- Inaccessible color customizations.
- Uncaptioned media requiring captions.
- Poor heading structure in rich text.
- Third-party app accessibility deficiencies.

Where practical, theme settings should
encourage accessible configuration.

Accessibility claims must reflect the actual
configured storefront rather than only the
unconfigured theme.

## 27. Release Acceptance

Before production release:

- Resolve known release-blocking issues.
- Complete automated accessibility checks.
- Complete applicable keyboard tests.
- Complete representative screen reader tests.
- Validate both appearance palettes.
- Validate responsive reflow.
- Validate reduced-motion behavior.
- Validate available localization modes.
- Document unresolved third-party limitations.

Any remaining limitations must be documented.

Do not claim WCAG conformance without
sufficient supporting evaluation.
