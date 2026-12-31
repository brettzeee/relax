# ADR-001 - Native Shopify Architecture

## Status

Accepted

## Context

The existing Nature Relaxation storefront uses a
legacy Shopify theme architecture with numerous
external JavaScript dependencies and integrations.

RELAX must modernize the storefront without
requiring independently hosted production services.

## Decision

Build RELAX as an original Shopify Online Store 2.0
theme using Liquid, HTML, modern CSS, vanilla
JavaScript and JSON.

Prefer native Shopify capabilities and native
browser functionality before introducing
external dependencies.

## Alternatives Considered

- Renovating the existing legacy theme.
- Building a headless Shopify storefront.
- Using a large frontend framework.
- Operating an independently hosted backend.

## Consequences

Benefits:

- Reduced infrastructure requirements.
- Greater control over frontend performance.
- Improved maintainability.
- Fewer mandatory dependencies.
- Native Shopify commerce compatibility.

Limitations:

- No arbitrary server-side execution.
- Restricted authenticated API integrations.
- Some features may require approved Shopify apps.
- Advanced streaming integration may require
  additional infrastructure in the future.

These limitations are accepted for the initial
RELAX production release.
