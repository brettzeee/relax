# RELAX - Migration and Deployment Strategy

## 1. Project Information

- Project: RELAX
- Author: Brett Zierath
- Flagship Implementation: NatureRelaxation.com
- Migration Strategy Version: 0.1
- Status: Pre-Alpha

## 2. Objective

Replace the existing Nature Relaxation theme
with RELAX while preserving established
commerce, content, customer data and integrations.

Migration must minimize business disruption
and provide a verified rollback path.

## 3. Migration Principles

1. Preserve existing business functionality.
2. Never modify production data unnecessarily.
3. Back up before making changes.
4. Validate before deployment.
5. Prefer additive metadata migrations.
6. Preserve historical data and provenance.
7. Maintain compatibility during transition.
8. Separate migration from theme development.
9. Require approval for production changes.
10. Document every migration operation.

## 4. Migration Scope

| Component | Strategy |
|---|---|
| Existing theme | Replace |
| Shopify products | Preserve |
| Product variants | Preserve |
| SKUs | Preserve |
| Product handles | Preserve |
| Collections | Preserve |
| Customer accounts | Preserve |
| Order history | Preserve |
| Digital fulfillment | Preserve |
| Physical fulfillment | Preserve |
| Video associations | Modernize |
| Yotpo reviews | Migrate |
| Licensing inquiries | Modernize |
| Vimeo OTT | Preserve and integrate |
| Legacy libraries | Replace |
| Third-party apps | Evaluate individually |
| SEO URLs | Preserve where practical |

## 5. Discovery Requirements

Before migration, obtain and inspect:

- Existing Shopify theme export.
- Existing theme settings.
- Product and variant export.
- Product and variant metafield definitions.
- Existing collection and tag structure.
- Installed app inventory.
- Digital fulfillment configuration.
- Physical fulfillment requirements.
- Existing video association implementation.
- Existing review data export.
- Licensing form implementation.
- Vimeo OTT integration configuration.
- Existing redirects.
- Analytics and tracking configuration.

Private exports must remain outside committed
source control.

## 6. Backup Strategy

Before production changes:

- Export the current production theme.
- Preserve the current theme in Shopify.
- Back up affected product metadata.
- Export existing review data.
- Record integration configuration.
- Record installed app dependencies.
- Record relevant theme settings.
- Document current theme identifiers.
- Document the current deployment state.

Backups must be verified and usable.

Sensitive customer information must be protected.

## 7. Theme Source Audit

Inspect the original theme to identify:

- Custom Liquid functionality.
- SKU-to-video mapping logic.
- Product-specific conditionals.
- Merchant-specific JavaScript.
- Third-party scripts.
- App integration snippets.
- Custom CSS.
- Licensing forms.
- Streaming links.
- Fulfillment-related presentation.
- SEO and structured data.
- Legacy settings and templates.

Classify each component as:

- Preserve functionality.
- Replace implementation.
- Remove following approval.
- Defer pending investigation.

Do not automatically carry legacy code into RELAX.

## 8. Product and Variant Preservation

Shopify remains the source of truth for commerce.

Preserve:

- Product IDs.
- Variant IDs.
- Product handles.
- Existing SKUs.
- Product options.
- Prices.
- Inventory settings.
- Availability.
- Product media.
- Product descriptions.
- Collection membership.
- Fulfillment associations.

Do not recreate existing products merely to
accommodate the new theme.

Product data changes require separate validation
and approval.

## 9. Legacy SKU-Based Video Associations

The existing storefront uses Shopify SKU fields
to associate products with YouTube videos.

The exact implementation must be established
through source code and catalog inspection.

Questions to resolve:

- Is video association product-specific?
- Is video association variant-specific?
- Does the SKU contain a raw video identifier?
- Does the SKU contain additional business data?
- Are there multiple previews per product?
- Are there exceptions or alternate video sources?
- Do fulfillment integrations use these SKUs?

Do not assume the SKU field can be modified safely.

## 10. Proposed Media Metadata Migration

Prefer native Shopify product media where suitable.

Use typed metafields for additional media
information and associations.

Candidate data:

- Preview video URL.
- Preview poster.
- Film duration.
- Film resolution.
- Film location.
- Audio characteristics.
- Film style.
- Streaming destination.
- Licensing availability.

The final schema must account for existing
variant-specific media requirements.

## 11. Metadata Migration Procedure

1. Export existing catalog data.
2. Identify existing video association rules.
3. Create an immutable source snapshot.
4. Define the target metafield schema.
5. Transform source data into proposed records.
6. Generate a dry-run migration report.
7. Identify missing and conflicting mappings.
8. Validate video identifiers and destinations.
9. Perform an approved pilot migration.
10. Verify pilot products in RELAX.
11. Perform the approved full migration.
12. Reconcile source and destination records.
13. Retain legacy compatibility during transition.

Migration must be repeatable and avoid creating
duplicate records.

No continuous synchronization service is required.

RELAX Sync remains deferred.

## 12. Legacy Compatibility Strategy

RELAX should support a verified legacy video
association fallback during migration.

Preferred source order:

1. Explicit variant media association, if applicable.
2. Explicit product media association.
3. Applicable native Shopify media.
4. Validated legacy SKU association.
5. Product image fallback.

Legacy behavior must be implemented only after
the mapping mechanism has been confirmed.

Retirement of legacy compatibility requires
successful catalog reconciliation.

## 13. Yotpo Review Migration

### 13.1 Objectives

- Preserve legitimate historical customer reviews.
- Preserve original product associations.
- Preserve original review dates.
- Preserve star ratings.
- Preserve review content and titles.
- Preserve available merchant responses.
- Preserve substantiated purchase verification.
- Preserve legitimate negative reviews.
- Preserve appropriate moderation status.

The destination review provider remains
to be selected.

### 13.2 Export

Export available review data from Yotpo.

Record:

- Export date.
- Total record count.
- Review types.
- Product association fields.
- Source review identifiers.
- Publication status.
- Available media references.
- Available verification information.

Inspect whether additional exports are needed
for merchant responses, media or questions.

Yotpo exports may contain private customer
information or account-related fields.

Do not expose these in storefront data.

### 13.3 Transformation

Map reviews using stable product references.

Prefer verified product IDs or handles rather
than matching only by product title.

Distinguish:

- Product reviews.
- Store reviews.
- Duplicate records.
- Unpublished reviews.
- Rejected reviews.
- Orphaned product associations.

Preserve provenance.

Do not create fabricated verification status,
review dates, ratings or review content.

### 13.4 Validation

Generate reconciliation reports containing:

- Original review count.
- Successfully matched review count.
- Published destination review count.
- Duplicate count.
- Unmatched product count.
- Rejected or malformed record count.
- Rating distribution comparison.
- Product-level rating comparison.

Investigate differences before cutover.

Retain original unpublished records securely.

### 13.5 Cutover

1. Select and validate the destination provider.
2. Configure RELAX-compatible review presentation.
3. Import approved historical reviews.
4. Test review display.
5. Test new review submission.
6. Test moderation.
7. Reconcile source and destination records.
8. Capture any reviews received after initial export.
9. Obtain merchant approval.
10. Disable legacy review presentation.
11. Retire Yotpo only when safe.

Migrated reviews may not retain eligibility for
every external review syndication platform.

## 14. Licensing Migration

Preserve existing commercial licensing workflows.

Inspect:

- Existing form fields.
- Notification destination.
- Product-specific context.
- Licensing duration options.
- Budget options.
- Submission behavior.
- Merchant follow-up procedures.

RELAX Licensing replaces the presentation
while preserving the business process.

Validate:

- Required field handling.
- Optional field handling.
- Correct product context.
- Notification delivery.
- Confirmation messages.
- Spam protection.
- Accessibility.
- Consent handling.

Use approved test inquiries before launch.

## 15. Streaming Migration

Vimeo OTT remains the streaming platform.

Preserve:

- Existing subscriber access.
- Hosted subscription checkout.
- Subscriber login.
- Supported device links.
- Streaming support destinations.
- Existing fulfillment and entitlement workflows.

Initial RELAX integration uses merchant-configured
public destinations and approved trailer embeds.

Do not migrate or recreate streaming customer
accounts unnecessarily.

Confirm current provider availability and account
capabilities before production acceptance.

Never place private Vimeo OTT credentials in
public storefront code.

## 16. Fulfillment Preservation

Validate digital fulfillment for:

- Free downloads.
- Paid digital video downloads.
- Alternate video resolutions.
- Audio downloads.
- Bundled products.
- Applicable streaming entitlements.

Validate physical fulfillment for:

- Physical storage media.
- Physical video products.
- Product variants requiring shipment.
- Shipping and delivery configuration.

Do not replace fulfillment integrations without
understanding their business requirements.

Use authorized staging or test-order procedures.

## 17. Third-Party App Migration

Classify each existing app:

- Essential.
- Retain and optimize.
- Replace.
- Remove following approval.

Review:

- Yotpo.
- Tidio.
- Loyalty applications.
- Marketing applications.
- Tracking integrations.
- Discount and eligibility applications.
- Digital fulfillment applications.
- Streaming integrations.

Observed storefront scripts do not prove that
every corresponding application remains active.

Confirm the actual Shopify app inventory.

Uninstalling apps may affect data, storefront
behavior, historical records and integrations.

Export and validate necessary data before removal.

## 18. SEO Preservation

Preserve existing URLs wherever practical.

Validate:

- Product handles.
- Collection handles.
- Page handles.
- Existing redirects.
- Canonical URLs.
- Page titles.
- Meta descriptions.
- Heading structure.
- Product structured data.
- Review structured data.
- Social sharing metadata.
- Sitemap accessibility.
- Locale-aware links.

Do not change product handles merely to
improve presentation.

Use display metadata or alternate presentation
fields where appropriate.

Any necessary URL changes require validated
redirects and merchant approval.

## 19. Analytics Migration

Document:

- Existing analytics providers.
- Existing tracking identifiers.
- Existing conversion events.
- Shopify customer events.
- Vimeo OTT tracking configuration.
- Licensing inquiry tracking.

Retain legitimate required tracking.

Eliminate duplicate or obsolete tracking
only after verification.

Respect customer consent choices.

Distinguish streaming referrals from verified
subscription conversions.

## 20. Development and Staging

Development occurs through isolated Shopify
development and unpublished themes.

No development command may unintentionally
target the current published theme.

Before acceptance testing:

- Verify the intended store.
- Verify the intended theme identifier.
- Verify the theme is unpublished.
- Verify the Git revision.
- Verify migration test data.
- Verify required integrations.

Never publish an incomplete development theme.

## 21. Acceptance Testing

Validate representative customer journeys:

- Browse and search for films.
- Filter collections.
- Select product variants.
- Preview video content.
- Purchase a digital product.
- Purchase a physical product.
- Obtain a free digital product.
- Navigate to streaming membership.
- Access streaming support.
- Submit a licensing inquiry.
- View historical customer reviews.
- Submit a new review.
- Switch appearance modes.
- Use supported languages and currencies.

Verify keyboard, mobile and assistive
technology access where applicable.

## 22. Production Deployment Checklist

- [ ] Obtain merchant approval.
- [ ] Verify final production theme backup.
- [ ] Verify approved Git release candidate.
- [ ] Verify target store and theme identifiers.
- [ ] Verify unpublished acceptance theme.
- [ ] Verify media metadata migration.
- [ ] Verify review migration reconciliation.
- [ ] Verify licensing notification delivery.
- [ ] Verify streaming destinations.
- [ ] Verify digital fulfillment.
- [ ] Verify physical fulfillment.
- [ ] Verify SEO and redirects.
- [ ] Verify analytics and consent behavior.
- [ ] Verify performance acceptance.
- [ ] Verify accessibility acceptance.
- [ ] Confirm rollback plan.
- [ ] Confirm deployment window.
- [ ] Publish approved RELAX theme.
- [ ] Verify public storefront.
- [ ] Monitor post-deployment behavior.

## 23. Rollback Strategy

The existing production theme must remain
available until RELAX is stable.

A theme rollback restores the previous
presentation layer.

Theme rollback does not automatically undo:

- Product data modifications.
- Metafield changes.
- App removals.
- Review provider migrations.
- Integration configuration changes.

Each non-theme migration requires a separate
recovery procedure.

Prefer additive, backward-compatible changes
to reduce rollback complexity.

## 24. Rollback Triggers

Potential release rollback conditions:

- Critical checkout or cart failure.
- Digital delivery failure.
- Physical fulfillment regression.
- Significant video association failures.
- Licensing inquiries not being delivered.
- Streaming subscription handoff failure.
- Significant accessibility regression.
- Severe performance regression.
- Unexpected loss of essential integrations.

The merchant and developer must agree on
release-blocking failures before deployment.

## 25. Post-Deployment Monitoring

Monitor:

- Storefront errors.
- Checkout and cart behavior.
- Digital fulfillment.
- Review availability.
- Licensing lead delivery.
- Streaming referrals.
- Real-user performance.
- Search engine indexing.
- Customer support feedback.

Retain verified migration reports and backups
according to the merchant's retention practices.

## 26. Security and Privacy

- Never commit private exports.
- Never expose privileged API credentials.
- Minimize exported customer information.
- Protect backup files.
- Use least-privilege administrative access.
- Validate migration destination identifiers.
- Restrict access to review and customer exports.
- Document migration operations.
- Obtain approval before production writes.

## 27. Outstanding Migration Decisions

- Exact legacy SKU mapping rules.
- Final media metafield schema.
- Final review provider.
- Historical review export completeness.
- Required fulfillment integrations.
- Existing Vimeo OTT provisioning workflow.
- Licensing lead notification workflow.
- Approved app removal list.
- Production deployment window.

These decisions require additional inspection
of the existing Shopify configuration.
