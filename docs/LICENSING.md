# RELAX Licensing

## Purpose

RELAX Licensing provides a reusable commercial film
licensing inquiry experience for Shopify merchants.

NatureRelaxation.com is the flagship implementation.

## Architectural principles

- Native Shopify contact form submission.
- No independent production server.
- No mandatory third-party form application.
- Progressive enhancement.
- Accessible, localized and responsive interfaces.
- Preserve existing products, variants and SKUs.
- Do not collect sensitive personal information.

## Lead workflow

1. Customer discovers commercial licensing opportunities.
2. Customer visits a licensing landing page or product.
3. Customer submits project and contact information.
4. Shopify processes the native contact form.
5. The merchant receives the inquiry.
6. The licensing team evaluates and responds to the lead.

## Initial inquiry fields

- Contact name.
- Email address.
- Organization, when applicable.
- Intended application or industry.
- Project details.

## Form delivery

Native contact form submissions are delivered to the
store's configured sender email address.

Dedicated sales routing may be implemented through an
approved merchant email workflow.

Form submission does not create a marketing subscription.

## Future integration

- Product-specific licensing context.
- Configurable industry landing sections.
- Guided licensing inquiries.
- Licensing conversion tracking.
- Merchant-provided lead routing requirements.

## Milestone scheduling

Licensing and Stream are implemented in Milestone 006.

Reviews and Support move to Milestone 007 pending
receipt of the existing Yotpo review export.

## Product-Specific Licensing

Merchants may add the optional Product Licensing section
to any product template.

The reusable licensing form accepts an optional product
context containing:

- Product title.
- Product ID.
- Product handle.
- Product URL.

Product details are included in native Shopify contact
form submissions.

The product inquiry form uses a native HTML disclosure
and remains collapsed until requested by the customer.

Submission success and validation errors reopen the
disclosure automatically.

Licensing inquiries are independent of product variants,
inventory, cart operations and checkout.

Submitted product context must be treated as customer
provided information and verified by the merchant before
fulfillment or license issuance.

General licensing inquiries remain available without
product context.
