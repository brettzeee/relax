# RELAX - Integration Architecture and Standards

## 1. Project Information

- Project: RELAX
- Author: Brett Zierath
- Flagship Implementation: NatureRelaxation.com
- Integration Architecture Version: 0.1
- Status: Pre-Alpha

## 2. Integration Philosophy

RELAX prioritizes native Shopify functionality.

External integrations are permitted when they
provide legitimate business functionality that
cannot be replaced appropriately by the theme.

Integrations must be:

- Optional where practical.
- Configurable.
- Secure.
- Accessible.
- Performance-conscious.
- Documented.
- Replaceable where practical.
- Capable of graceful failure.

No independently hosted production backend
is required for the initial RELAX release.

## 3. Integration Classifications

### Native

Functionality provided directly by Shopify.

### First-Party App

Functionality provided through a Shopify-owned
application or extension.

### Third-Party

Functionality provided by an external vendor.

### Development-Only

Tools used for development, testing, migration
or administrative operations.

### Deferred

Capabilities intentionally excluded from the
initial release.

## 4. Integration Registry

| Integration | Classification | Status |
|---|---|---|
| Shopify Liquid | Native | Required |
| Shopify Cart | Native | Required |
| Shopify Checkout | Native | Required |
| Shopify Markets | Native | Required support |
| Shopify Predictive Search | Native | Required support |
| Shopify Storefront Filtering | Native | Required support |
| Shopify Metafields | Native | Required support |
| Shopify Metaobjects | Native | Supported |
| Shopify Customer Accounts | Native | Supported |
| Shopify Customer Events | Native | Supported |
| Shopify CDN | Native | Required |
| Shopify Forms | First-party app | Evaluate |
| Shopify Flow | First-party app | Evaluate |
| Shopify Inbox | First-party app | Evaluate |
| YouTube | Third-party | Supported |
| Vimeo OTT / VHX | Third-party | Flagship required |
| Review Provider | Undetermined | Flagship required |
| Digital Fulfillment | Third-party or native | Preserve |
| Yotpo | Third-party | Migration source |
| Tidio | Third-party | Evaluate replacement |
| Smile.io | Third-party | Evaluate |
| Mailchimp | Third-party | Evaluate |
| GOVX | Third-party | Evaluate |
| Metiz Integration | Third-party | Investigate |
| Google Analytics | Third-party | Evaluate and preserve as required |
| Google Ads | Third-party | Evaluate and preserve as required |
| Meta Pixel | Third-party | Evaluate and preserve as required |
| RELAX Sync | Development-only | Deferred |

Observed public storefront scripts do not
establish the complete installed app inventory.

The merchant's actual configuration must
be inspected before final integration decisions.

## 5. Shopify Integration

### 5.1 Liquid

Shopify Liquid renders storefront content
using authoritative Shopify data objects.

RELAX must preserve required Shopify layout
output and platform integration points.

Liquid is preferred over unnecessary duplicate
browser-side data retrieval.

### 5.2 Cart

Use Shopify's native cart and supported
locale-aware Ajax Cart interfaces.

Responsibilities:

- Add products.
- Update quantities.
- Remove products.
- Retrieve cart information where necessary.
- Render pricing and discounts.
- Communicate success and failure.

Shopify remains the authoritative source
for cart totals and availability.

### 5.3 Checkout

Shopify manages:

- Checkout.
- Payments.
- Taxes.
- Shipping calculations.
- Applicable discounts.
- Order creation.

RELAX must not implement an independent
payment processing workflow.

Checkout customizations are subject to the
merchant's Shopify plan and supported features.

### 5.4 Markets

Use native Shopify localization functionality.

Support:

- Country selection.
- Language selection.
- Localized storefront routes.
- Market-specific presentation.
- Localized monetary formatting.

Do not implement custom exchange rate
calculations in the theme.

Actual market, language and currency support
depends on merchant configuration.

### 5.5 Search and Discovery

Use native Shopify predictive search and
storefront filtering.

Support:

- Product search.
- Collection search.
- Applicable content search.
- Collection filters.
- Product and variant attributes.
- Supported metafield filters.
- Sorting.
- Pagination.

Filter availability depends on configuration
and Shopify platform support.

### 5.6 Metafields and Metaobjects

Use typed metafields and metaobjects to represent
structured merchant-managed information.

Potential applications:

- Video preview associations.
- Film specifications.
- Streaming destinations.
- Licensing configuration.
- Industry content.
- Device compatibility.
- Frequently asked questions.
- Review presentation data where supported.

Do not treat public metafields or metaobjects
as secure private data storage.

Do not expose private API credentials through
theme settings or Liquid rendering.

### 5.7 App Extensions

Support Shopify app blocks and compatible
theme app extensions.

Third-party app blocks must be evaluated
for:

- Visual consistency.
- Accessibility.
- Performance.
- Light and dark appearance.
- RTL behavior.
- Content reflow.
- Integration compatibility.

App-specific capabilities must not become
mandatory RELAX Core dependencies.

## 6. YouTube Integration

YouTube is an optional public preview provider
for RELAX Cinema.

### Initial Rendering

Display:

- Optimized poster image.
- Meaningful accessible title.
- Playback control.
- Applicable film metadata.

Do not instantiate a YouTube iframe merely to
display a preview thumbnail.

### Playback

Create the player when playback is requested
or when explicitly configured and appropriate.

Requirements:

- Responsive player layout.
- Meaningful iframe title.
- Appropriate playback controls.
- Reduced-motion compatibility.
- Respect relevant consent preferences.
- No uncontrolled audio playback.
- Graceful failure behavior.

Use privacy-enhanced embedding where supported
and appropriate.

Privacy-enhanced embedding must not be assumed
to eliminate all third-party data collection.

### Data Source

Video identifiers and URLs may originate from:

- Native product media.
- Explicit product metafields.
- Explicit variant metafields.
- Verified legacy SKU association.

Validate supported providers and URL formats.

Do not automatically interpret every SKU
as a valid YouTube identifier.

## 7. Vimeo OTT / VHX Integration

### 7.1 Overview

Vimeo OTT, formerly VHX, provides the existing
Nature Relaxation streaming platform.

The platform remains responsible for:

- Subscriber authentication.
- Subscription billing.
- Content access.
- Protected streaming.
- Subscriber account management.
- Streaming applications.

### 7.2 Reference Documentation

API reference:

https://dev.vhx.tv/docs/api/

API overview:

https://dev.vhx.tv/api/

Integration documentation:

https://dev.vhx.tv/integrations/

API base URL:

https://api.vhx.tv

### 7.3 Documented API Capabilities

| Endpoint | Potential purpose |
|---|---|
| GET /products | Retrieve available OTT products |
| GET /products/:id | Retrieve OTT product information |
| GET /videos | Retrieve video catalog |
| GET /videos/:id | Retrieve video metadata |
| GET /collections | Retrieve video collections |
| GET /collections/:id/items | Retrieve collection contents |
| GET /customers | Retrieve customer information |
| POST /customers | Provision customer product access |
| POST /authorizations | Request authorized playback |

Vimeo OTT also documents customer-related
webhook integrations.

Account-specific access, requirements and
commercial terms must be verified.

Documented endpoints do not establish that
every capability is available to the merchant.

### 7.4 Authentication and Security

Authenticated API access requires private
credentials.

Private Vimeo OTT credentials must never be
exposed through:

- Browser JavaScript.
- Public theme assets.
- Rendered Liquid output.
- Public metafields.
- Public metaobjects.
- Theme settings.
- Git commits.
- Public documentation.

Do not make privileged authenticated API
requests directly from the storefront browser.

### 7.5 Initial Integration Scope

RELAX Stream v1.0 supports:

- Dedicated streaming membership page.
- Merchant-configurable subscription destination.
- Merchant-configurable subscriber login.
- Public trailer presentation.
- Supported-device and app links.
- Product-specific streaming destinations.
- Membership benefits.
- Configurable advertised pricing.
- Streaming support destinations.
- Referral conversion measurement.

Current provided subscription destination:

https://naturerelaxation.vhx.tv/buy/subscription

Destination availability must be confirmed
before production deployment.

### 7.6 Product Associations

Potential public streaming metadata:

- OTT video identifier.
- Public streaming destination.
- Streaming availability indicator.
- Public trailer destination.

These values must not contain private playback
tokens or authentication credentials.

### 7.7 Checkout Handoff

RELAX directs customers to the merchant's
approved Vimeo OTT subscription checkout.

The theme must not:

- Collect OTT payment information.
- Reimplement OTT authentication.
- Grant unauthorized playback access.
- Represent a referral as a completed subscription.

### 7.8 Analytics

Track appropriate streaming interactions:

- Membership page viewed.
- Public trailer initiated.
- Subscription action selected.
- OTT checkout destination visited.

Completed trial and subscription events require
authoritative reporting from the OTT platform
or a validated analytics integration.

### 7.9 Existing Fulfillment Investigation

Investigate whether existing Shopify purchases
provision Vimeo OTT customer access.

Determine:

- Existing integration mechanism.
- Applicable Shopify products.
- Current provisioning workflow.
- Annual subscription handling.
- Manual provisioning requirements.
- Existing support obligations.

Preserve existing provisioning until an
approved replacement has been validated.

### 7.10 Deferred Streaming Capabilities

- Automated catalog synchronization.
- Direct privileged storefront API access.
- Unified subscriber authentication.
- Secure entitlement synchronization.
- Custom protected playback.
- Event-driven subscription provisioning.

These capabilities may require additional
secure infrastructure or managed integrations.

RELAX Sync remains a post-launch consideration.

## 8. Review Integration

### 8.1 Presentation Contract

RELAX Reviews owns visual presentation and
accessible review components.

The review provider is responsible for applicable:

- Review storage.
- Review collection.
- Moderation.
- Purchase verification.
- Aggregate rating updates.
- Administrative management.

Provider selection remains an open decision.

### 8.2 Shopify Review Data

Use standard Shopify rating metafields
where available and appropriate.

Shopify's restricted standard review metaobject
must not be assumed writable by the theme.

Merchant-managed custom metaobjects may be
evaluated for appropriate historical review
presentation.

Theme code alone cannot provide unrestricted
secure customer review database writes.

### 8.3 Yotpo

Yotpo is the historical review migration source.

Required actions:

- Export existing review data.
- Preserve original records.
- Map product associations.
- Validate ratings and dates.
- Preserve review provenance.
- Reconcile migration results.
- Establish new review collection workflow.
- Obtain merchant approval before retirement.

Do not remove Yotpo before the replacement
workflow is verified.

## 9. Customer Support Integration

### 9.1 Native Support

RELAX Support provides:

- Contact forms.
- Frequently asked questions.
- Download instructions.
- Device compatibility information.
- Licensing assistance.
- Streaming support destinations.

### 9.2 Shopify Inbox

Evaluate Shopify Inbox as a preferred
first-party live chat option.

Validate:

- Merchant conversation workflow.
- Staff access.
- Availability settings.
- Automated response requirements.
- Appearance compatibility.
- Mobile behavior.
- Accessibility.
- Performance impact.

Do not assume Shopify Inbox satisfies every
existing Tidio requirement.

### 9.3 Tidio

Retain Tidio until the merchant approves
a suitable replacement where required.

Document existing functionality before
removing the integration.

## 10. Commercial Licensing Integration

RELAX Licensing supports commercial
customer acquisition.

### 10.1 Native Contact Form

Preferred baseline implementation:

- Shopify Liquid contact form.
- Merchant-configurable fields.
- Product-specific context.
- Accessible validation.
- Submission confirmation.
- Merchant notification.

### 10.2 Candidate Form Fields

- Customer name.
- Organization.
- Email address.
- Industry.
- Intended usage.
- Licensing duration.
- Optional budget.
- Optional location or screen count.
- Product reference.
- Project description.

Avoid collecting unnecessary personal
or sensitive information.

### 10.3 Shopify Forms and Flow

Evaluate first-party Shopify applications
if additional structured lead records or
automated processing are required.

Potential workflow:

    Licensing Inquiry
           |
           v
    Shopify Form Submission
           |
           v
    Merchant Notification
           |
           v
    Lead Qualification
           |
           v
    Merchant Quote Process

If Shopify Forms and Shopify Flow are selected,
validate their supported fields, submission
records, notifications and available triggers.

### 10.4 Licensing Analytics

Candidate events:

- Licensing page viewed.
- Inquiry initiated.
- Inquiry submitted successfully.

Never transmit private inquiry details through
general-purpose analytics events.

Do not treat an inquiry as a completed sale.

## 11. Fulfillment Integrations

Existing digital and physical fulfillment
integrations are business-critical.

Determine the installed fulfillment providers
before making changes.

Validate:

- Free downloads.
- Paid digital downloads.
- Audio products.
- Video resolution variants.
- Physical storage products.
- Product bundles.
- Applicable streaming entitlements.

Maintain stable product and variant identifiers.

Avoid modifying SKUs unnecessarily.

No fulfillment provider replacement is part
of the initial scope without merchant approval.

## 12. Analytics and Tracking

### 12.1 Principles

- Prefer supported Shopify customer events.
- Minimize custom tracking code.
- Respect consent preferences.
- Avoid duplicated conversion events.
- Avoid transmitting unnecessary personal data.
- Keep reporting semantics accurate.
- Document integration ownership.

### 12.2 Candidate Providers

- Google Analytics.
- Google Tag Manager.
- Google Ads.
- Meta Pixel.
- Shopify analytics.
- Vimeo OTT analytics.

The required configuration must be established
with the merchant.

### 12.3 Conversion Classification

| Event | Classification |
|---|---|
| Preview started | Engagement |
| Product viewed | Engagement |
| Add to cart | Commerce intent |
| Checkout completed | Commerce conversion |
| Licensing inquiry submitted | Lead conversion |
| License purchased | Commercial conversion |
| OTT checkout referral | Subscription intent |
| OTT trial started | Trial conversion |
| OTT subscription confirmed | Subscription conversion |

Only authoritative confirmation establishes
completed purchases or subscriptions.

## 13. Privacy and Consent

Integrations must respect applicable customer
privacy preferences and Shopify consent tools.

Requirements:

- Avoid unnecessary third-party requests.
- Respect applicable consent requirements.
- Document collected information.
- Avoid exposing private customer information.
- Do not store sensitive information in
  browser-accessible theme data.
- Avoid tracking form content or credentials.
- Obtain appropriate merchant approval.

Privacy and legal requirements must be
evaluated for the configured storefront.

## 14. Failure Handling

Every optional integration must handle failure.

Examples:

- Display poster when video cannot load.
- Provide contact alternatives when chat fails.
- Preserve purchase information when reviews fail.
- Provide a meaningful streaming support option
  when an external destination is unavailable.
- Preserve native forms when enhancements fail.

Do not fabricate successful responses.

Do not continuously retry failing third-party
services without a justified strategy.

## 15. Performance Requirements

Integrations must comply with RELAX performance
standards wherever controllable.

Evaluate:

- Additional requests.
- Transferred asset sizes.
- Main-thread execution.
- Rendering delays.
- Layout shifts.
- Connection overhead.
- Consent-related behavior.
- Third-party availability.

Measurement must distinguish theme-owned
resources from platform and app resources.

## 16. Integration Acceptance Criteria

An integration may be accepted when:

1. Its business purpose is documented.
2. Its required permissions are understood.
3. Its security requirements are satisfied.
4. Its configuration is merchant-controlled.
5. Its performance impact is evaluated.
6. Its accessibility is evaluated.
7. Its failure behavior is acceptable.
8. Its functionality is tested.
9. Its migration implications are understood.
10. Its production use is approved.

## 17. Integration Decision Register

Open decisions:

- Actual installed Shopify applications.
- Required digital fulfillment integrations.
- Required physical fulfillment integrations.
- Final review provider.
- Shopify Inbox suitability.
- Licensing lead-management workflow.
- Vimeo OTT account capabilities.
- Existing OTT fulfillment integration.
- Required analytics providers.
- Required marketing integrations.
- Approved obsolete application removal list.

Update this document as decisions are resolved.
