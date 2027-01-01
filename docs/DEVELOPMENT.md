# RELAX Development Environment

## Project Identity

- Project: RELAX
- Author: Brett Zierath
- Developer identity: MVRCK Technologies
- Repository: https://github.com/brettzeee/relax
- Status: Pre-Alpha

## Local Environment

- Operating system: Windows
- Terminal: Git Bash UCRT64
- Editor: Visual Studio Code
- Project directory: ~/Development/relax
- Git: 2.56.1
- Node.js: 26.15.1
- npm: 11.21.3
- Shopify CLI: 5.2.10

## Development Store

- Store: relax-d5xgrgij.myshopify.com
- Purpose: RELAX development and testing
- Store type: Dev
- Initial theme: Horizon
- CLI authentication: Verified

## Production Environment

- Domain: NatureRelaxation.com
- Access: Deferred until required
- Production deployment: Requires explicit approval

## Environment Rules

1. Development takes place in the dedicated development store.
2. Production theme changes require explicit approval.
3. Never commit API keys, passwords or authentication tokens.
4. Never commit private merchant data.
5. Never overwrite an existing theme without authorization.
6. Preserve the legacy theme as a private reference.
7. Use explicit store identifiers in Shopify CLI commands.
8. RELAX is developed as an original theme.
9. Test all changes before production deployment.

## Development Strategy

RELAX will be developed using Shopify-hosted infrastructure,
Liquid, JSON templates, HTML, modern CSS and vanilla JavaScript.

No independent production server is required.

NatureRelaxation.com is the flagship implementation of RELAX,
but the theme architecture must remain reusable across
different Shopify stores and merchant catalogs.

## Project Commands

Install locked development dependencies:

    npm ci

Start the Shopify development preview:

    npm run dev

Validate the Shopify theme:

    npm run check:theme

Execute automated tests:

    npm test

Execute all local validation:

    npm run check

## Development Dependencies

Shopify CLI is installed as an exact-version development
dependency. The npm lockfile is committed to source control.

RELAX has no third-party storefront runtime dependencies.

Automated JavaScript tests use the native Node.js test runner.

## Continuous Integration

GitHub Actions runs Theme Check and automated tests
on pushes and pull requests.

The workflow does not deploy or publish Shopify themes.

Production deployment requires explicit merchant approval.

## Git and Pull Request Workflow

Beginning with Milestone 003, RELAX uses a pull
request-based development workflow.

1. Create a feature branch from main.
2. Implement changes through focused commits.
3. Run local theme and automated validation.
4. Push the feature branch to GitHub.
5. Open a pull request using the project template.
6. Review changes and verify continuous integration.
7. Resolve outstanding review findings.
8. Merge approved changes into main.
9. Create annotated tags for milestone releases.

Merge commits are preferred to preserve development
history.

Direct changes to main should be avoided.

Branch protection and required CI checks will be
enabled where supported by the repository plan.

Pull requests must document intentionally deferred
features and validation requirements.

Merging a pull request does not authorize production
theme deployment.

## Theme Editor Synchronization

The recommended development command is:

    npm run dev -- --theme-editor-sync

This allows theme editor configuration changes to
synchronize with local theme files.

When reconciliation is required:

- Prefer local source code and maintained locale files.
- Review merchant configuration differences individually.
- Preserve intentional remote configuration changes.
- Do not commit store-specific development settings as
  reusable theme defaults without review.

If Shopify store data appears outdated, compare the
localhost preview with the hosted development preview.

Temporary diagnostics must be removed before committing.

## Development Catalog and Commerce Validation

Use the standardized fixtures documented in TEST_CATALOG.md
for manual product, variant, gallery and cart validation.

Test both Coast and Tide appearances at desktop and mobile
viewport sizes.

Verify native product and cart functionality without
JavaScript.

Keep merchant-specific theme editor configuration separate
from reusable theme source.

Accelerated checkout, digital fulfillment and app extension
behavior require environment-specific integration testing.
