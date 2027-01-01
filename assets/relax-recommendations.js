/**
 * RELAX Commerce — Product recommendations
 * Deferred Shopify section rendering.
 */

class RelaxRecommendations extends HTMLElement {
  connectedCallback() {
    if (this.lifecycle || this.loaded) return;

    this.lifecycle = new AbortController();

    if (this.querySelector('[data-recommendation-content]')) {
      this.loaded = true;
      return;
    }

    if (
      this.dataset.designMode === 'true' ||
      !('IntersectionObserver' in window)
    ) {
      this.load();
      return;
    }

    this.observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        this.observer.disconnect();
        this.load();
      }
    }, {
      rootMargin: '300px'
    });

    this.observer.observe(this);
  }

  async load() {
    if (this.pending || this.loaded || !this.dataset.url) {
      return;
    }

    this.pending = true;

    const controller = this.lifecycle;

    try {
      const response = await fetch(this.dataset.url, {
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error('Recommendations unavailable.');
      }

      const html = await response.text();

      const parsed = new DOMParser().parseFromString(
        html,
        'text/html'
      );

      const content = parsed.querySelector(
        '[data-recommendation-content]'
      );

      if (controller.signal.aborted || !this.isConnected) {
        return;
      }

      if (content) {
        this.replaceChildren(content);
      } else {
        this.hidden = true;
      }

      this.loaded = true;
    } catch {
      if (!controller.signal.aborted && this.isConnected) {
        this.hidden = true;
      }
    } finally {
      this.pending = false;
    }
  }

  disconnectedCallback() {
    this.observer?.disconnect();
    this.lifecycle?.abort();
    this.lifecycle = null;
  }
}

if (!customElements.get('relax-recommendations')) {
  customElements.define(
    'relax-recommendations',
    RelaxRecommendations
  );
}
