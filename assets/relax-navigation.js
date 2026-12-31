/**
 * RELAX Discover
 * Progressive navigation enhancements
 * No external runtime dependencies.
 */

const menuSelector = 'details[data-relax-mega-menu]';

function getOpenMenus() {
  return document.querySelectorAll(`${menuSelector}[open]`);
}

function closeOutsideMenus(target) {
  for (const menu of getOpenMenus()) {
    if (!menu.contains(target)) {
      menu.open = false;
    }
  }
}

document.addEventListener('click', (event) => {
  closeOutsideMenus(event.target);
});

document.addEventListener('focusin', (event) => {
  closeOutsideMenus(event.target);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') {
    return;
  }

  for (const menu of getOpenMenus()) {
    if (menu.contains(event.target)) {
      event.preventDefault();

      menu.open = false;
      menu.querySelector('summary')?.focus();
    }
  }
});

/**
 * RELAX Discover - Mobile navigation drawer
 */

class RelaxMobileNavigation extends HTMLElement {
  connectedCallback() {
    if (this.controller) {
      return;
    }

    const trigger = this.querySelector('[data-drawer-trigger]');
    const fallback = this.querySelector('[data-drawer-fallback]');
    const dialog = this.querySelector('[data-drawer-dialog]');
    const closeButton = this.querySelector('[data-drawer-close]');
    const content = this.querySelector('[data-drawer-content]');
    const navigation = fallback?.querySelector('nav');

    if (
      !trigger ||
      !fallback ||
      !dialog ||
      !closeButton ||
      !content ||
      !navigation ||
      typeof dialog.showModal !== 'function'
    ) {
      return;
    }

    this.controller = new AbortController();

    const options = {
      signal: this.controller.signal
    };

    this.drawerElements = {
      trigger,
      fallback,
      dialog,
      navigation
    };

    // Enhance the native fallback without duplicating links.
    content.append(navigation);

    fallback.hidden = true;
    trigger.hidden = false;

    trigger.addEventListener('click', () => {
      if (!dialog.open) {
        dialog.showModal();
        trigger.setAttribute('aria-expanded', 'true');
      }
    }, options);

    closeButton.addEventListener('click', () => {
      dialog.close();
    }, options);

    dialog.addEventListener('close', () => {
      trigger.setAttribute('aria-expanded', 'false');

      if (trigger.isConnected && trigger.getClientRects().length) {
        trigger.focus();
      }
    }, options);

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        const bounds = dialog.getBoundingClientRect();

        const outside =
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom;

        if (outside) {
          dialog.close();
        }
      }
    }, options);

    const desktop = window.matchMedia('(min-width: 64rem)');

    desktop.addEventListener('change', (event) => {
      if (event.matches && dialog.open) {
        dialog.close();
      }
    }, options);
  }

  disconnectedCallback() {
    this.controller?.abort();

    if (this.drawerElements) {
      const {
        trigger,
        fallback,
        dialog,
        navigation
      } = this.drawerElements;

      if (dialog.open) {
        dialog.close();
      }

      fallback.append(navigation);
      fallback.hidden = false;
      trigger.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
    }

    this.controller = null;
    this.drawerElements = null;
  }
}

if (!customElements.get('relax-mobile-navigation')) {
  customElements.define(
    'relax-mobile-navigation',
    RelaxMobileNavigation
  );
}
