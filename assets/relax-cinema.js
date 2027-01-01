/**
 * RELAX Cinema
 * Deferred YouTube and native video playback.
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
      this.content = this.querySelector('[data-video-content]');
      this.fallbackLink = this.querySelector('[data-video-fallback]');

      this.nativeTemplate = this.querySelector(
        'template[data-video-native]'
      );

      this.nativeVideo = this.nativeTemplate
        ?.content.querySelector('video');

      this.url = youtubeEmbedURL(this.dataset.videoId);

      if (
        !this.playLink ||
        !this.stopButton ||
        !this.stage ||
        (!this.url && !this.nativeVideo)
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
        if (
          event.target instanceof HTMLVideoElement &&
          event.target !== this.frame
        ) {
          this.stop();
        }
      }, {
        ...options,
        capture: true
      });
    }

    play() {
      if (
        this.frame ||
        (!this.url && !this.nativeVideo)
      ) {
        return;
      }

      document.querySelectorAll('relax-video-preview')
        .forEach(player => {
          if (player !== this) {
            player.stop?.();
          }
        });

      document.querySelectorAll('.product-gallery video')
        .forEach(video => video.pause());

      let frame;

      if (this.nativeVideo) {
        frame = this.nativeVideo.cloneNode(true);
        frame.classList.add('cinema-player__native');
        frame.setAttribute(
          'aria-label',
          this.dataset.videoTitle || ''
        );
      } else {
        frame = document.createElement('iframe');

        frame.className = 'cinema-player__iframe';
        frame.title = this.dataset.videoTitle;
        frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        frame.allowFullscreen = true;
        frame.referrerPolicy = 'strict-origin-when-cross-origin';

        // Only load the external player after customer activation.
        frame.src = this.url;
      }

      this.frame = frame;
      this.playLink.hidden = true;
      this.stopButton.hidden = false;

      if (this.content) {
        this.content.hidden = true;
      }

      if (this.fallbackLink) {
        this.fallbackLink.hidden = false;
      }

      this.setAttribute('data-playing', '');
      this.stage.append(frame);

      frame.focus();

      if (frame instanceof HTMLVideoElement) {
        frame.play().catch(() => {
          // Preserve native playback controls when autoplay is blocked.
        });
      }
    }

    stop(restoreFocus = false) {
      if (!this.frame) return;

      if (this.frame instanceof HTMLVideoElement) {
        this.frame.pause();
        this.frame.removeAttribute('src');

        this.frame.querySelectorAll('source')
          .forEach(source => source.remove());

        this.frame.load();
      }

      this.frame.remove();
      this.frame = null;

      this.playLink.hidden = false;
      this.stopButton.hidden = true;

      if (this.content) {
        this.content.hidden = false;
      }

      if (this.fallbackLink) {
        this.fallbackLink.hidden = true;
      }

      this.removeAttribute('data-playing');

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
