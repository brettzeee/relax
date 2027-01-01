/**
 * RELAX Commerce — AJAX cart
 * Shopify remains the source of truth.
 * No external runtime dependencies.
 */

export function parseQuantity(value) {
  if (String(value).trim() === '') return null;

  const quantity = Number(value);

  return Number.isSafeInteger(quantity) && quantity >= 0
    ? quantity
    : null;
}

export function plainClick(event) {
  return (
    event.button === 0 &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

function initializeCart() {
  const dialog = document.querySelector('[data-cart-dialog]');

  if (
    !dialog ||
    typeof dialog.showModal !== 'function' ||
    typeof window.fetch !== 'function'
  ) {
    return;
  }

  const status = dialog.querySelector('[data-cart-status]');
  const closeButton = dialog.querySelector('[data-cart-close]');

  let busy = false;
  let opener = null;

  const drawerContent = () =>
    dialog.querySelector('[data-cart-drawer-content]');

  const cartPage = () =>
    document.querySelector('[data-cart-section]');

  function setExpanded(expanded) {
    document.querySelectorAll('[data-cart-link]').forEach(link => {
      link.setAttribute('aria-haspopup', 'dialog');
      link.setAttribute('aria-controls', dialog.id);
      link.setAttribute('aria-expanded', String(expanded));
    });
  }

  function openDrawer(trigger) {
    if (dialog.open) return;

    opener = trigger;
    status.textContent = '';

    dialog.showModal();
    setExpanded(true);
    closeButton.focus();
  }

  function announce(message) {
    status.textContent = message;
  }

  function sectionIds() {
    return [
      dialog.dataset.sectionId,
      cartPage()?.dataset.sectionId
    ].filter(Boolean);
  }

  function sectionURL() {
    return window.location.pathname;
  }

  function updateCounter(count) {
    document.querySelectorAll('[data-cart-link]').forEach(link => {
      const counter = link.querySelector('[data-cart-count]');

      if (counter) {
        counter.textContent = String(count);
      }

      link.setAttribute(
        'aria-label',
        `${dialog.dataset.cartLabel} (${count})`
      );
    });
  }

  function extractSection(html, selector) {
    if (typeof html !== 'string') return null;

    const parsed = new DOMParser().parseFromString(
      html,
      'text/html'
    );

    return parsed.querySelector(selector);
  }

  function renderSections(sections) {
    if (!sections) return false;

    const currentDrawer = drawerContent();
    const currentPage = cartPage();

    const nextDrawer = extractSection(
      sections[dialog.dataset.sectionId],
      '[data-cart-drawer-content]'
    );

    if (!currentDrawer || !nextDrawer) return false;

    const count = parseQuantity(nextDrawer.dataset.itemCount);

    if (count === null) return false;

    let nextPage = null;

    if (currentPage) {
      nextPage = extractSection(
        sections[currentPage.dataset.sectionId],
        '[data-cart-section]'
      );

      if (!nextPage) return false;
    }

    currentDrawer.replaceWith(nextDrawer);

    if (currentPage && nextPage) {
      currentPage.replaceWith(nextPage);
    }

    updateCounter(count);
    return true;
  }

  async function refreshSections() {
    const url = new URL(window.location.href);

    url.searchParams.delete('section_id');
    url.searchParams.set('sections', sectionIds().join(','));

    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      cache: 'no-store'
    });

    return response.ok &&
      renderSections(await response.json());
  }

  function setBusy(value) {
    busy = value;

    const content = drawerContent();

    if (!content) return;

    content.setAttribute('aria-busy', String(value));

    if (value) {
      content.querySelectorAll('input, button').forEach(control => {
        if (!control.disabled) {
          control.disabled = true;
          control.dataset.cartLocked = 'true';
        }
      });
    } else {
      content.querySelectorAll('[data-cart-locked]').forEach(control => {
        control.disabled = false;
        delete control.dataset.cartLocked;
      });
    }
  }

  function rememberFocus() {
    const active = document.activeElement;

    if (!dialog.contains(active)) return null;

    return {
      key: active.dataset.lineKey,
      step: active.dataset.cartStep,
      quantity: active.hasAttribute('data-cart-quantity')
    };
  }

  function restoreFocus(previous) {
    if (!dialog.open) return;

    if (previous?.key) {
      const candidate = Array.from(
        dialog.querySelectorAll('[data-line-key]')
      ).find(element => (
        element.dataset.lineKey === previous.key &&
        element.dataset.cartStep === previous.step &&
        element.hasAttribute('data-cart-quantity') ===
          previous.quantity
      ));

      if (candidate && !candidate.disabled) {
        candidate.focus({ preventScroll: true });
        return;
      }
    }

    closeButton.focus({ preventScroll: true });
  }

  async function mutate(url, body, trigger) {
    if (busy) return;

    openDrawer(trigger);

    const previousFocus = rememberFocus();

    setBusy(true);
    announce(dialog.dataset.updatingMessage);

    let error = '';
    let rendered = false;

    try {
      try {
        const headers = {
          Accept: 'application/json'
        };

        if (typeof body === 'string') {
          headers['Content-Type'] = 'application/json';
        }

        const response = await fetch(url, {
          method: 'POST',
          headers,
          body
        });

        const data = await response.json();

        if (response.ok) {
          rendered = renderSections(data.sections);
        } else {
          error = typeof data.description === 'string'
            ? data.description
            : dialog.dataset.errorMessage;
        }
      } catch {
        error = dialog.dataset.errorMessage;
      }

      // A failed response does not prove that the mutation
      // failed. Read the current cart rather than retrying a POST.
      if (!rendered) {
        rendered = await refreshSections();
      }

      if (!rendered) {
        throw new Error('Cart rendering failed.');
      }

      announce(error || dialog.dataset.updatedMessage);
    } catch {
      window.location.assign(dialog.dataset.cartUrl);
    } finally {
      setBusy(false);
      restoreFocus(previousFocus);
    }
  }

  function changeQuantity(key, quantity, trigger) {
    if (!key || quantity === null || busy) return;

    const body = JSON.stringify({
      id: key,
      quantity,
      sections: sectionIds(),
      sections_url: sectionURL()
    });

    mutate(dialog.dataset.changeUrl, body, trigger);
  }

  function commitQuantity(input) {
    const quantity = parseQuantity(input.value);

    if (quantity === null || !input.checkValidity()) {
      input.reportValidity();
      return;
    }

    if (quantity === parseQuantity(input.defaultValue)) {
      return;
    }

    changeQuantity(input.dataset.lineKey, quantity, input);
  }

  document.addEventListener('submit', event => {
    if (event.defaultPrevented) return;

    const form = event.target;

    // Never intercept checkout, app forms or unrelated forms.
    if (!form.matches('.product-form')) return;

    const button = form.querySelector('[data-add-to-cart]');
    const variant = form.querySelector('[data-variant-id]');

    if (
      !button ||
      button.disabled ||
      !variant ||
      variant.disabled ||
      !variant.value ||
      !form.checkValidity() ||
      (event.submitter && event.submitter !== button)
    ) {
      return;
    }

    event.preventDefault();

    if (busy) return;

    const data = new FormData(form);

    data.set('sections', sectionIds().join(','));
    data.set('sections_url', sectionURL());

    mutate(dialog.dataset.addUrl, data, button);
  });

  document.addEventListener('click', event => {
    const link = event.target.closest?.('[data-cart-link]');

    if (!link || event.defaultPrevented || !plainClick(event)) {
      return;
    }

    event.preventDefault();
    openDrawer(link);
  });

  dialog.addEventListener('click', event => {
    const stepButton = event.target.closest?.('[data-cart-step]');
    const removeLink = event.target.closest?.('[data-cart-remove]');

    if (stepButton) {
      event.preventDefault();

      if (busy) return;

      const input = stepButton.closest('.cart-quantity')
        ?.querySelector('[data-cart-quantity]');

      if (!input) return;

      const current = parseQuantity(input.value);

      if (current === null) return;

      const next = Math.max(
        0,
        current + Number(stepButton.dataset.cartStep)
      );

      changeQuantity(input.dataset.lineKey, next, stepButton);
      return;
    }

    if (removeLink && plainClick(event)) {
      event.preventDefault();

      if (!busy) {
        changeQuantity(removeLink.dataset.lineKey, 0, removeLink);
      }

      return;
    }

    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();

      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {
        dialog.close();
      }
    }
  });

  dialog.addEventListener('change', event => {
    if (!busy && event.target.matches('[data-cart-quantity]')) {
      commitQuantity(event.target);
    }
  });

  dialog.addEventListener('keydown', event => {
    if (
      event.key === 'Enter' &&
      event.target.matches('[data-cart-quantity]')
    ) {
      event.preventDefault();

      if (!busy) commitQuantity(event.target);
    }
  });

  dialog.addEventListener('submit', event => {
    if (busy || event.submitter?.name !== 'checkout') {
      event.preventDefault();
    }
  });

  closeButton.addEventListener('click', () => {
    dialog.close();
  });

  dialog.addEventListener('close', () => {
    setExpanded(false);

    if (opener?.isConnected && !opener.disabled) {
      opener.focus({ preventScroll: true });
    } else {
      document.querySelector('[data-cart-link]')?.focus();
    }

    opener = null;
  });

  setExpanded(false);
}

if (typeof document !== 'undefined') {
  initializeCart();
}
