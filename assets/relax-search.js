/**
 * RELAX Discover - Predictive search
 * Native Shopify storefront APIs.
 */

class RelaxPredictiveSearch extends HTMLElement {
  connectedCallback() {
    if (this.lifecycle) {
      return;
    }

    this.input = this.querySelector('[data-search-input]');
    this.results = this.querySelector('[data-search-results]');
    this.status = this.querySelector('[data-search-status]');
    this.disclosure = this.querySelector('details');

    if (
      !this.input ||
      !this.results ||
      !this.status ||
      !this.disclosure ||
      !this.dataset.endpoint
    ) {
      return;
    }

    this.lifecycle = new AbortController();

    const options = {
      signal: this.lifecycle.signal
    };

    this.input.addEventListener('input', () => {
      this.scheduleSearch();
    }, options);

    this.disclosure.addEventListener('toggle', () => {
      if (this.disclosure.open) {
        this.input.focus();

        if (this.input.value.trim().length >= 2) {
          this.scheduleSearch();
        }
      } else {
        this.clearResults();
      }
    }, options);

    this.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && this.disclosure.open) {
        event.preventDefault();
        this.disclosure.open = false;
        this.disclosure.querySelector('summary')?.focus();
      }
    }, options);

    document.addEventListener('click', (event) => {
      if (
        this.disclosure.open &&
        !this.contains(event.target)
      ) {
        this.disclosure.open = false;
      }
    }, options);
  }

  clearResults() {
    clearTimeout(this.timer);
    this.request?.abort();

    this.results?.replaceChildren();

    if (this.results) {
      this.results.hidden = true;
    }

    if (this.status) {
      this.status.textContent = '';
    }
  }

  scheduleSearch() {
    this.clearResults();

    const query = this.input.value.trim();

    if (query.length < 2) {
      return;
    }

    this.timer = setTimeout(() => {
      this.fetchResults(query);
    }, 250);
  }

  async fetchResults(query) {
    const request = new AbortController();
    this.request = request;

    this.status.textContent = this.dataset.loadingMessage;

    const url = new URL(
      this.dataset.endpoint,
      window.location.origin
    );

    url.searchParams.set('q', query);
    url.searchParams.set('section_id', 'predictive-search');

    url.searchParams.set(
      'resources[type]',
      'product,collection,page,article'
    );

    url.searchParams.set('resources[limit]', '4');

    try {
      const response = await fetch(url, {
        signal: request.signal
      });

      if (!response.ok) {
        throw new Error('Predictive search request failed.');
      }

      const html = await response.text();

      const documentFragment = new DOMParser().parseFromString(
        html,
        'text/html'
      );

      const incoming = documentFragment.querySelector(
        '[data-predictive-results]'
      );

      if (!incoming) {
        throw new Error('Predictive search results missing.');
      }

      if (
        request.signal.aborted ||
        this.request !== request ||
        this.input.value.trim() !== query ||
        !this.disclosure.open ||
        !this.isConnected
      ) {
        return;
      }

      this.results.replaceChildren(incoming);
      this.results.hidden = false;

      this.status.textContent =
        incoming.dataset.announcement || '';
    } catch (error) {
      if (
        request.signal.aborted ||
        this.request !== request ||
        !this.isConnected
      ) {
        return;
      }

      this.status.textContent = this.dataset.errorMessage;
    }
  }

  disconnectedCallback() {
    this.lifecycle?.abort();
    this.clearResults();
    this.lifecycle = null;
  }
}

if (!customElements.get('relax-predictive-search')) {
  customElements.define(
    'relax-predictive-search',
    RelaxPredictiveSearch
  );
}
