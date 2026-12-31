# ADR-002 - Minimal Dependency Policy

## Status

Accepted

## Context

The existing Nature Relaxation storefront loads
numerous historical JavaScript libraries and
third-party application resources.

These dependencies increase maintenance
complexity and may contribute to performance
overhead.

## Decision

RELAX will use native browser APIs, modern CSS,
vanilla JavaScript and native Shopify capabilities
as its preferred implementation approach.

No mandatory jQuery, Bootstrap or comparable
frontend framework will be introduced.

External dependencies must have a documented
technical or business justification.

Development-only dependencies may be introduced
for testing, validation and engineering tooling.

## Alternatives Considered

- Retaining the existing dependency stack.
- Adopting a frontend framework.
- Replacing legacy libraries with another
  comprehensive component framework.

## Consequences

Benefits:

- Reduced production asset sizes.
- Greater control over storefront behavior.
- Fewer dependency-related maintenance issues.
- Improved portability.
- More predictable performance.

Tradeoffs:

- Some custom components require additional
  implementation and accessibility testing.
- Native components must be maintained by
  the RELAX development team.
- Business-critical apps still require
  integration and compatibility testing.

Dependency reduction must not take precedence
over accessibility, security or correct
commerce functionality.
