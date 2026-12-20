/* RISE theme runtime (no build step). Public API: window.RiseTheme
 *   RiseTheme.addToCart(items, {openDrawer = true})  items = [{id, quantity, properties}]
 *   RiseTheme.refreshCart(), RiseTheme.changeLine(key, quantity), RiseTheme.openDrawer(), RiseTheme.closeDrawer()
 *   RiseTheme.formatMoney(cents [, format]), RiseTheme.getCart()
 * Any <form data-product-form> holding name="id" is submitted through addToCart.
 * After every cart change: document event 'rise:cart-updated' with detail = cart JSON.
 */
(function () {
  'use strict';

  var theme = window.theme || {};
  var routes = theme.routes || {};
  var root = routes.root || '/';
  var CART_SECTIONS = ['cart-drawer', 'cart-icon-bubble'];
  var INSURANCE_KEY = 'rise-insurance';

  function onReady(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  function debounce(fn, wait) {
    var t;
    return function () {
      var args = arguments;
      var self = this;
      clearTimeout(t);
      t = setTimeout(function () {
        fn.apply(self, args);
      }, wait);
    };
  }

  function storage(kind) {
    try {
      var s = window[kind];
      var k = '__rise';
      s.setItem(k, k);
      s.removeItem(k);
      return s;
    } catch (e) {
      return null;
    }
  }
  var session = storage('sessionStorage');

  /* ---------------------------------------------------------------- money */
  function formatMoney(cents, format) {
    if (typeof cents === 'string') cents = cents.replace('.', '');
    cents = Number(cents) || 0;
    format = format || theme.moneyFormat || '${{amount}}';
    function withDelimiters(number, precision, thousands, decimal) {
      thousands = thousands == null ? ',' : thousands;
      decimal = decimal == null ? '.' : decimal;
      var fixed = (number / 100).toFixed(precision);
      var parts = fixed.split('.');
      var dollars = parts[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1' + thousands);
      return dollars + (parts[1] ? decimal + parts[1] : '');
    }
    return format.replace(/\{\{\s*(\w+)\s*\}\}/, function (_, key) {
      switch (key) {
        case 'amount_no_decimals':
          return withDelimiters(cents, 0);
        case 'amount_with_comma_separator':
          return withDelimiters(cents, 2, '.', ',');
        case 'amount_no_decimals_with_comma_separator':
          return withDelimiters(cents, 0, '.', ',');
        case 'amount_with_apostrophe_separator':
          return withDelimiters(cents, 2, "'", '.');
        case 'amount_with_space_separator':
          return withDelimiters(cents, 2, ' ', ',');
        default:
          return withDelimiters(cents, 2);
      }
    });
  }

  /* ---------------------------------------------------------------- cart API */
  function jsonFetch(url, options) {
    options = options || {};
    options.headers = Object.assign({ 'Content-Type': 'application/json', Accept: 'application/json' }, options.headers || {});
    return fetch(url, options).then(function (response) {
      return response.json().then(function (data) {
        if (!response.ok || data.status) {
          var error = new Error(data.description || data.message || theme.strings.cartError || 'Error');
          error.data = data;
          throw error;
        }
        return data;
      });
    });
  }

  function getCart() {
    return jsonFetch((routes.cart || '/cart') + '.js', { method: 'GET' });
  }

  function cartUrl(path) {
    // routes.cart = "/cart" (or "/fr/cart" on a translated market)
    return (routes.cart || '/cart') + path;
  }

  function parseHTML(html) {
    return new DOMParser().parseFromString(html, 'text/html');
  }

  /** Swap the cart drawer + header bubble with Section Rendering API output. */
  function renderSections(sections) {
    if (!sections) return;
    insuranceConfig();
    if (sections['cart-icon-bubble']) {
      var bubbleDoc = parseHTML(sections['cart-icon-bubble']);
      var bubbleSource = bubbleDoc.querySelector('.shopify-section') || bubbleDoc.body;
      document.querySelectorAll('[data-cart-icon-bubble]').forEach(function (el) {
        el.innerHTML = bubbleSource.innerHTML;
      });
    }
    if (sections['cart-drawer']) {
      var drawer = document.querySelector('cart-drawer');
      var drawerDoc = parseHTML(sections['cart-drawer']);
      var next = drawerDoc.querySelector('cart-drawer');
      if (drawer && next) {
        var inner = drawer.querySelector('#CartDrawer');
        var nextInner = next.querySelector('#CartDrawer');
        if (inner && nextInner) inner.innerHTML = nextInner.innerHTML;
        drawer.classList.toggle('is-empty', next.classList.contains('is-empty'));
        if (typeof drawer.afterRender === 'function') drawer.afterRender();
      }
    }
  }

  function fetchSections() {
    var url = window.location.pathname + '?sections=' + CART_SECTIONS.join(',');
    return fetch(url)
      .then(function (r) {
        return r.json();
      })
      .then(renderSections)
      .catch(function () {});
  }

  function dispatchCart(cart) {
    document.dispatchEvent(new CustomEvent('rise:cart-updated', { detail: cart }));
    return cart;
  }

  var refreshing = null;
  function refreshCart() {
    return Promise.all([fetchSections(), getCart()]).then(function (results) {
      var cart = results[1];
      return syncInsurance(cart).then(function (changed) {
        if (changed) return refreshCart();
        dispatchCart(cart);
        return cart;
      });
    });
  }

  function addToCart(items, options) {
    options = options || {};
    var openDrawer = options.openDrawer !== false;
    if (!Array.isArray(items)) items = [items];
    items = items.map(function (item) {
      var clean = { id: Number(item.id), quantity: Number(item.quantity || 1) };
      if (item.properties && Object.keys(item.properties).length) clean.properties = item.properties;
      if (item.selling_plan) clean.selling_plan = item.selling_plan;
      return clean;
    });
    return jsonFetch(cartUrl('/add.js'), {
      method: 'POST',
      body: JSON.stringify({ items: items, sections: CART_SECTIONS, sections_url: window.location.pathname }),
    }).then(function (response) {
      renderSections(response.sections);
      return getCart().then(function (cart) {
        return syncInsurance(cart).then(function (changed) {
          var done = changed ? refreshCart() : Promise.resolve(dispatchCart(cart));
          return done.then(function (finalCart) {
            if (openDrawer) {
              if (theme.cartType === 'drawer' && document.querySelector('cart-drawer')) openDrawerFn();
              else if (theme.cartType === 'page') window.location.href = routes.cart || '/cart';
            }
            return finalCart;
          });
        });
      });
    });
  }

  function changeLine(key, quantity) {
    return jsonFetch(cartUrl('/change.js'), {
      method: 'POST',
      body: JSON.stringify({ id: String(key), quantity: Number(quantity), sections: CART_SECTIONS, sections_url: window.location.pathname }),
    }).then(function (cart) {
      renderSections(cart.sections);
      return syncInsurance(cart).then(function (changed) {
        if (changed) return refreshCart();
        return dispatchCart(cart);
      });
    });
  }

  /* -------------------------------------------- shipping insurance (cart drawer toggle) */
  var insuranceCache = null;
  function insuranceConfig() {
    var el = document.querySelector('[data-insurance-variant]');
    if (el) {
      insuranceCache = {
        id: Number(el.getAttribute('data-insurance-variant')),
        defaultOn: el.getAttribute('data-insurance-default') === 'true',
      };
    }
    return insuranceCache;
  }

  function insuranceWanted(config) {
    var stored = session && session.getItem(INSURANCE_KEY);
    if (stored === 'on') return true;
    if (stored === 'off') return false;
    return config.defaultOn;
  }

  /** Keeps the insurance line in sync with the toggle. Resolves true when the cart was changed. */
  function syncInsurance(cart) {
    var config = insuranceConfig();
    if (!config || !config.id || !cart || !cart.items) return Promise.resolve(false);
    var line = null;
    var others = 0;
    cart.items.forEach(function (item) {
      if (item.variant_id === config.id) line = item;
      else others += item.quantity;
    });
    var wanted = others > 0 && insuranceWanted(config);
    var request = null;
    if (wanted && !line) {
      request = { url: cartUrl('/add.js'), body: { items: [{ id: config.id, quantity: 1 }] } };
    } else if (!wanted && line) {
      request = { url: cartUrl('/change.js'), body: { id: line.key, quantity: 0 } };
    } else if (wanted && line && line.quantity !== 1) {
      request = { url: cartUrl('/change.js'), body: { id: line.key, quantity: 1 } };
    }
    if (!request) return Promise.resolve(false);
    return jsonFetch(request.url, { method: 'POST', body: JSON.stringify(request.body) })
      .then(function () {
        return true;
      })
      .catch(function () {
        return false;
      });
  }

  function setInsurance(on) {
    if (session) session.setItem(INSURANCE_KEY, on ? 'on' : 'off');
    return refreshCart();
  }

  /* ---------------------------------------------------------------- drawer */
  function openDrawerFn() {
    var drawer = document.querySelector('cart-drawer');
    if (drawer && typeof drawer.open === 'function') drawer.open();
    else window.location.href = routes.cart || '/cart';
  }
  function closeDrawerFn() {
    var drawer = document.querySelector('cart-drawer');
    if (drawer && typeof drawer.close === 'function') drawer.close();
  }

  function lockScroll(lock, className) {
    document.body.classList.toggle(className || 'overflow-hidden', lock);
  }

  if (!customElements.get('cart-drawer')) {
    customElements.define(
      'cart-drawer',
      class extends HTMLElement {
        connectedCallback() {
          this.addEventListener('click', this.onClick.bind(this));
          this.addEventListener('change', this.onChange.bind(this));
          this.addEventListener('keyup', function (e) {
            if (e.key === 'Escape') this.close();
          }.bind(this));
          this.afterRender();
        }
        open() {
          this.classList.add('animate', 'active');
          lockScroll(true);
          this.startTimer();
          var inner = this.querySelector('.drawer__inner');
          if (inner) setTimeout(function () { inner.focus({ preventScroll: true }); }, 50);
        }
        close() {
          this.classList.remove('active');
          lockScroll(false);
        }
        afterRender() {
          this.startTimer();
        }
        startTimer() {
          var timer = this.querySelector('countdown-timer');
          if (timer && typeof timer.start === 'function') timer.start(!this.classList.contains('is-empty'));
        }
        busy(el) {
          var item = el && el.closest('.cart-item');
          if (item) item.classList.add('cart-item--busy');
        }
        onClick(event) {
          var t = event.target;
          if (t.closest('[data-drawer-close]') || t.id === 'CartDrawer-Overlay') {
            event.preventDefault();
            this.close();
            return;
          }
          var remove = t.closest('[data-line-remove]');
          if (remove) {
            event.preventDefault();
            this.busy(remove);
            changeLine(remove.getAttribute('data-line-remove'), 0);
            return;
          }
          var qtyButton = t.closest('[data-qty-step]');
          if (qtyButton) {
            event.preventDefault();
            var input = qtyButton.closest('quantity-input').querySelector('input');
            var next = Math.max(0, Number(input.value) + Number(qtyButton.getAttribute('data-qty-step')));
            input.value = next;
            this.busy(qtyButton);
            changeLine(input.getAttribute('data-line-key'), next);
            return;
          }
          var upsell = t.closest('[data-upsell-add]');
          if (upsell) {
            event.preventDefault();
            var box = upsell.closest('[data-upsell]');
            var select = box.querySelector('select');
            var id = select ? select.value : box.getAttribute('data-variant-id');
            upsell.classList.add('loading');
            addToCart([{ id: id, quantity: 1 }], { openDrawer: false }).catch(function (err) {
              upsell.classList.remove('loading');
              alert(err.message);
            });
            return;
          }
          var toggle = t.closest('[data-insurance-toggle]');
          if (toggle) {
            event.preventDefault();
            var on = toggle.getAttribute('aria-pressed') !== 'true';
            toggle.setAttribute('aria-pressed', String(on));
            var wrap = toggle.closest('cart-drawer-upsell');
            if (wrap) wrap.setAttribute('data-selected', String(on));
            setInsurance(on);
          }
        }
        onChange(event) {
          var t = event.target;
          if (t.matches('input[data-line-key]')) {
            this.busy(t);
            changeLine(t.getAttribute('data-line-key'), Math.max(0, parseInt(t.value, 10) || 0));
          }
          if (t.matches('[data-upsell] select')) {
            var box = t.closest('[data-upsell]');
            var option = t.options[t.selectedIndex];
            var price = box.querySelector('.regular-price');
            var compare = box.querySelector('.compare-price');
            var img = box.querySelector('.upsell__image__img');
            if (price && option.dataset.price) price.textContent = option.dataset.price;
            if (compare) compare.textContent = option.dataset.compare || '';
            if (img && option.dataset.image) img.src = option.dataset.image;
          }
        }
      }
    );
  }

  /* Cart reserved for mm:ss — end time kept in sessionStorage so re-renders don't restart it. */
  if (!customElements.get('countdown-timer')) {
    customElements.define(
      'countdown-timer',
      class extends HTMLElement {
        start(running) {
          clearInterval(this._interval);
          var duration = Number(this.getAttribute('data-duration') || 300);
          var key = 'rise-cart-timer-end';
          if (!running) {
            if (session) session.removeItem(key);
            this.render(duration);
            return;
          }
          var end = session && Number(session.getItem(key));
          if (!end) {
            end = Date.now() + duration * 1000;
            if (session) session.setItem(key, String(end));
          }
          var tick = function () {
            var left = Math.max(0, Math.round((end - Date.now()) / 1000));
            this.render(left);
            if (!left) clearInterval(this._interval);
          }.bind(this);
          tick();
          this._interval = setInterval(tick, 1000);
        }
        render(seconds) {
          var mm = String(Math.floor(seconds / 60)).padStart(2, '0');
          var ss = String(seconds % 60).padStart(2, '0');
          this.textContent = mm + ':' + ss;
        }
        disconnectedCallback() {
          clearInterval(this._interval);
        }
      }
    );
  }

  /* ---------------------------------------------------------------- cart page */
  if (!customElements.get('cart-items')) {
    customElements.define(
      'cart-items',
      class extends HTMLElement {
        connectedCallback() {
          this.update = debounce(this.update.bind(this), 300);
          this.addEventListener('change', function (e) {
            if (e.target.matches('input[data-line-key]')) this.update(e.target.getAttribute('data-line-key'), e.target.value);
          }.bind(this));
          this.addEventListener('click', function (e) {
            var step = e.target.closest('[data-qty-step]');
            var remove = e.target.closest('[data-line-remove]');
            if (step) {
              e.preventDefault();
              var input = step.closest('quantity-input').querySelector('input');
              input.value = Math.max(0, Number(input.value) + Number(step.getAttribute('data-qty-step')));
              this.update(input.getAttribute('data-line-key'), input.value);
            } else if (remove) {
              e.preventDefault();
              this.update(remove.getAttribute('data-line-remove'), 0);
            }
          }.bind(this));
          this._onCart = function () {
            this.reload();
          }.bind(this);
          document.addEventListener('rise:cart-updated', this._onCart);
        }
        disconnectedCallback() {
          document.removeEventListener('rise:cart-updated', this._onCart);
        }
        update(key, quantity) {
          this.classList.add('cart__items--disabled');
          changeLine(key, Math.max(0, parseInt(quantity, 10) || 0)).catch(function (err) {
            var errors = document.getElementById('cart-errors');
            if (errors) errors.textContent = err.message;
          });
        }
        reload() {
          var ids = [];
          document.querySelectorAll('[data-cart-section]').forEach(function (el) {
            ids.push(el.getAttribute('data-cart-section'));
          });
          if (!ids.length) return;
          fetch(window.location.pathname + '?sections=' + ids.join(','))
            .then(function (r) { return r.json(); })
            .then(function (data) {
              ids.forEach(function (id) {
                var target = document.querySelector('[data-cart-section="' + id + '"]');
                if (!target || !data[id]) return;
                var source = parseHTML(data[id]).querySelector('[data-cart-section="' + id + '"]');
                if (source) target.innerHTML = source.innerHTML;
                if (source) target.className = source.className;
              });
              this.classList.remove('cart__items--disabled');
            }.bind(this));
        }
      }
    );
  }

  /* ---------------------------------------------------------------- product forms */
  function serializeProductForm(form) {
    var data = new FormData(form);
    var item = { id: data.get('id'), quantity: Number(data.get('quantity') || 1), properties: {} };
    data.forEach(function (value, key) {
      var m = key.match(/^properties\[(.+)\]$/);
      if (m && value !== '') item.properties[m[1]] = value;
    });
    if (data.get('selling_plan')) item.selling_plan = data.get('selling_plan');
    return item;
  }

  function setButtonLoading(button, loading) {
    if (!button) return;
    button.classList.toggle('loading', loading);
    button.setAttribute('aria-disabled', String(loading));
    var spinner = button.querySelector('.loading-overlay__spinner');
    if (spinner) spinner.classList.toggle('hidden', !loading);
  }

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!form.matches || !form.matches('form[data-product-form]')) return;
    if (!form.querySelector('[name="id"]')) return;
    event.preventDefault();
    var button = form.querySelector('[type="submit"]') || event.submitter;
    if (button && button.getAttribute('aria-disabled') === 'true') return;
    var errorBox = form.querySelector('[data-form-error]');
    if (errorBox) {
      errorBox.textContent = '';
      errorBox.hidden = true;
    }
    setButtonLoading(button, true);
    addToCart([serializeProductForm(form)])
      .then(function () {
        var modal = form.closest('quick-add-modal');
        if (modal) modal.hide();
      })
      .catch(function (err) {
        if (errorBox) {
          errorBox.textContent = err.message;
          errorBox.hidden = false;
        } else {
          alert(err.message);
        }
      })
      .finally(function () {
        setButtonLoading(button, false);
      });
  });

  /* -------------------------------------------------- quick add (product cards) */
  if (!customElements.get('quick-add-modal')) {
    customElements.define(
      'quick-add-modal',
      class extends HTMLElement {
        connectedCallback() {
          this.addEventListener('click', function (e) {
            if (e.target === this || e.target.closest('[data-modal-close]')) this.hide();
          }.bind(this));
          this.addEventListener('change', this.onOption.bind(this));
          this.addEventListener('keyup', function (e) {
            if (e.key === 'Escape') this.hide();
          }.bind(this));
        }
        show(opener) {
          this.opener = opener;
          if (this.parentElement !== document.body) document.body.appendChild(this);
          this.setAttribute('open', '');
          lockScroll(true);
          var content = this.querySelector('[role="dialog"]');
          if (content) content.focus({ preventScroll: true });
        }
        hide() {
          this.removeAttribute('open');
          lockScroll(false);
          if (this.opener) this.opener.focus({ preventScroll: true });
        }
        onOption() {
          var variants = JSON.parse((this.querySelector('[data-variants]') || {}).textContent || '[]');
          var selected = Array.prototype.map.call(this.querySelectorAll('fieldset'), function (fs) {
            var checked = fs.querySelector('input:checked');
            return checked ? checked.value : null;
          });
          var variant = variants.find(function (v) {
            return v.options.every(function (o, i) { return selected[i] == null || o === selected[i]; });
          });
          var input = this.querySelector('input[name="id"]');
          var button = this.querySelector('[type="submit"]');
          var price = this.querySelector('[data-quick-price]');
          var image = this.querySelector('[data-quick-image]');
          if (!variant) {
            if (button) {
              button.disabled = true;
              button.querySelector('span').textContent = theme.strings.unavailable;
            }
            return;
          }
          input.value = variant.id;
          if (button) {
            button.disabled = !variant.available;
            button.querySelector('span').textContent = variant.available ? theme.strings.addToCart : theme.strings.soldOut;
          }
          if (price) {
            var sale = variant.compare_at_price && variant.compare_at_price > variant.price;
            var priceEl = price.querySelector('.price') || price;
            priceEl.classList.toggle('price--on-sale', !!sale);
            priceEl.classList.toggle('price--sold-out', !variant.available);
            price.querySelectorAll('[data-price-current]').forEach(function (el) { el.textContent = formatMoney(variant.price); });
            price.querySelectorAll('[data-price-compare]').forEach(function (el) { el.textContent = sale ? formatMoney(variant.compare_at_price) : ''; });
          }
          if (image && variant.image) image.src = variant.image;
        }
      }
    );
  }

  document.addEventListener('click', function (event) {
    var opener = event.target.closest('[data-quick-add-open]');
    if (!opener) return;
    event.preventDefault();
    var modal = document.getElementById(opener.getAttribute('data-quick-add-open'));
    if (modal && modal.show) modal.show(opener);
  });

  /* ---------------------------------------------------------------- header */
  if (!customElements.get('sticky-header')) {
    customElements.define(
      'sticky-header',
      class extends HTMLElement {
        connectedCallback() {
          this.header = this.closest('.section-header') || this.parentElement;
          this.type = this.getAttribute('data-sticky-type') || 'on-scroll-up';
          if (this.type === 'none') return;
          this.header.classList.add('shopify-section-header-sticky');
          this.current = 0;
          var rect = this.header.getBoundingClientRect();
          this.top = rect.top + window.scrollY;
          this.bottom = this.top + rect.height;
          this.onScroll = this.onScroll.bind(this);
          window.addEventListener('scroll', this.onScroll, { passive: true });
        }
        disconnectedCallback() {
          window.removeEventListener('scroll', this.onScroll);
        }
        onScroll() {
          var h = this.header;
          var y = window.scrollY;
          if (this.type === 'always') {
            h.classList.toggle('scrolled-past-header', y > this.bottom);
            return;
          }
          if (document.body.classList.contains('overflow-hidden') || document.body.classList.contains('overflow-hidden-tablet')) return;
          if (y > this.current && y > this.bottom) {
            h.classList.add('scrolled-past-header');
            requestAnimationFrame(function () { h.classList.add('shopify-section-header-hidden', 'shopify-section-header-sticky'); });
          } else if (y < this.current && y > this.bottom) {
            h.classList.add('scrolled-past-header');
            requestAnimationFrame(function () {
              h.classList.add('shopify-section-header-sticky', 'animate');
              h.classList.remove('shopify-section-header-hidden');
            });
          } else if (y <= this.top) {
            h.classList.remove('scrolled-past-header');
            requestAnimationFrame(function () {
              h.classList.remove('shopify-section-header-hidden', 'animate');
              h.classList.add('shopify-section-header-sticky');
            });
          }
          this.current = y;
        }
      }
    );
  }

  /** <details> with the theme's two-phase open/close (details[open].menu-opening). */
  function bindDetails(details, options) {
    options = options || {};
    var summary = details.querySelector(':scope > summary');
    function open() {
      details.setAttribute('open', '');
      summary.setAttribute('aria-expanded', 'true');
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { details.classList.add('menu-opening'); });
      });
      if (options.onOpen) options.onOpen();
    }
    function close() {
      details.classList.remove('menu-opening');
      summary.setAttribute('aria-expanded', 'false');
      setTimeout(function () {
        if (!details.classList.contains('menu-opening')) details.removeAttribute('open');
      }, 200);
      if (options.onClose) options.onClose();
    }
    summary.addEventListener('click', function (e) {
      e.preventDefault();
      if (details.hasAttribute('open') && details.classList.contains('menu-opening')) close();
      else open();
    });
    details.addEventListener('keyup', function (e) {
      if (e.key === 'Escape' && details.hasAttribute('open')) {
        close();
        summary.focus();
      }
    });
    return { open: open, close: close };
  }

  if (!customElements.get('header-drawer')) {
    customElements.define(
      'header-drawer',
      class extends HTMLElement {
        connectedCallback() {
          var details = this.querySelector('details');
          if (!details) return;
          var section = this.closest('.section-header');
          var api = bindDetails(details, {
            onOpen: function () {
              document.body.classList.add('overflow-hidden-tablet');
              if (section) section.classList.add('menu-open');
            },
            onClose: function () {
              document.body.classList.remove('overflow-hidden-tablet');
              if (section) section.classList.remove('menu-open');
            },
          });
          this.querySelectorAll('[data-drawer-close]').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
              e.preventDefault();
              api.close();
            });
          });
          window.matchMedia('(min-width: 990px)').addEventListener('change', function (mq) {
            if (mq.matches && details.hasAttribute('open')) api.close();
          });
        }
      }
    );
  }

  if (!customElements.get('details-modal')) {
    customElements.define(
      'details-modal',
      class extends HTMLElement {
        connectedCallback() {
          var details = this.querySelector('details');
          if (!details) return;
          var input = this.querySelector('input[type="search"]');
          var api = bindDetails(details, {
            onOpen: function () {
              document.body.classList.add('overflow-hidden');
              if (input) setTimeout(function () { input.focus(); }, 50);
            },
            onClose: function () {
              document.body.classList.remove('overflow-hidden');
            },
          });
          this.querySelectorAll('.modal-overlay, [data-modal-close]').forEach(function (el) {
            el.addEventListener('click', function (e) {
              e.preventDefault();
              api.close();
            });
          });
        }
      }
    );
  }

  document.addEventListener('click', function (event) {
    var cartLink = event.target.closest('[data-cart-drawer-open]');
    if (!cartLink || theme.cartType !== 'drawer' || !document.querySelector('cart-drawer')) return;
    event.preventDefault();
    openDrawerFn();
  });

  /* ---------------------------------------------------------------- media gallery (featured product) */
  if (!customElements.get('media-gallery')) {
    customElements.define(
      'media-gallery',
      class extends HTMLElement {
        connectedCallback() {
          this.viewer = this.querySelector('[data-gallery-viewer]');
          this.thumbs = this.querySelector('[data-gallery-thumbs]');
          if (!this.viewer) return;
          this.addEventListener('click', function (e) {
            var thumb = e.target.closest('[data-thumb-index]');
            if (thumb) {
              e.preventDefault();
              this.show(Number(thumb.getAttribute('data-thumb-index')));
            }
            var step = e.target.closest('[data-thumbs-step]');
            if (step && this.thumbs) {
              var first = this.thumbs.firstElementChild;
              var gap = parseFloat(getComputedStyle(this.thumbs).columnGap) || 0;
              this.thumbs.scrollBy({ left: Number(step.getAttribute('data-thumbs-step')) * 3 * (first.offsetWidth + gap), behavior: 'smooth' });
            }
          }.bind(this));
          this.viewer.addEventListener('scroll', debounce(this.onViewerScroll.bind(this), 60), { passive: true });
          if (this.thumbs) {
            this.updateArrows = this.updateArrows.bind(this);
            this.thumbs.addEventListener('scroll', debounce(this.updateArrows, 60), { passive: true });
            window.addEventListener('resize', this.updateArrows);
            this.updateArrows();
          }
        }
        show(index) {
          var slides = this.viewer.children;
          var slide = slides[index];
          if (!slide) return;
          Array.prototype.forEach.call(slides, function (s, i) { s.classList.toggle('is-active', i === index); });
          this.viewer.scrollTo({ left: slide.offsetLeft - this.viewer.firstElementChild.offsetLeft, behavior: 'smooth' });
          this.setActiveThumb(index);
        }
        setActiveThumb(index) {
          if (!this.thumbs) return;
          var buttons = this.thumbs.querySelectorAll('[data-thumb-index]');
          buttons.forEach(function (b, i) {
            if (i === index) b.setAttribute('aria-current', 'true');
            else b.removeAttribute('aria-current');
          });
          var item = buttons[index] && buttons[index].parentElement;
          if (item) {
            var visible = item.offsetLeft >= this.thumbs.scrollLeft && item.offsetLeft + item.offsetWidth <= this.thumbs.scrollLeft + this.thumbs.clientWidth + 10;
            if (!visible) this.thumbs.scrollTo({ left: item.offsetLeft, behavior: 'smooth' });
          }
        }
        onViewerScroll() {
          if (!this.viewer.clientWidth) return;
          var index = Math.round(this.viewer.scrollLeft / this.viewer.clientWidth);
          this.setActiveThumb(index);
        }
        updateArrows() {
          var prev = this.querySelector('[data-thumbs-step="-1"]');
          var next = this.querySelector('[data-thumbs-step="1"]');
          var t = this.thumbs;
          if (prev) prev.disabled = t.scrollLeft <= 1;
          if (next) next.disabled = t.scrollLeft + t.clientWidth >= t.scrollWidth - 1;
        }
      }
    );
  }

  if (!customElements.get('product-modal')) {
    customElements.define(
      'product-modal',
      class extends HTMLElement {
        connectedCallback() {
          this.addEventListener('click', function (e) {
            if (e.target.closest('[data-modal-close]') || e.target.closest('.product-media-modal__content')) this.hide();
          }.bind(this));
          this.addEventListener('keyup', function (e) {
            if (e.key === 'Escape') this.hide();
          }.bind(this));
        }
        show(index) {
          this.setAttribute('open', '');
          lockScroll(true);
          var target = this.querySelector('[data-media-index="' + index + '"]');
          this.querySelectorAll('[data-media-index]').forEach(function (el) { el.classList.toggle('active', el === target); });
          if (target) target.scrollIntoView();
          var dialog = this.querySelector('[role="dialog"]');
          if (dialog) dialog.focus({ preventScroll: true });
        }
        hide() {
          this.removeAttribute('open');
          lockScroll(false);
        }
      }
    );
  }

  document.addEventListener('click', function (event) {
    var opener = event.target.closest('[data-media-modal-open]');
    if (!opener) return;
    event.preventDefault();
    var modal = document.getElementById(opener.getAttribute('data-media-modal-open'));
    if (modal && modal.show) modal.show(Number(opener.getAttribute('data-media-index') || 0));
  });

  /* ---------------------------------------------------------------- horizontal sliders (mobile arrows) */
  document.addEventListener('click', function (event) {
    var button = event.target.closest('[data-slider-step]');
    if (!button) return;
    var scope = button.closest('[data-slider]');
    var list = scope && scope.querySelector('[data-slider-list]');
    var item = list && list.firstElementChild;
    if (!item) return;
    var gap = parseFloat(getComputedStyle(list).columnGap) || 15;
    list.scrollBy({ left: Number(button.getAttribute('data-slider-step')) * (item.offsetWidth + gap), behavior: 'smooth' });
  });

  function initSliderArrows(scope) {
    (scope || document).querySelectorAll('[data-slider]').forEach(function (slider) {
      var list = slider.querySelector('[data-slider-list]');
      if (!list || slider._riseSlider) return;
      slider._riseSlider = true;
      var update = function () {
        var prev = slider.querySelector('[data-slider-step="-1"]');
        var next = slider.querySelector('[data-slider-step="1"]');
        if (prev) prev.disabled = list.scrollLeft <= 1;
        if (next) next.disabled = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
      };
      list.addEventListener('scroll', debounce(update, 50), { passive: true });
      window.addEventListener('resize', update);
      update();
    });
  }

  /* ---------------------------------------------------------------- collection / search facets */
  if (!customElements.get('facet-filters-form')) {
    customElements.define(
      'facet-filters-form',
      class extends HTMLElement {
        connectedCallback() {
          var form = this.querySelector('form');
          if (!form) return;
          this.form = form;
          this.submit = debounce(this.submit.bind(this), 600);
          var manual = this.hasAttribute('data-manual');
          form.addEventListener('input', function (e) {
            if (!manual && e.target.matches('input[type="number"], input[type="checkbox"]')) this.submit();
          }.bind(this));
          form.addEventListener('change', function (e) {
            if (!manual && e.target.matches('select')) this.submit();
          }.bind(this));
          form.addEventListener('submit', function (e) {
            e.preventDefault();
            this.submit();
          }.bind(this));
          this.querySelectorAll('details.facets__disclosure').forEach(function (details) {
            details.addEventListener('toggle', function () {
              if (!details.open) return;
              var close = function (ev) {
                if (!details.contains(ev.target)) {
                  details.removeAttribute('open');
                  document.removeEventListener('click', close);
                }
              };
              setTimeout(function () { document.addEventListener('click', close); });
            });
          });
        }
        submit() {
          var params = new URLSearchParams();
          new FormData(this.form).forEach(function (value, key) {
            if (value !== '') params.append(key, value);
          });
          var url = window.location.pathname + '?' + params.toString();
          var grid = document.getElementById('ProductGridContainer');
          if (grid) grid.classList.add('loading');
          window.location.assign(url);
        }
      }
    );
  }

  /* Price range slider: two handles bound to the GTE / LTE number fields. */
  if (!customElements.get('price-range')) {
    customElements.define(
      'price-range',
      class extends HTMLElement {
        connectedCallback() {
          this.min = this.querySelector('input[name="filter.v.price.gte"]');
          this.max = this.querySelector('input[name="filter.v.price.lte"]');
          this.track = this.querySelector('.price-slider__track');
          this.range = this.querySelector('.price-slider__range');
          this.hMin = this.querySelector('.price-slider__handle--min');
          this.hMax = this.querySelector('.price-slider__handle--max');
          this.limit = Number(this.getAttribute('data-max')) || 0;
          if (!this.min || !this.max || !this.track) return;
          [this.min, this.max].forEach(function (input) {
            input.addEventListener('input', this.paint.bind(this));
          }.bind(this));
          [['min', this.hMin], ['max', this.hMax]].forEach(function (pair) {
            if (pair[1]) pair[1].addEventListener('pointerdown', this.drag.bind(this, pair[0]));
          }.bind(this));
          this.paint();
        }
        values() {
          var lo = this.min.value === '' ? 0 : Number(this.min.value);
          var hi = this.max.value === '' ? this.limit : Number(this.max.value);
          return [lo, hi];
        }
        paint() {
          var v = this.values();
          var pct = function (n) { return this.limit ? Math.min(100, Math.max(0, (n / this.limit) * 100)) : 0; }.bind(this);
          if (this.range) {
            this.range.style.left = pct(v[0]) + '%';
            this.range.style.right = 100 - pct(v[1]) + '%';
          }
          if (this.hMin) this.hMin.style.left = pct(v[0]) + '%';
          if (this.hMax) this.hMax.style.left = pct(v[1]) + '%';
          var lMin = this.querySelector('[data-label="min"]');
          var lMax = this.querySelector('[data-label="max"]');
          if (lMin) lMin.textContent = v[0];
          if (lMax) lMax.textContent = v[1];
        }
        drag(which, event) {
          event.preventDefault();
          var handle = event.currentTarget;
          handle.setPointerCapture(event.pointerId);
          var move = function (e) {
            var rect = this.track.getBoundingClientRect();
            var value = Math.round(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)) * this.limit);
            var v = this.values();
            if (which === 'min') this.min.value = Math.min(value, v[1]) || '';
            else this.max.value = Math.max(value, v[0]) >= this.limit ? '' : Math.max(value, v[0]);
            this.paint();
          }.bind(this);
          var up = function () {
            handle.removeEventListener('pointermove', move);
            handle.removeEventListener('pointerup', up);
            this.min.dispatchEvent(new Event('input', { bubbles: true }));
          }.bind(this);
          handle.addEventListener('pointermove', move);
          handle.addEventListener('pointerup', up);
        }
      }
    );
  }

  function initMobileFacets() {
    document.querySelectorAll('.mobile-facets__wrapper > details').forEach(function (details) {
      if (details._rise) return;
      details._rise = true;
      var api = bindDetails(details, {
        onOpen: function () { document.body.classList.add('overflow-hidden-mobile'); },
        onClose: function () { document.body.classList.remove('overflow-hidden-mobile'); },
      });
      details.querySelectorAll('[data-facets-close]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          api.close();
        });
      });
    });
    document.querySelectorAll('.mobile-facets__details').forEach(function (details) {
      if (details._rise) return;
      details._rise = true;
      var wrapper = details.closest('.mobile-facets__item-wrapper');
      details.addEventListener('toggle', function () {
        details.classList.toggle('menu-opening', details.open);
        if (wrapper) wrapper.classList.toggle('is-open', details.open);
      });
    });
  }

  /* ---------------------------------------------------------------- quantity inputs on product pages */
  document.addEventListener('click', function (event) {
    var button = event.target.closest('quantity-input [data-qty-step]');
    if (!button || button.closest('cart-drawer') || button.closest('cart-items')) return;
    event.preventDefault();
    var input = button.closest('quantity-input').querySelector('input');
    var min = Number(input.min || 1);
    input.value = Math.max(min, Number(input.value || 1) + Number(button.getAttribute('data-qty-step')));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });

  /* ---------------------------------------------------------------- scroll to top */
  if (!customElements.get('scroll-to-top')) {
    customElements.define(
      'scroll-to-top',
      class extends HTMLElement {
        connectedCallback() {
          var button = this.querySelector('button');
          if (!button) return;
          var offset = Number(this.getAttribute('data-offset') || 400);
          var check = function () { button.style.display = window.scrollY > offset ? '' : 'none'; };
          button.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
          window.addEventListener('scroll', check, { passive: true });
          check();
        }
      }
    );
  }

  /* ---------------------------------------------------------------- Mystery Discount popup */
  if (!customElements.get('promo-popup')) {
    customElements.define(
      'promo-popup',
      class extends HTMLElement {
        connectedCallback() {
          this.key = 'rise-promo-popup-dismissed';
          this.answer = '';
          var design = !!(window.Shopify && window.Shopify.designMode);
          this.addEventListener('click', this.onClick.bind(this));
          this.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') this.dismiss();
          }.bind(this));
          var form = this.closest('form') || this.querySelector('form');
          if (form) form.addEventListener('submit', this.onSubmit.bind(this));
          if (this.getAttribute('data-posted') === 'true') {
            if (session) session.setItem(this.key, '1');
            this.open();
            this.step('done');
            return;
          }
          if (this.hasAttribute('data-disabled') && !design) return;
          if (!design && session && session.getItem(this.key) === '1') return;
          if (!design && this.getAttribute('data-test-mode') !== 'true') {
            var delay = Number(this.getAttribute('data-delay') || 5) * 1000;
            this._timer = setTimeout(this.open.bind(this), delay);
          }
          if (design) {
            document.addEventListener('shopify:section:select', function (e) {
              if (this.closest('.shopify-section') && this.closest('.shopify-section').id === 'shopify-section-' + e.detail.sectionId) this.open();
            }.bind(this));
            document.addEventListener('shopify:section:deselect', function () { this.close(); }.bind(this));
          }
        }
        disconnectedCallback() {
          clearTimeout(this._timer);
        }
        open() {
          this.hidden = false;
          this.setAttribute('open', '');
          this.answer = '';
          this.step(this.querySelector('[data-step="quiz"]') ? 'quiz' : 'email');
          var dialog = this.querySelector('[role="dialog"]');
          if (dialog) dialog.focus({ preventScroll: true });
        }
        close() {
          this.removeAttribute('open');
          this.hidden = true;
        }
        dismiss() {
          if (session) session.setItem(this.key, '1');
          this.close();
        }
        step(name) {
          this.querySelectorAll('[data-step]').forEach(function (el) {
            el.hidden = el.getAttribute('data-step') !== name;
          });
          var focus = this.querySelector('[data-step="' + name + '"] input[type="email"]');
          if (focus) setTimeout(function () { focus.focus(); }, 50);
        }
        onClick(event) {
          var t = event.target;
          if (t.closest('[data-popup-close]')) {
            event.preventDefault();
            this.dismiss();
            return;
          }
          var answer = t.closest('[data-answer]');
          if (answer) {
            event.preventDefault();
            this.answer = answer.getAttribute('data-answer') || '';
            this.step('email');
          }
        }
        onSubmit(event) {
          event.preventDefault();
          var form = event.currentTarget;
          var email = form.querySelector('input[type="email"]');
          var value = (email.value || '').trim();
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            email.classList.add('promo-popup__input--error');
            email.setAttribute('aria-invalid', 'true');
            return;
          }
          email.classList.remove('promo-popup__input--error');
          var tags = form.querySelector('input[name="contact[tags]"]');
          var base = tags.getAttribute('data-base-tags') || '';
          tags.value = [base, this.answer].filter(Boolean).join(', ');
          var button = form.querySelector('[type="submit"]');
          if (button) button.disabled = true;
          var done = function () {
            if (session) session.setItem(this.key, '1');
            this.querySelectorAll('[data-email-echo]').forEach(function (el) { el.textContent = value; });
            this.step('done');
          }.bind(this);
          fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'text/html' } })
            .then(function (response) {
              // Shopify may answer with a bot challenge page: fall back to a regular submit.
              if (response.url && response.url.indexOf('/challenge') !== -1) {
                if (session) session.setItem(this.key, '1');
                form.submit();
                return;
              }
              done();
            }.bind(this))
            .catch(function () {
              form.submit();
            });
        }
      }
    );
  }

  /* ---------------------------------------------------------------- forms: newsletter success scroll */
  onReady(function () {
    initSliderArrows();
    initMobileFacets();
    var success = document.querySelector('.newsletter-form__message--success, .form-status');
    if (success && window.location.search.indexOf('customer_posted=true') !== -1) {
      success.scrollIntoView({ block: 'center' });
    }
    if (window.location.search.indexOf('contact_posted=true') !== -1) {
      var contact = document.querySelector('.contact-from__success-container');
      if (contact) contact.scrollIntoView({ block: 'center' });
    }
  });

  document.addEventListener('shopify:section:load', function (event) {
    initSliderArrows(event.target);
    initMobileFacets();
  });

  /* ---------------------------------------------------------------- public API */
  window.RiseTheme = Object.assign(window.RiseTheme || {}, {
    addToCart: addToCart,
    refreshCart: refreshCart,
    changeLine: changeLine,
    getCart: getCart,
    openDrawer: openDrawerFn,
    closeDrawer: closeDrawerFn,
    formatMoney: formatMoney,
    setInsurance: setInsurance,
    debounce: debounce,
  });
})();
