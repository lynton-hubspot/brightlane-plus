(function () {
  "use strict";

  // This defines global utility functions you could use in modules. Access them outside this file as window.themeUtility.
  const utility = {
    /**
     * Announce something using the theme's aria-live regions.
     * @param {string} message The message to announce
     * @param {string} type Either "polite" or "assertive".
     */
    announce: (message = '', type = 'polite') => {
      const el = document.getElementById(`aria-live-${type}`);
      if (el) el.innerText = message;
    },
    isNumeric: value => !isNaN(parseFloat(value)) && isFinite(value),
    insertUrlParam: (key, value) => {
      if (history.pushState) {
        let searchParams = new URLSearchParams(window.location.search);
        if (value) {
          searchParams.set(key, value);
        } else {
          searchParams.delete(key);
        }
        let newUrl = `${window.location.protocol}//${window.location.host + window.location.pathname}`;
        if (searchParams.toString().length > 0) {
          newUrl += '?' + searchParams.toString();
        }
        window.history.replaceState({path: newUrl}, '', newUrl);
      }
    },
    getUrlParam: (key, defaultValue) => {
      const query = window.location.search.substring(1);
      const vars = query.split("&");
      for (var i = 0; i < vars.length; i++) {
        const pair = vars[i].split("=");
        if (pair[0] === key) {
          var value = decodeURIComponent(pair[1].replace(/\+/g, '%20'));
          if (value === 'true') return true;
          if (utility.isNumeric(value)) return parseFloat(value);
          return value;
        }
      }
      return typeof defaultValue !== 'undefined' ? defaultValue : false;
    },
    isMobile: matchMedia('(max-width: 767px)'),
    // From http://benalman.com/projects/jquery-throttle-debounce-plugin/
    throttle: (delay, no_trailing, callback, debounce_mode) => {
      // After wrapper has stopped being called, this timeout ensures that
      // `callback` is executed at the proper times in `throttle` and `end`
      // debounce modes.
      var timeout_id,

        // Keep track of the last time `callback` was executed.
        last_exec = 0;

      // `no_trailing` defaults to falsy.
      if ( typeof no_trailing !== 'boolean' ) {
        debounce_mode = callback;
        callback = no_trailing;
        no_trailing = undefined;
      }

      // The `wrapper` function encapsulates all of the throttling / debouncing
      // functionality and when executed will limit the rate at which `callback`
      // is executed.
      var wrapper = function() {
        var that = this,
          elapsed = +new Date() - last_exec,
          args = arguments;

        // Execute `callback` and update the `last_exec` timestamp.
        function exec() {
          last_exec = +new Date();
          callback.apply( that, args );
        }

        // If `debounce_mode` is true (at_begin) this is used to clear the flag
        // to allow future `callback` executions.
        function clear() {
          timeout_id = undefined;
        }

        if ( debounce_mode && !timeout_id ) {
          // Since `wrapper` is being called for the first time and
          // `debounce_mode` is true (at_begin), execute `callback`.
          exec();
        }

        // Clear any existing timeout.
        if (timeout_id) clearTimeout( timeout_id );

        if ( debounce_mode === undefined && elapsed > delay ) {
          // In throttle mode, if `delay` time has been exceeded, execute
          // `callback`.
          exec();

        } else if ( no_trailing !== true ) {
          // In trailing throttle mode, since `delay` time has not been
          // exceeded, schedule `callback` to execute `delay` ms after most
          // recent execution.
          //
          // If `debounce_mode` is true (at_begin), schedule `clear` to execute
          // after `delay` ms.
          //
          // If `debounce_mode` is false (at end), schedule `callback` to
          // execute after `delay` ms.
          timeout_id = setTimeout( debounce_mode ? clear : exec, debounce_mode === undefined ? delay - elapsed : delay );
        }
      };

      // Return the wrapper function.
      return wrapper;
    },
    debounce: (delay, at_begin, callback) => {
      return callback === undefined ? utility.throttle( delay, at_begin, false ) : utility.throttle( delay, callback, at_begin !== false );
    },
    /**
     * Returns an element when passed either an element OR a selector.
     * @param {string|Element} element The element or selector to use.
     * @param {Element} scope If element is a selector, then scope dictates where to use querySelector.
     * @returns {Element}
     */
    element: (element, scope = document) => {
      if (scope !== document) scope = utility.element(scope);
      if (typeof element === 'string') return scope.querySelector(element);
      return element;
    },
    /**
     * Gets keyboard-focusable elements within a specified element
     * @param {Element} element element
     * @returns {Array}
     */
    getFocusable: (element = document) => [...element.querySelectorAll(
      'a[href], button, input, textarea, select, details, [tabindex]:not([tabindex="-1"])'
    )].filter(el => !el.hasAttribute('disabled') && !el.getAttribute("aria-hidden") && !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length)),
    /**
     * Trap focus inside a modal so user doesn't enter into the rest of the site while modal is still open.
     * @param {string|Element} modal The element that should
     * @param {(string|Element)} [firstFocus] The selector or element within the modal the user should be moved to first.
     * @returns {function} The function to clear the trap.
     */
    trapFocus: (modal, firstFocus) => {
      modal = utility.element(modal);
      const setTrap = event => {
        const isTabPressed = event.key === 'Tab' || event.keyCode === 9;
        if (!isTabPressed) return;

        // We should get the focusable elements on each keypress, because they might change.
        const focusableElements = utility.getFocusable(modal);
        const firstFocusableElement = focusableElements[0];
        const lastFocusableElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey) { // if shift key pressed for shift + tab combination
          if (document.activeElement === firstFocusableElement || document.activeElement === modal) {
            event.preventDefault();
            lastFocusableElement.focus(); // add focus for the last focusable element
          }
        } else { // if tab key is pressed
          if (document.activeElement === lastFocusableElement || document.activeElement === modal) { // if focused has reached to last focusable element then focus first focusable element after pressing tab
            event.preventDefault();
            firstFocusableElement.focus(); // add focus for the first focusable element
          }
        }
      };

      document.addEventListener('keydown', setTrap);

      requestAnimationFrame(() => {
        firstFocus = utility.element(firstFocus, modal);
        if (!firstFocus) firstFocus = utility.getFocusable(modal)[0];
        firstFocus?.focus();
      });

      return () => document.removeEventListener('keydown', setTrap);
    },
    /**
     * Open a URL in a popup window without browser chrome.
     * @param {string} url The URL to open.
     * @param {int} width
     * @param {int} height
     */
    popup: (url, width, height) => {
      // This function will open a window at the specified size in the center of the user's monitor.
      const dualLeft = typeof window.screenLeft !== 'undefined' ? window.screenLeft : screen.left;
      const dualTop = typeof window.screenTop !== 'undefined' ? window.screenTop : screen.top;
      const screenWidth = window.innerWidth ? window.innerWidth : document.documentElement.clientWidth ? document.documentElement.clientWidth : screen.width;
      const screenHeight = window.innerHeight ? window.innerHeight : document.documentElement.clientHeight ? document.documentElement.clientHeight : screen.height;
      const left = (screenWidth / 2) - (width / 2) + dualLeft;
      const top = (screenHeight /2) - (height / 2) + dualTop;
      const newWindow = window.open(
        url,
        "",
        `menubar=no,toolbar=no,resizable=yes,scrollbars=yes,width=${width},height=${height},top=${top},left=${left}`
      );

      if (newWindow.focus) newWindow.focus();
    },
    insetLabels: () => {
      const checkField = (field, input) => {
        const hasPlaceholder = input.classList.contains('is-placeholder') || input.getAttribute('placeholder');
        const isFocused = document.activeElement === input || hasPlaceholder || input.value;

        field.classList.toggle('hs-input-focused', isFocused);
        field.classList.toggle('hs-input-blurred', !isFocused);
      };

      window.addEventListener('message', ({ data: { type, eventName, id } }) => {
        if (type === 'hsFormCallback' && eventName === 'onFormReady') {
          const form = document.querySelector(`.hs-form[data-form-id="${id}"]:not(.hs-form-init)`);
          const dependents = form.querySelectorAll('.hs-dependent-field');

          const fieldListeners = () => {
            form.querySelectorAll('.hs-form-field').forEach(field => {
              const input = field.querySelector('.hs-input');
              checkField(field, input);

              input.addEventListener('change', () => checkField(field, input));
              input.addEventListener('focus', () => requestAnimationFrame(() => checkField(field, input)));
              input.addEventListener('blur', () => requestAnimationFrame(() => checkField(field, input)));
            });
          };

          // Create observer instance that will rerun field listeners on mutation
          const observer = new MutationObserver(function() {
            fieldListeners();
          });

          // Observe form to listen for addition of dependent fields
          observer.observe(form, { subtree: false, childList: true });

          fieldListeners();

          requestAnimationFrame(() => form.classList.add('hs-form-init'));
        }
      });
    },
    animate: (animations) => {
      if (!animations) {
        animations = document.querySelectorAll(".animate");
      }

      const options = {threshold: 0};

      const callback = (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate--active');
            return;
          }
        });
      };

      if (animations.length > 0) {
        const observer = new IntersectionObserver(callback, options);

        Array.from(animations).forEach((animation) => observer.observe(animation));
      }
    },
    clickControl: (items) => {
      if (!items) {
        items = document.querySelectorAll('.click-control-item');
      }

      const middleClick = new MouseEvent( "click", { "button": 1, "which": 2 });

      items.forEach(item => {
        let link = item.querySelector('.click-control-element');
        if (!link) return;
        let isDragging = false;

        item.style.cursor = 'pointer';
        item.addEventListener('mousedown', () => isDragging = false);
        item.addEventListener('mousemove', () => isDragging = true);
        item.addEventListener('mouseup', (e) => {
          if (!isDragging) {
            if (e.which == 1) {
              link.click();
            } else if (e.which == 2) {
              link.dispatchEvent(middleClick);
            }
          }

          isDragging = false;
        });
      });
    },
    multiEventListener(listeners, handler, options) {
      // listeners should be an array containing objects with elements and their events
      // e.g. [{'element': 'window', 'events': ['resize', 'load']}, {'element': 'document', 'events': ['DOMContentLoaded']}]

      listeners.forEach(listener => {
        const element = listener.element;
        const events = listener.events;

        events.forEach(event => {
          switch(event) {
            case "none":
              handler();
              break;
            case "resize":
              element.addEventListener(event, utility.debounce(50, false, handler), options);
              break;
            case "scroll":
              element.addEventListener(event, utility.throttle(20, false, handler), options);
              break;
            default:
              element.addEventListener(event, handler, options);
          }
        });
      });
    }
  };

  window.themeUtility = utility;

  // Set header height
  const setHeaderHeight = () => {
    const header = document.querySelector('#site-header');
    let headerHeight = 0;

    if (header) {
      headerHeight = document.querySelector('#site-header').offsetHeight;
    }

    document.documentElement.style.setProperty('--header-height', headerHeight + "px");
    window.themeVars.headerHeight = headerHeight;
  };

  window.themeUtility.multiEventListener([{'element': document, 'events': ['DOMContentLoaded']}, {'element': window, 'events': ['load', 'resize']}], setHeaderHeight);

  // On Document Load
  document.addEventListener('DOMContentLoaded', function () {
    // Email preferences fake labels
    const items = document.querySelectorAll('.email-prefs .item-inner');

    if(items) {
      items.forEach(item => {
        const fakeLabel = item.querySelector('.fakelabel span');
        const input = item.querySelector('input');
        const label = document.createElement('label');
        const labelText = document.createTextNode(fakeLabel.innerHTML);

        label.appendChild(labelText);
        label.setAttribute('for', input.getAttribute('id'));
        fakeLabel.remove();
        input.after(label);
      });
    }

    // Load animations on scroll
    window.themeUtility.animate();

    // Load Sliders
    var sliders = document.querySelectorAll(".splide");

    if (sliders.length > 0) {
      Array.from(sliders).forEach(function(item, key) {
        const sliderIdName = 'slider' + key;
        const sliderId = '#' + sliderIdName;

        item.id = sliderIdName;

        const slider = new Splide(sliderId);
        slider.on('mounted', () => {
          const clickControl = slider.root.querySelectorAll('.click-control-item');
          if (clickControl.length > 0) utility.clickControl(clickControl);
        });
        slider.mount();
      });
    }

    // Social Sharing init
    const sharing = document.querySelectorAll('.social-media--sharing .social-media__service');

    if (sharing.length > 0) {
      sharing.forEach(link => {
        if (link.href.indexOf('mailto:') === 0) return;

        link.addEventListener('click', event => {
          event.preventDefault();
          utility.popup(link.href, 500, 500);
        });
      });
    }

    // Control video popups
    const videoPopups = document.querySelectorAll('.theme-video-thumbnail, .theme-video-link');

    if (videoPopups) {
      Array.from(videoPopups).forEach(function(video) {
        // The element which triggers the modal. Should usually be a <button> with an aria-controls attribute.
        const trigger = video;

        // Find actual modal. It should have a wrapper targetted with aria-controls, and that wrapper should contain an element with role="dialog"
        const wrapper = document.getElementById(trigger.getAttribute('aria-controls'));
        const dialog = wrapper.querySelector('[role="dialog"]');

        const video_embed_iframe = dialog.querySelector('iframe');

        if (video_embed_iframe) {
          let video_embed_src = video_embed_iframe.getAttribute('src');

          if (video_embed_src.includes('youtube')) {
            video_embed_src = video_embed_src.split('?')[0];
            video_embed_iframe.setAttribute('src', video_embed_src + "?enablejsapi=1");
          }
        }

        const embed = dialog.querySelector('.theme-video-embed')?.innerHTML;
        const screen = embed && dialog.querySelector('.theme-video-embed__screen');

        // You can also include a close button.
        const closeButton = dialog.querySelector('.dialog__close');

        // Set these up to handle focus management
        let lastFocus = null;
        let clearTrap = null;

        // Set up the event listeners
        trigger.addEventListener('click', (event) => {
          event.preventDefault();
          open();
        });

        dialog.addEventListener('click', (event) => {
          event.stopPropagation();
        });

        wrapper.addEventListener('click', (event) => {
          close();
        });

        if (closeButton) {
          closeButton.addEventListener('click', (event) => {
            event.preventDefault();
            close();
          });
        }

        const handleEsc = (event) => {
          if (event.code === 'Escape') {
            event.preventDefault();
            close();
          }
        };

        function open() {
          document.documentElement.classList.add('dialog-active');
          wrapper.classList.add('active');
          lastFocus = document.activeElement;
          clearTrap = window.themeUtility.trapFocus(dialog, dialog);
          document.addEventListener('keydown', handleEsc);

          if (embed) screen.innerHTML = embed;

          const event = new Event('dialog.open');
          trigger.dispatchEvent(event);
        }

        function close() {
          document.documentElement.classList.remove('dialog-active');
          wrapper.classList.remove('active');
          if (lastFocus) lastFocus.focus();
          else trigger.focus();
          document.removeEventListener('keydown', handleEsc);
          if (clearTrap) clearTrap();

          if (embed) screen.innerHTML = '';

          const event = new Event('dialog.close');
          trigger.dispatchEvent(event);
        }
      });
    }
  });

  // Change HubSpot Image Gallery arrows
  window.addEventListener('load', event => {
    const hbsptGalleries = document.querySelectorAll('.hs_cos_gallery_main');
    const hbsptGalleriesSVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="var(--menu-link-color)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-chevron-down"><polyline points="6 9 12 15 18 9"></polyline></svg>';

    if (hbsptGalleries.length > 0) {
      hbsptGalleries.forEach(gallery => {
        gallery.querySelector('.slick-prev').innerHTML = hbsptGalleriesSVG;
        gallery.querySelector('.slick-next').innerHTML = hbsptGalleriesSVG;
      });
    }
  });
})();
