/**
 * RELAX Cinema
 * Deferred YouTube playback.
 * No external runtime libraries.
 */

export function isYouTubeId(value) {
  return typeof value === 'string' &&
    value.length === 11 &&
    /^[A-Za-z0-9_-]{11}$/.test(value);
}

export function youtubeEmbedURL(id) {
  if (!isYouTubeId(id)) {
    return null;
  }

  const url = new URL(
    `https://www.youtube-nocookie.com/embed/${id}`
  );

  url.searchParams.set('autoplay', '1');
  url.searchParams.set('playsinline', '1');
  url.searchParams.set('rel', '0');

  return url.href;
}

if (typeof HTMLElement !== 'undefined') {
  class RelaxVideoPreview extends HTMLElement {
    connectedCallback() {
      if (this.lifecycle) return;

      this.playLink = this.querySelector('[data-video-play]');
      this.stopButton = this.querySelector('[data-video-stop]');
      this.stage = this.querySelector('[data-video-stage]');
      this.url = youtubeEmbedURL(this.dataset.videoId);

      if (
        !this.playLink ||
        !this.stopButton ||
        !this.stage ||
        !this.url
      ) {
        return;
      }

      this.lifecycle = new AbortController();

      const options = {
        signal: this.lifecycle.signal
      };

      this.playLink.addEventListener('click', event => {
        if (
          event.button !== 0 ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }

        event.preventDefault();
        this.play();
      }, options);

      this.stopButton.addEventListener('click', () => {
        this.stop(true);
      }, options);

      document.addEventListener('play', event => {
        if (event.target instanceof HTMLVideoElement) {
          this.stop();
        }
      }, {
        ...options,
        capture: true
      });
    }

    play() {
      if (this.frame || !this.url) return;

      // Keep only one RELAX Cinema player active.
      document.querySelectorAll('relax-video-preview')
        .forEach(player => {
          if (player !== this) {
            player.stop?.();
          }
        });

      // Pause any native product gallery videos.
      document.querySelectorAll('.product-gallery video')
        .forEach(video => video.pause());

      const frame = document.createElement('iframe');

      frame.className = 'cinema-player__iframe';
      frame.title = this.dataset.videoTitle;
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';

      // No remote request occurs until the customer activates playback.
      frame.src = this.url;

      this.frame = frame;

      this.playLink.hidden = true;
      this.stopButton.hidden = false;
      this.stage.append(frame);

      frame.focus();
    }

    stop(restoreFocus = false) {
      if (!this.frame) return;

      this.frame.remove();
      this.frame = null;

      this.playLink.hidden = false;
      this.stopButton.hidden = true;

      if (restoreFocus) {
        this.playLink.focus({ preventScroll: true });
      }
    }

    disconnectedCallback() {
      this.lifecycle?.abort();
      this.stop();
      this.lifecycle = null;
    }
  }

  if (!customElements.get('relax-video-preview')) {
    customElements.define(
      'relax-video-preview',
      RelaxVideoPreview
    );
  }
}
