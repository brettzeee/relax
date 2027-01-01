/**
 * RELAX Commerce
 * Product media gallery.
 * No external runtime dependencies.
 */

class RelaxProductGallery extends HTMLElement {
  connectedCallback() {
    if (this.lifecycle) {
      return;
    }

    this.track = this.querySelector('[data-gallery-track]');

    if (!this.track) {
      return;
    }

    this.items = Array.from(
      this.track.querySelectorAll('.product-gallery__item')
    );

    this.controls = this.querySelector('[data-gallery-controls]');
    this.previous = this.querySelector('[data-gallery-previous]');
    this.next = this.querySelector('[data-gallery-next]');
    this.counter = this.querySelector('[data-gallery-counter]');

    this.thumbnails = Array.from(
      this.querySelectorAll('[data-gallery-thumbnail]')
    );

    if (this.items.length < 2) {
      return;
    }

    this.lifecycle = new AbortController();
    this.frame = null;
    this.activeIndex = -1;

    const options = {
      signal: this.lifecycle.signal
    };

    if (this.controls) {
      this.controls.hidden = false;
    }

    this.previous?.addEventListener('click', () => {
      this.goTo(this.activeIndex - 1);
    }, options);

    this.next?.addEventListener('click', () => {
      this.goTo(this.activeIndex + 1);
    }, options);

    this.track.addEventListener('scroll', () => {
      this.scheduleUpdate();
    }, {
      ...options,
      passive: true
    });

    this.track.addEventListener('keydown', (event) => {
      // Do not intercept native video player keyboard controls.
      if (event.target !== this.track) {
        return;
      }

      const rtl = getComputedStyle(this.track).direction === 'rtl';

      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault();
          this.goTo(this.activeIndex + (rtl ? 1 : -1));
          break;

        case 'ArrowRight':
          event.preventDefault();
          this.goTo(this.activeIndex + (rtl ? -1 : 1));
          break;

        case 'Home':
          event.preventDefault();
          this.goTo(0);
          break;

        case 'End':
          event.preventDefault();
          this.goTo(this.items.length - 1);
          break;
      }
    }, options);

    for (const thumbnail of this.thumbnails) {
      thumbnail.addEventListener('click', (event) => {
        if (
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }

        const index = this.items.findIndex(
          item => item.dataset.mediaId === thumbnail.dataset.mediaId
        );

        if (index < 0) {
          return;
        }

        event.preventDefault();
        this.goTo(index);
      }, options);
    }

    window.addEventListener('resize', () => {
      this.scheduleUpdate();
    }, options);

    this.updateActive();
  }

  scheduleUpdate() {
    if (this.frame !== null) {
      return;
    }

    this.frame = requestAnimationFrame(() => {
      this.frame = null;
      this.updateActive();
    });
  }

  updateActive() {
    const bounds = this.track.getBoundingClientRect();
    const center = bounds.left + bounds.width / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    this.items.forEach((item, index) => {
      const rect = item.getBoundingClientRect();
      const itemCenter = rect.left + rect.width / 2;
      const distance = Math.abs(itemCenter - center);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    this.setActive(closestIndex);
  }

  setActive(index) {
    if (index === this.activeIndex) {
      return;
    }

    this.activeIndex = index;
    const currentMedia = this.items[index]?.dataset.mediaId;

    for (const thumbnail of this.thumbnails) {
      if (thumbnail.dataset.mediaId === currentMedia) {
        thumbnail.setAttribute('aria-current', 'true');
      } else {
        thumbnail.removeAttribute('aria-current');
      }
    }

    if (this.counter) {
      this.counter.textContent =
        `${index + 1} / ${this.items.length}`;
    }

    if (this.previous) {
      this.previous.disabled = index === 0;
    }

    if (this.next) {
      this.next.disabled = index === this.items.length - 1;
    }

    this.pauseInactiveVideos(index);
  }

  pauseInactiveVideos(activeIndex) {
    this.items.forEach((item, index) => {
      if (index === activeIndex) {
        return;
      }

      item.querySelectorAll('video').forEach(video => {
        video.pause();
      });
    });
  }

  goTo(index) {
    const targetIndex = Math.max(
      0,
      Math.min(index, this.items.length - 1)
    );

    const item = this.items[targetIndex];

    if (!item) {
      return;
    }

    const trackBounds = this.track.getBoundingClientRect();
    const itemBounds = item.getBoundingClientRect();

    const rtl = getComputedStyle(this.track).direction === 'rtl';

    const distance = rtl
      ? itemBounds.right - trackBounds.right
      : itemBounds.left - trackBounds.left;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    this.pauseInactiveVideos(targetIndex);

    this.track.scrollBy({
      left: distance,
      behavior: reduceMotion ? 'auto' : 'smooth'
    });
  }

  disconnectedCallback() {
    this.lifecycle?.abort();

    if (this.frame !== null && this.frame !== undefined) {
      cancelAnimationFrame(this.frame);
    }

    this.querySelectorAll('video').forEach(video => {
      video.pause();
    });

    if (this.controls) {
      this.controls.hidden = true;
    }

    this.lifecycle = null;
    this.frame = null;
  }
}

if (!customElements.get('relax-product-gallery')) {
  customElements.define(
    'relax-product-gallery',
    RelaxProductGallery
  );
}

/**
 * RELAX Commerce - Contextual variant selection
 */

class RelaxProduct extends HTMLElement {
  connectedCallback() {
    if (this.lifecycle) {
      return;
    }

    this.lifecycle = new AbortController();
    this.pending = false;

    const options = {
      signal: this.lifecycle.signal
    };

    this.addEventListener('click', (event) => {
      const link = event.target.closest?.('[data-variant-option]');

      if (
        !link ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const destination = new URL(
        link.href,
        window.location.origin
      );

      const productUrl = new URL(
        this.dataset.productUrl,
        window.location.origin
      );

      // Preserve ordinary navigation for sibling products
      // and other destinations.
      if (
        destination.origin !== window.location.origin ||
        destination.pathname !== productUrl.pathname
      ) {
        return;
      }

      event.preventDefault();

      if (this.pending) {
        return;
      }

      const view = new URL(window.location.href)
        .searchParams.get('view');

      if (view && !destination.searchParams.has('view')) {
        destination.searchParams.set('view', view);
      }

      this.updateProduct(destination, link);
    }, options);

    this.addEventListener('submit', (event) => {
      if (this.pending && event.target.matches('.product-form')) {
        event.preventDefault();
      }
    }, options);
  }

  async updateProduct(destination, selectedLink) {
    this.pending = true;
    this.setAttribute('aria-busy', 'true');

    const button = this.querySelector('[data-add-to-cart]');
    const variantField = this.querySelector('[data-variant-id]');
    const status = this.querySelector('[data-variant-status]');

    this.querySelector('[data-accelerated-checkout]')
      ?.setAttribute('inert', '');

    const selection = {
      position: selectedLink.dataset.optionPosition,
      value: selectedLink.dataset.optionValueId
    };

    // Never permit a stale variant to be purchased while
    // a new selection is being resolved.
    if (button) {
      button.disabled = true;
    }

    if (variantField) {
      variantField.disabled = true;
    }

    if (status) {
      status.textContent = status.dataset.loadingMessage;
    }

    const request = new AbortController();
    this.request = request;

    const url = new URL(destination);

    url.searchParams.set(
      'section_id',
      this.dataset.sectionId
    );

    try {
      const response = await fetch(url, {
        signal: request.signal
      });

      if (!response.ok) {
        throw new Error('Product update failed.');
      }

      const html = await response.text();

      const parsed = new DOMParser().parseFromString(
        html,
        'text/html'
      );

      const incoming = Array.from(
        parsed.querySelectorAll('relax-product')
      ).find(element => {
        return element.dataset.sectionId === this.dataset.sectionId;
      });

      if (!incoming) {
        throw new Error('Updated product section missing.');
      }

      if (request.signal.aborted || !this.isConnected) {
        return;
      }

      // Preserve the resolved product URL for sharing
      // and browser refreshes.
      window.history.replaceState(
        window.history.state,
        '',
        destination.href
      );

      this.replaceWith(incoming);

      // Restore keyboard focus to the selected option.
      const focusTarget = Array.from(
        incoming.querySelectorAll('[data-variant-option]')
      ).find(link => {
        return (
          link.dataset.optionPosition === selection.position &&
          link.dataset.optionValueId === selection.value
        );
      });

      focusTarget?.focus({ preventScroll: true });

      const newStatus = incoming.querySelector('[data-variant-status]');

      if (newStatus) {
        newStatus.textContent = newStatus.dataset.updatedMessage;
      }
    } catch (error) {
      if (request.signal.aborted || !this.isConnected) {
        return;
      }

      // Fall back to native product navigation rather than
      // restoring a potentially stale purchase form.
      window.location.assign(destination.href);
    }
  }

  disconnectedCallback() {
    this.lifecycle?.abort();
    this.request?.abort();
    this.lifecycle = null;
  }
}

if (!customElements.get('relax-product')) {
  customElements.define(
    'relax-product',
    RelaxProduct
  );
}
