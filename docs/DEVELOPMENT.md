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
