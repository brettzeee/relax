# RELAX - Technical Architecture

## 1. Project Information

- Project: RELAX
- Author: Brett Zierath
- Architecture Version: 0.2
- Current Theme Baseline: 0.3.0
- Active Development Milestone: 004 - RELAX Commerce
- Status: Pre-Alpha
- Target Release: 1.0.0

## 2. Architectural Overview

RELAX is an original Shopify Online Store 2.0 theme.

Shopify provides the production infrastructure,
commerce engine, database, content management,
security, checkout and hosting.

RELAX provides the presentation layer and storefront
customer experience.

No independent production backend is required.

## 3. Architectural Principles

1. Native functionality before external dependencies.
2. Server-rendered content before client-side rendering.
3. Progressive enhancement before JavaScript dependence.
4. Configuration before merchant-specific hardcoding.
5. Accessibility by design.
6. Internationalization by design.
7. Performance as a foundational requirement.
8. Explicit module responsibilities.
9. Separation of development and production environments.
10. Backward-compatible migration wherever practical.

## 4. Technology Stack

| Technology | Responsibility |
|---|---|
| Shopify Liquid | Server-side template rendering |
| HTML5 | Semantic document structure |
| CSS | Styling, responsiveness and design tokens |
| Vanilla JavaScript | Interactive storefront behavior |
| Web Components | Encapsulated interactive components |
| JSON | Templates, settings and localization |
| Shopify CLI | Development and theme deployment |
| Theme Check | Static theme validation |
| Node.js | Development tooling |
| npm | Development dependency management |
| Git | Version control |
| GitHub | Repository hosting and continuous integration |
| Playwright | Planned browser regression testing |
| Lighthouse | Planned performance measurement |
| axe-core | Planned accessibility testing |
| Python | Optional local migration utilities |

Node.js and Python are development tools.

Neither runtime is required on the production
Shopify storefront.

## 5. System Architecture

    Customer Browser
           |
           v
    RELAX Presentation Layer
           |
           v
    Shopify Storefront Platform
           |
           +-- Product Catalog
           +-- Collections
           +-- Customer Accounts
           +-- Cart and Checkout
           +-- Shopify Markets
           +-- Metafields and Metaobjects
           +-- Shopify CDN
           +-- App Extensions

    Optional External Services
           |
           +-- Vimeo OTT
           +-- Public Video Providers
           +-- Review Provider
           +-- Customer Support Integration

External services must not prevent the theme's
core commerce functionality from operating.

## 6. Repository Structure

    relax/
    |-- .github/
    |   `-- workflows/
    |-- assets/
    |-- blocks/
    |-- config/
    |-- docs/
    |-- layout/
    |-- locales/
    |-- scripts/
    |-- sections/
    |-- snippets/
    |-- templates/
    |-- tests/
    |-- .gitattributes
    |-- .gitignore
    |-- .theme-check.yml
    |-- .editorconfig
    |-- package.json
    |-- package-lock.json
    |-- README.md
    `-- CHANGELOG.md

This represents the intended repository structure.

Development utilities, tests and documentation
remain separate from production theme assets.

## 7. Shopify Theme Directory Responsibilities

### 7.1 assets/

Production-facing stylesheets, JavaScript,
fonts, icons and static theme resources.

### 7.2 blocks/

Reusable Shopify theme blocks with merchant-
configurable settings and appropriate presets.

### 7.3 config/

Theme settings schema and default theme data.

Private merchant exports and credentials must
never be stored here.

### 7.4 layout/

Top-level Liquid layouts responsible for document
structure, shared assets and section groups.

### 7.5 locales/

Storefront translations and theme editor
translation files.

### 7.6 sections/

Merchant-configurable page sections that render
reusable storefront functionality.

### 7.7 snippets/

Reusable Liquid rendering components and helpers.

Snippets accept explicit inputs wherever practical.

### 7.8 templates/

JSON page templates and applicable Liquid
templates for specialized Shopify routes.

## 8. Module Architecture

RELAX modules are logical architectural boundaries,
not separate applications or hosted services.

### 8.1 RELAX Core

Responsibilities:

- Document layout.
- Theme settings.
- Asset management.
- Shared components.
- Theme editor lifecycle.
- SEO metadata.
- Structured data.
- Common storefront utilities.

Core must not depend on optional Cinema, Stream,
Reviews, Support or Licensing integrations.

### 8.2 RELAX Canvas

Responsibilities:

- CSS design tokens.
- Typography.
- Color systems.
- Coast and Tide presets.
- Responsive layout.
- Accessible interface components.
- Appearance preferences.

Canvas supplies the visual foundation for all
other modules.

### 8.3 RELAX Motion

Responsibilities:

- Lightweight transitions.
- Optional animations.
- Reduced-motion handling.
- Motion configuration.

Motion must never be required for navigation,
commerce or other essential functionality.

### 8.4 RELAX Global

Responsibilities:

- Localization.
- Locale-aware routes.
- Document language.
- Text direction.
- RTL compatibility.
- Native country and language selection.
- Localized monetary presentation.

Global capabilities apply throughout the theme.

### 8.5 RELAX Discover

Responsibilities:

- Header and footer.
- Navigation.
- Mega menus.
- Search.
- Collection browsing.
- Native storefront filters.
- Sorting and pagination.
- Breadcrumbs.

Discover consumes native Shopify catalog data.

### 8.6 RELAX Commerce

Responsibilities:

- Product rendering.
- Variant selection.
- Pricing.
- Product forms.
- Cart drawer.
- Cart page.
- Product recommendations.
- Shopify checkout handoff.
- Customer account navigation.

Commerce must support both physical and digital
products without requiring Cinema.

### 8.7 RELAX Cinema

Responsibilities:

- Video facade.
- Responsive media playback.
- Cinematic product cards.
- Film metadata.
- Media-oriented product templates.
- Optional theater mode.
- Legacy SKU compatibility.

Cinema extends Commerce and Discover without
replacing their native Shopify functionality.

### 8.8 RELAX Reviews

Responsibilities:

- Review rating summaries.
- Review presentation.
- Accessible review components.
- Provider-independent display contract.
- Integration with approved review data sources.

Review submission, verification and moderation
depend on the selected review provider.

### 8.9 RELAX Support

Responsibilities:

- Contact forms.
- Frequently asked questions.
- Digital download assistance.
- Subscriber support destinations.
- Optional chat integration.

External support providers remain optional.

### 8.10 RELAX Licensing

Responsibilities:

- Commercial licensing landing templates.
- Guided inquiry forms.
- Product-specific inquiries.
- Form validation.
- Lead notification.
- Licensing conversion events.

Licensing uses Shopify-hosted forms or an
approved Shopify-native integration.

It must not require a separate production server.

### 8.11 RELAX Stream

Responsibilities:

- Streaming membership presentation.
- Public trailer presentation.
- Vimeo OTT checkout handoff.
- Subscriber login destinations.
- Product streaming associations.
- Streaming support links.
- Streaming referral analytics.

Vimeo OTT retains control of subscription
billing, authentication and protected playback.

## 9. Module Dependencies

    Core
      |
      +-- Canvas
      +-- Global
      +-- Motion
      |
      +-- Discover
      +-- Commerce
            |
            +-- Cinema
            +-- Reviews
            +-- Licensing
            +-- Stream

    Support
      |
      +-- Core
      +-- Canvas
      +-- Global

All modules may consume shared Core utilities,
Canvas design tokens and Global locale strings.

Commerce must remain functional when optional
modules are disabled or unavailable.

Circular dependencies are prohibited.

## 10. Liquid Rendering Architecture

Shopify renders the initial page using Liquid.

Rendering responsibilities are divided as follows:

    Layout
      |
      +-- Section Groups
      |
      `-- Page Template
            |
            +-- Sections
            |     |
            |     +-- Theme Blocks
            |     `-- Snippets
            |
            `-- App Sections and Blocks

The initial server-rendered page must provide
meaningful content before JavaScript initializes.

Use native Shopify objects rather than fetching
information already available through Liquid.

## 11. Template Architecture

Planned templates include:

- Homepage.
- Standard product.
- Cinema product.
- Collection.
- Collection list.
- Search.
- Cart.
- Standard page.
- Licensing page.
- Streaming membership page.
- Contact and support pages.
- Blog and article.
- Password page.
- Gift card.
- 404 page.

Customer account navigation must accommodate
the merchant's configured account experience.

Template filenames and availability must follow
Shopify's supported theme conventions.

## 12. CSS Architecture

The visual system is organized into layers:

1. Reset and normalization.
2. Design tokens.
3. Base typography and document styling.
4. Responsive layout primitives.
5. Shared interface components.
6. Section-specific styles.
7. Optional feature-specific styles.
8. Accessibility and utility styles.

CSS custom properties provide consistent
design tokens across appearance modes.

Use logical CSS properties wherever practical.

Prefer native Grid, Flexbox, container queries
and supported browser functionality.

Avoid unnecessary CSS frameworks.

## 13. Appearance Architecture

RELAX defines two branded appearance preferences:

- Coast: Light, beach-inspired appearance.
- Tide: Dark, cinematic ocean-inspired appearance.

The merchant defines the default appearance.

The customer's explicit preference may override
the merchant default.

The preference persists across storefront visits
where browser storage is available.

Coast is the fallback appearance if a valid
merchant or visitor preference is unavailable.

The previous System preference has been retired.

Appearance preferences contain no sensitive
information and may be stored in browser storage.

The appearance initialization process must
minimize visual flashing during page load.

## 14. JavaScript Architecture

Use vanilla JavaScript with small,
independently maintained components.

Web Components may be used where suitable for
interactive storefront functionality.

Implemented storefront components include:

- Navigation drawer.
- Mega menu.
- Predictive search.
- Appearance toggle.
- Accessible dialog.
- Native URL-based collection and search filters.

Planned interactive components include:

- Contextual product option selector.
- Product form enhancements.
- Cart drawer.
- Cart quantity management.
- Video facade.
- Licensing form.

Optional AJAX catalog filtering remains deferred.
Native form-based filtering remains functional.

The JavaScript architecture must account for
Shopify theme editor section replacement.

Components must initialize safely when inserted
and release listeners when removed.

Avoid unnecessary global state.

JavaScript must not duplicate authoritative
commerce state maintained by Shopify.

## 15. Progressive Enhancement

Where practical:

- Links remain navigable without JavaScript.
- Product forms retain native submission.
- Search forms retain native submission.
- Filters retain native URL-based behavior.
- Contact forms retain native submission.
- Video poster images remain visible.
- Core storefront content remains readable.

Enhanced interactions may require JavaScript,
but essential native commerce fallbacks must
remain available.

## 16. Commerce Data Architecture

Shopify remains the authoritative source for:

- Products.
- Variants.
- Inventory and availability.
- Prices.
- Discounts.
- Cart contents.
- Checkout.
- Orders.
- Customer accounts.
- Market and currency context.

RELAX must not reproduce or override authoritative
commerce calculations.

Use native Shopify forms, locale-aware routes
and supported storefront APIs.

Commerce uses server-rendered product and variant
context as its authoritative presentation state.

Product option selection should use contextual
Shopify product option values and granular option
selection URLs where appropriate.

Do not depend on serializing every product variant
into the initial page.

Variant-dependent pricing, availability and media
must remain synchronized with the resolved variant.

Native product forms provide the essential
purchase fallback.

AJAX additions and cart updates are progressive
enhancements using Shopify's supported Cart API.

Cart operations must preserve distinct line items,
including differences in properties and selling plans.

Prevent accidental duplicate submissions and avoid
blindly retrying uncertain cart mutation requests.

The cart drawer and full cart page must display
authoritative Shopify cart data.

Accelerated checkout is merchant-configurable and
uses Shopify-provided checkout functionality.

Digital and physical products share the same
purchase architecture.

The detailed implementation and acceptance criteria
are maintained in docs/COMMERCE.md.

## 17. Media Data Architecture

Prefer native Shopify product media.

Additional film-specific information may be
represented by typed product or variant metafields.

Proposed namespace: relax

Candidate metafields:

| Key | Proposed type |
|---|---|
| preview_video | URL |
| preview_poster | File reference |
| duration_minutes | Integer |
| resolution | List of single-line text |
| locations | List of single-line text |
| audio_type | List of single-line text |
| film_style | Single-line text |
| runtime_bucket | Single-line text |
| streaming_url | URL |
| licensing_enabled | Boolean |

The final schema depends on catalog inspection,
filter compatibility and variant-specific needs.

### Media Association Precedence

1. Explicit variant-level preview association,
   where applicable.
2. Explicit product-level preview association.
3. Applicable native product media.
4. Validated legacy SKU association.
5. Product poster or image fallback.

Do not assume every existing SKU is a video ID.

Legacy association rules must be confirmed
against the original theme implementation.

### Video Loading

Initially render an optimized poster.

Instantiate external players only when playback
is requested or explicitly configured and allowed.

Reserve the media aspect ratio.

Provide meaningful fallback content.

Prevent duplicate active players for the same
preview experience.

## 18. Review Data Architecture

RELAX owns the presentation of product ratings
and reviews.

The review data provider remains interchangeable
where practical.

Render standard Shopify rating metafields where
available and appropriate.

Historical review data must retain valid product
associations and provenance.

Only information intended for public display
may be exposed through storefront-accessible data.

Restricted Shopify review definitions must not
be treated as writable theme storage.

The final provider must support an appropriate
submission and moderation workflow.

## 19. Licensing Data Architecture

Licensing inquiries use a native Shopify contact
form or approved first-party form integration.

Candidate fields:

- Contact name.
- Email.
- Organization.
- Industry.
- Intended usage.
- Licensing duration.
- Optional budget.
- Optional screen or location count.
- Associated product reference.
- Additional project information.

Product-specific inquiries may prepopulate
public product context.

Submitted information must be delivered through
the approved Shopify lead-handling workflow.

Do not store private inquiry data in public
metafields or metaobjects.

## 20. Streaming Integration Architecture

The initial Stream implementation uses:

- Merchant-configured Vimeo OTT destinations.
- Public trailer embeds where permitted.
- Product-to-streaming associations.
- Membership marketing sections.
- Hosted subscription checkout handoff.
- Subscriber login and support destinations.

Private Vimeo OTT API credentials must never
appear in browser code or theme settings.

Authenticated API integration, entitlement
checking and protected embedded playback are
outside the initial release unless a suitable
secure managed integration is approved.

RELAX Sync remains deferred.

## 21. External Integration Policy

Every external integration requires:

- Documented purpose.
- Verified compatibility.
- Defined ownership.
- Security and privacy review.
- Performance impact assessment.
- Graceful failure behavior.
- Merchant approval where applicable.

No optional third-party app may be considered
an essential dependency of the generic theme.

Existing integrations must not be removed until
their business function is understood.

## 22. Analytics Architecture

Track meaningful storefront interactions.

Candidate events:

- Search initiated.
- Filter applied.
- Product preview initiated.
- Product added to cart.
- Licensing form initiated.
- Licensing inquiry submitted successfully.
- Streaming referral clicked.

Distinguish actual completed conversions from
intent or outbound navigation events.

Respect merchant consent preferences.

Avoid duplicate platform and custom tracking.

## 23. Development Architecture

    Developer Workstation
           |
           v
    Local RELAX Repository
           |
           v
    Private GitHub Repository
           |
           v
    Automated Quality Checks
           |
           v
    Shopify Development Theme
           |
           v
    Unpublished Acceptance Theme
           |
           v
    Approved Production Deployment

Development and production environments
must remain isolated.

Shopify CLI commands targeting remote stores
must use verified store and theme identifiers.

## 24. Testing Architecture

### Static Validation

- Shopify Theme Check.
- JavaScript linting.
- CSS and formatting validation.
- JSON validation.

### Functional Testing

- Product variant selection.
- Product forms.
- Cart operations.
- Navigation and search.
- Collection filters.
- Video playback states.
- Licensing submission.
- Streaming destination handling.

### Non-Functional Testing

- Accessibility.
- Responsive layouts.
- Internationalization and RTL.
- Browser compatibility.
- Lighthouse performance.
- Core Web Vitals where measurable.

Test production-sensitive workflows only within
authorized environments.

## 25. Security Architecture

- Never commit credentials or private exports.
- Use least-privilege development access.
- Do not expose privileged API credentials.
- Escape content for its output context.
- Validate external media and destination URLs.
- Use HTTPS.
- Preserve Shopify security and consent mechanisms.
- Avoid untrusted executable dependencies.
- Never place private customer data in public objects.

## 26. Version Control and Release Strategy

Main is the stable development branch.

Use feature branches for substantial changes.

Beginning with Milestone 003, changes are reviewed
through GitHub pull requests before merging into main.

Successful continuous integration and documented
manual validation are required for milestone releases.

Merge commits preserve feature branch history.

Store-specific development configuration must be
reviewed separately from reusable theme source.

Annotated Git tags identify completed releases.

Commit messages should follow Conventional
Commits where practical.

Examples:

    feat: implement appearance controller
    fix: correct RTL navigation alignment
    docs: update architecture
    test: validate product variant selection
    refactor: simplify video facade

Use semantic versioning.

Milestone completion requires documented
verification and committed source changes.

Production deployment requires merchant approval
and a verified rollback plan.

## 27. Architecture Decision Records

Significant architectural decisions will be
recorded in docs/decisions/.

Decision records should contain:

- Identifier.
- Title.
- Status.
- Context.
- Decision.
- Alternatives.
- Consequences.

## 28. Open Architecture Decisions

- Final review provider and data contract.
- Exact legacy SKU association behavior.
- Film metadata schema and variant overrides.
- Shopify Inbox suitability.
- Licensing notification and lead workflow.
- Vimeo OTT account capabilities.
- Existing fulfillment integration dependencies.
- Final asset and performance budgets.

## 29. Future Architecture

Potential post-launch enhancements include:

- RELAX Sync.
- Secure streaming account integration.
- Additional media presets.
- Additional theme distribution options.
- Advanced merchant automation.

Future features must not introduce mandatory
production infrastructure into RELAX Core.

## RELAX Commerce v0.4.0 — Implementation Notes

### Product Architecture

RELAX uses native Shopify product forms and contextual
variant selection through server-rendered product sections.

Product gallery enhancements support native product media,
responsive thumbnails, slideshow navigation, keyboard
controls and reduced-motion preferences.

Purchasing controls prevent stale variant submissions during
pending product selection updates.

### Cart Architecture

Shopify remains the authoritative source of cart state,
inventory, pricing, discounts and checkout behavior.

The native cart page provides non-JavaScript purchasing
functionality.

The asynchronous cart drawer uses native HTML dialog behavior,
Shopify AJAX cart endpoints and bundled section rendering.

Cart mutations are not automatically retried after ambiguous
failures. RELAX reconciles state through read-only section
requests or falls back to the native cart page.

The drawer and dedicated cart page share reusable Liquid
line item and summary components.

### Recommendations

Product recommendations use Shopify's native recommendations
API and deferred section rendering.

Existing Discover product cards are reused.

### Checkout and Extensions

Accelerated checkout is merchant-configurable and disabled
by default.

Product delivery presentation uses native variant shipping
requirements.

Shopify app blocks are supported by the product section.
App blocks remain outside the dynamically replaced product
component.

Actual payment processing, installed-app behavior, wholesale
quantity rules and digital fulfillment require additional
integration validation.

### Runtime Dependencies

RELAX continues to have no third-party storefront runtime
dependencies. All theme-owned behavior uses Liquid, HTML,
CSS and vanilla JavaScript.
