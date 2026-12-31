# RELAX - Performance Engineering Standards

## 1. Project Information

- Project: RELAX
- Author: Brett Zierath
- Standard Version: 0.1
- Status: Pre-Alpha

## 2. Philosophy

Performance is a feature, not an optimization
performed after development.

Every architectural decision must consider
its effect on loading time, responsiveness,
visual stability and resource consumption.

RELAX prioritizes:

- Lightweight storefront assets.
- Server-rendered content.
- Native browser functionality.
- Responsive media.
- Progressive enhancement.
- Minimal external dependencies.
- Measurable performance requirements.

## 3. Core Web Vitals

| Metric | Target |
|---|---|
| Largest Contentful Paint (LCP) | <= 2.5 seconds |
| Interaction to Next Paint (INP) | <= 200 milliseconds |
| Cumulative Layout Shift (CLS) | <= 0.1 |

Field targets apply to the 75th percentile
where sufficient representative data exists.

Measure mobile and desktop independently.

Laboratory results and real-user measurements
must be reported separately.

## 4. Lighthouse Targets

Proposed controlled baseline targets:

| Category | Target |
|---|---|
| Performance | 90 or higher |
| Accessibility | 95 or higher |
| Best Practices | 95 or higher |
| SEO | 95 or higher |

These targets are engineering objectives.

They do not guarantee identical scores across
merchant configurations, devices, networks
or third-party integrations.

Lighthouse accessibility scores do not establish
WCAG conformance.

## 5. Theme Asset Budgets

Initial baseline budgets:

| Resource | Budget |
|---|---|
| Compressed theme-owned JavaScript | <= 75 KiB |
| Compressed theme-owned CSS | <= 60 KiB |
| Mobile hero poster | <= 250 KiB where practical |
| Required frontend frameworks | 0 |
| Required independent servers | 0 |
| Required external font services | 0 |
| Unnecessary initial video players | 0 |

Asset budgets apply to representative baseline
page templates, not the entire theme directory.

Shopify-managed resources and approved app
assets must be measured separately.

Budget changes require documented justification.

## 6. JavaScript Standards

- Prefer native browser APIs.
- Use vanilla JavaScript.
- Avoid required jQuery dependencies.
- Avoid required frontend frameworks.
- Defer non-critical scripts.
- Load feature-specific scripts only when needed.
- Avoid unnecessary global event listeners.
- Avoid excessive DOM queries.
- Avoid repeated layout measurements.
- Minimize long-running main-thread tasks.
- Release listeners when components are removed.
- Debounce appropriate high-frequency operations.
- Preserve native commerce functionality.

Do not introduce a dependency for functionality
that can be implemented reliably using a small
native component.

## 7. CSS Standards

- Prefer modern CSS layout primitives.
- Use CSS Grid and Flexbox.
- Use semantic design tokens.
- Minimize duplicate declarations.
- Avoid large third-party CSS frameworks.
- Avoid unnecessary render-blocking styles.
- Keep shared styles compact.
- Scope feature-specific styles appropriately.
- Avoid layout shifts during initialization.
- Respect reduced-motion preferences.
- Minimize expensive visual effects.

Critical presentation styles must be available
when the page first renders.

## 8. Image Optimization

Images are a primary component of RELAX Cinema
and must receive particular attention.

Requirements:

- Use Shopify's image CDN and transformations.
- Generate appropriate responsive image widths.
- Provide accurate sizes attributes.
- Reserve image dimensions or aspect ratios.
- Prefer efficient supported image formats.
- Lazy-load below-the-fold images.
- Avoid oversized mobile downloads.
- Use high-priority loading only when justified.
- Preserve merchant-controlled image quality.
- Avoid unnecessary duplicate image elements.

Do not lazy-load the primary LCP image.

Image optimization must maintain the visual
quality expected of a premium media storefront.

## 9. Video Optimization

Video must not obstruct access to storefront
content or commerce functionality.

Initial state:

- Render an optimized poster image.
- Reserve the media aspect ratio.
- Display accessible playback controls.
- Provide meaningful fallback content.

Playback state:

- Instantiate the video player when requested
  or when explicitly configured autoplay is allowed.
- Avoid duplicate active players.
- Clean up inactive players appropriately.
- Respect browser autoplay restrictions.
- Respect customer motion preferences.
- Avoid uncontrolled audio playback.

Collection cards must not instantiate a video
iframe merely to display a preview button.

## 10. Typography Performance

- Prefer system fonts as baseline defaults.
- Support merchant-selected Shopify fonts.
- Limit unnecessary font families and weights.
- Use appropriate modern font formats.
- Avoid invisible text during font loading.
- Preload fonts only when justified.
- Avoid unnecessary external font connections.
- Minimize layout shifts caused by font swapping.

## 11. Liquid Rendering Performance

- Render authoritative Shopify data directly.
- Avoid unnecessary nested loops.
- Avoid repeated expensive Liquid operations.
- Use appropriate collection pagination.
- Avoid rendering excessively large product grids.
- Avoid duplicate hidden interface structures.
- Use reusable snippets appropriately.
- Render optional sections only when configured.
- Minimize unnecessary HTML output.
- Profile expensive templates when appropriate.

Prefer server-rendered information over
unnecessary client-side data retrieval.

## 12. Third-Party Dependency Policy

Every third-party dependency must have:

- A documented business purpose.
- A verified technical requirement.
- A measured performance impact.
- A maintenance strategy.
- A graceful failure strategy.

Dependency classifications:

1. Essential.
2. Retain and optimize.
3. Replace with native functionality.
4. Remove following approval.

Do not remove Shopify-required platform assets
or business-critical integrations indiscriminately.

## 13. Network Performance

- Avoid unnecessary external requests.
- Minimize redundant API calls.
- Use Shopify CDN-hosted theme resources.
- Use browser caching appropriately.
- Avoid unnecessary connection establishment.
- Preconnect only to justified critical origins.
- Respect consent requirements.
- Avoid loading optional integrations prematurely.

Never expose privileged API credentials to
improve apparent browser performance.

## 14. Visual Stability

Reserve space for:

- Images.
- Videos.
- Product media galleries.
- Review summaries.
- Dynamic prices.
- Loading indicators.
- Other asynchronously displayed content.

Appearance initialization should minimize
light-to-dark flashing.

Dynamic content must not unexpectedly shift
critical customer controls.

## 15. Interaction Responsiveness

Prioritize responsiveness for:

- Navigation.
- Search.
- Product variant selection.
- Add to cart.
- Cart quantity updates.
- Collection filtering.
- Appearance selection.
- Licensing forms.
- Video playback initiation.

Provide appropriate loading and error states.

Prevent unintended duplicate submissions.

Do not represent an operation as successful
before authoritative confirmation.

## 16. Baseline Test Scenarios

Measure representative pages:

- Homepage.
- Standard product.
- Cinema product.
- Collection.
- Search results.
- Cart.
- Licensing.
- Streaming membership.

Additional scenarios:

- Coast appearance.
- Tide appearance.
- RTL locale.
- Reduced-motion preference.
- Cold-cache navigation.
- Warm-cache navigation.
- Third-party video before activation.
- Third-party video after activation.
- Optional app integrations enabled and disabled.

## 17. Measurement Methodology

Record the following for benchmark results:

- Theme version.
- Git commit.
- Test date.
- Tested URL or template.
- Browser version.
- Device or emulation profile.
- Viewport.
- Network conditions.
- CPU throttling configuration.
- Cache state.
- Installed app configuration.
- Consent state.
- Measurement tool version.

Use consistent test conditions when comparing
versions.

Perform at least three equivalent laboratory
runs and report the median where practical.

Do not treat a single run as representative
of all customers.

## 18. Performance Tools

Planned tools:

| Tool | Purpose |
|---|---|
| Lighthouse | Laboratory performance audits |
| Chrome DevTools | Network and rendering analysis |
| Shopify Theme Check | Theme performance best practices |
| Shopify CLI profiling | Liquid rendering diagnostics |
| Playwright | Repeatable browser test scenarios |
| Shopify performance reporting | Real-user monitoring |
| Chrome UX Report | Field data where available |

INP is a field interaction metric.

Laboratory interaction diagnostics and Total
Blocking Time can help identify potential
responsiveness problems but must not be
reported as measured field INP.

## 19. Continuous Integration

Performance checks should be introduced
incrementally into continuous integration.

Planned checks:

- Theme Check validation.
- JavaScript and CSS asset sizes.
- Required dependency review.
- Browser regression tests.
- Accessibility regression tests.
- Controlled performance benchmarks.
- Detection of unexpected budget increases.

Continuous integration must not require access
to private production customer information.

## 20. Nature Relaxation Baseline

Initial public storefront audit observations:

| Metric | Observed value |
|---|---|
| Homepage external script elements | 61 |
| Homepage theme asset script elements | 28 |
| Homepage image elements | 172 |
| Homepage native lazy-loaded images | 0 |
| Sample collection external script elements | 61 |
| Sample product external script elements | 64 |
| Sample product YouTube iframe elements | 2 |

These observations were collected during the
December 30, 2026 public storefront audit.

They represent rendered document element counts,
not unique network requests or transferred bytes.

No verified Lighthouse scores or Core Web Vitals
baseline was established during that audit.

A complete quantitative baseline remains required.

## 21. Production Acceptance

Before deployment:

- Compare RELAX against the existing theme.
- Verify all applicable performance budgets.
- Validate required business integrations.
- Confirm no critical performance regressions.
- Validate mobile loading behavior.
- Validate video loading behavior.
- Review real-world performance where available.
- Document remaining performance limitations.

Any unresolved budget exception must be
documented and approved before release.

## 22. Post-Launch Monitoring

After production deployment:

- Monitor real-user performance.
- Monitor storefront errors.
- Monitor changes in third-party asset behavior.
- Review media optimization.
- Review conversion and usability indicators.
- Investigate significant regressions.
- Maintain a performance improvement backlog.

Performance is an ongoing responsibility,
not a one-time certification.
