/**
 * RELAX Canvas - Appearance Controller
 *
 * Two distinct appearances: Coast and Tide.
 * No external dependencies.
 */

const STORAGE_KEY = 'relax:appearance';

const VALID_PREFERENCES = ['coast', 'tide'];

export function normalizePreference(
  value,
  fallback = 'coast'
) {
  if (VALID_PREFERENCES.includes(value)) {
    return value;
  }

  return VALID_PREFERENCES.includes(fallback)
    ? fallback
    : 'coast';
}

function initializeAppearance() {
  const root = document.documentElement;

  const isThemeEditor =
    root.dataset.themeEditor === 'true';

  const defaultPreference = normalizePreference(
    root.dataset.defaultAppearance
  );

  let preference = normalizePreference(
    root.dataset.appearancePreference,
    defaultPreference
  );

  function syncControls() {
    document.querySelectorAll(
      '[data-relax-appearance]'
    ).forEach(control => {
      if (
        control instanceof HTMLInputElement &&
        control.type === 'radio'
      ) {
        control.checked = control.value === preference;
      } else {
        control.value = preference;
      }

      const container = control.closest(
        '[data-appearance-control]'
      );

      if (container) {
        container.hidden = false;
      }
    });
  }

  function apply(nextPreference, persist = false) {
    preference = normalizePreference(
      nextPreference,
      defaultPreference
    );

    root.dataset.appearancePreference = preference;
    root.dataset.appearance = preference;

    if (persist && !isThemeEditor) {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          preference
        );
      } catch {
        // Appearance still works without storage.
      }
    }

    syncControls();
  }

  document.addEventListener('change', event => {
    const control = event.target;

    if (
      control.matches?.('[data-relax-appearance]') &&
      (
        control instanceof HTMLSelectElement ||
        (
          control instanceof HTMLInputElement &&
          control.type === 'radio' &&
          control.checked
        )
      )
    ) {
      apply(control.value, true);
    }
  });

  window.addEventListener('storage', event => {
    if (
      !isThemeEditor &&
      (event.key === STORAGE_KEY || event.key === null)
    ) {
      apply(event.newValue);
    }
  });

  document.addEventListener(
    'shopify:section:load',
    syncControls
  );

  apply(preference);
}

if (typeof document !== 'undefined') {
  initializeAppearance();
}
