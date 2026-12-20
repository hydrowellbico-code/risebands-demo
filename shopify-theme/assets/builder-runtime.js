/* RISE advertorials (Replo / GemPages captures) - vanilla port of src/components/builder/BuilderRuntime.tsx.
 * Re-implements what the stripped builder runtimes did on top of the static markup:
 * lazy media, carousels, accordions, countdowns, add-to-cart buttons and the Kaching quantity-breaks block.
 * Variants are never hard-coded: they are resolved at runtime from /products/<handle>.js
 * (handle = the section's product setting, carried by [data-product-handle]). */
(function () {
  'use strict';

  var productCache = {};

  function rootUrl() {
    var root = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || '/';
    return root.replace(/\/?$/, '/');
  }

  function fetchProduct(handle) {
    if (!handle) return Promise.reject(new Error('no product handle'));
    if (!productCache[handle]) {
      productCache[handle] = fetch(rootUrl() + 'products/' + encodeURIComponent(handle) + '.js', {
        headers: { Accept: 'application/json' },
      }).then(function (res) {
        if (!res.ok) throw new Error('product ' + handle + ' not found');
        return res.json();
      });
      productCache[handle].catch(function () {
        delete productCache[handle];
      });
    }
    return productCache[handle];
  }

  function addItems(items, openDrawer) {
    if (window.RiseTheme && typeof window.RiseTheme.addToCart === 'function') {
      return window.RiseTheme.addToCart(items, { openDrawer: openDrawer });
    }
    return fetch(rootUrl() + 'cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ items: items }),
    }).then(function (res) {
      if (!res.ok) throw new Error('cart/add failed');
      return res.json();
    });
  }

  function money(cents, noDecimals) {
    var text;
    if (window.RiseTheme && typeof window.RiseTheme.formatMoney === 'function') {
      text = window.RiseTheme.formatMoney(Math.round(cents));
    } else {
      text = '$' + (Math.round(cents) / 100).toFixed(2);
    }
    return noDecimals ? text.replace(/([.,])00(?!\d)/, '') : text;
  }

  function readData(el, attr) {
    try {
      return JSON.parse(el.getAttribute(attr || 'gp-data') || '');
    } catch (e) {
      return null;
    }
  }

  function firstAvailable(product) {
    var variants = product.variants || [];
    for (var i = 0; i < variants.length; i++) if (variants[i].available) return variants[i];
    return variants[0];
  }

  /* ---------- Kaching quantity breaks (port of KachingBundles + ProductContext) ---------- */

  function discounted(bar, price) {
    switch (bar.discountType) {
      case 'amount':
        return Math.max(0, price - bar.discountValue * 100);
      case 'percentage':
        return price * (1 - bar.discountValue / 100);
      case 'fixed':
        return (bar.discountValue * 100) / Math.max(1, bar.quantity);
      default:
        return price;
    }
  }

  function findVariant(product, options) {
    return (product.variants || []).filter(function (v) {
      return (v.options || []).every(function (value, i) {
        return value === options[i];
      });
    })[0];
  }

  function escapeHtml(text) {
    return String(text == null ? '' : text).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  if (!customElements.get('rise-adv-kaching')) {
    customElements.define(
      'rise-adv-kaching',
      class extends HTMLElement {
        connectedCallback() {
          if (this._ready) return;
          this._ready = true;
          var script = this.querySelector('script[data-kaching-config]');
          try {
            this.config = JSON.parse(script ? script.textContent : '{}');
          } catch (e) {
            this.config = { bars: [] };
          }
          this.block = this.querySelector('.kaching-bundles__block');
          var self = this;
          fetchProduct(this.dataset.productHandle)
            .then(function (product) {
              self.product = product;
              self.init();
            })
            .catch(function () {
              self.hidden = true;
            });
        }

        init() {
          var cfg = this.config;
          var bars = cfg.bars || [];
          var pre = bars.filter(function (b) {
            return b.id === cfg.preselected;
          })[0] || bars[0];
          this.options = (firstAvailable(this.product) || {}).options || [];
          this.barId = pre ? pre.id : null;
          this.itemOptions = this.freshItems(pre ? pre.quantity : 1);
          this.render();
          var self = this;
          this.addEventListener('change', function (event) {
            var t = event.target;
            if (t.matches('.kaching-bundles__bar-radio')) {
              self.selectBar(t.value);
            } else if (t.matches('.kaching-bundles__bar-variant-select')) {
              var item = Number(t.dataset.item);
              var option = Number(t.dataset.option);
              self.itemOptions[item][option] = t.value;
              self.render();
            }
          });
        }

        freshItems(quantity) {
          var base = this.options;
          return Array.from({ length: quantity }, function () {
            return base.slice();
          });
        }

        selectBar(id) {
          var bar = this.bar(id);
          if (!bar) return;
          this.barId = id;
          this.itemOptions = this.freshItems(bar.quantity);
          this.render();
        }

        bar(id) {
          return (this.config.bars || []).filter(function (b) {
            return b.id === id;
          })[0];
        }

        pricing(bar) {
          var product = this.product;
          var base = this.options;
          var selected = bar.id === this.barId && this.config.differentVariants;
          var items = this.itemOptions;
          var variants = Array.from({ length: bar.quantity }, function (_, i) {
            var opts = selected && items[i] ? items[i] : base;
            return findVariant(product, opts) || findVariant(product, base) || product.variants[0];
          });
          var unitPrices = variants.map(function (v) {
            return discounted(bar, v.price);
          });
          var total = unitPrices.reduce(function (a, b) {
            return a + b;
          }, 0);
          var compare = variants.reduce(function (sum, v) {
            return sum + (v.compare_at_price || v.price);
          }, 0);
          return { total: total, compare: compare, saved: Math.max(0, compare - total), unitPrices: unitPrices, variants: variants };
        }

        render() {
          var cfg = this.config;
          var product = this.product;
          var self = this;
          var pickable = (product.options || [])
            .map(function (o, i) {
              return { name: o.name || o, values: o.values || [], index: i };
            })
            .filter(function (o) {
              return o.values.length > 1;
            });
          var html = (cfg.bars || [])
            .map(function (bar) {
              var selected = bar.id === self.barId;
              var p = self.pricing(bar);
              var label = (bar.label || '').replace('{{saved_total}}', money(p.saved, cfg.noDecimals));
              var showSelects =
                selected && cfg.differentVariants && pickable.length && (bar.quantity > 1 || cfg.showVariantsForSingleQuantity);
              var selects = '';
              if (showSelects) {
                selects =
                  '<div class="kaching-bundles__bar-variants">' +
                  pickable
                    .map(function (option) {
                      var rows = '';
                      for (var item = 0; item < bar.quantity; item++) {
                        var current = (self.itemOptions[item] || [])[option.index] || option.values[0];
                        rows +=
                          '<div class="kaching-bundles__bar-variant">' +
                          (bar.quantity > 1 ? '<div class="kaching-bundles__bar-variant-number">#' + (item + 1) + '</div>' : '') +
                          '<select class="kaching-bundles__bar-variant-select" data-item="' + item + '" data-option="' + option.index +
                          '" aria-label="' + escapeHtml(option.name + ' #' + (item + 1)) + '">' +
                          option.values
                            .map(function (v) {
                              return '<option value="' + escapeHtml(v) + '"' + (v === current ? ' selected' : '') + '>' + escapeHtml(v) + '</option>';
                            })
                            .join('') +
                          '</select></div>';
                      }
                      return (
                        '<div class="kaching-bundles__bar-variants-option"><div class="kaching-bundles__bar-variants-option-name">' +
                        escapeHtml(option.name) + '</div>' + rows + '</div>'
                      );
                    })
                    .join('') +
                  '</div>';
              }
              return (
                '<label class="kaching-bundles__bar' + (selected ? ' kaching-bundles__bar--selected' : '') + '" data-deal-bar-id="' + escapeHtml(bar.id) + '">' +
                '<input type="radio" class="kaching-bundles__bar-radio" name="kaching-bundles-' + product.id + '-' + self.uid() + '" value="' + escapeHtml(bar.id) + '"' + (selected ? ' checked' : '') + '>' +
                '<div class="kaching-bundles__bar-container"><div class="kaching-bundles__bar-wrapper"><div class="kaching-bundles__bar-main">' +
                (bar.image
                  ? '<div class="kaching-bundles__bar-image"><img src="' + escapeHtml(bar.image) + '" alt="" width="' + cfg.imageSize + '" height="' + cfg.imageSize + '" loading="lazy"></div>'
                  : '') +
                '<div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-first-line"><span class="kaching-bundles__bar-title">' + escapeHtml(bar.title) + '</span>' +
                (p.saved > 0 && label ? '<span class="kaching-bundles__bar-label">' + escapeHtml(label) + '</span>' : '') + '</div>' +
                (bar.subtitle ? '<div class="kaching-bundles__bar-subtitle">' + escapeHtml(bar.subtitle) + '</div>' : '') + '</div>' +
                '<div class="kaching-bundles__bar-pricing"><div class="kaching-bundles__bar-price">' + money(p.total, cfg.noDecimals) + '</div>' +
                (p.compare > p.total ? '<div class="kaching-bundles__bar-full-price">' + money(p.compare, cfg.noDecimals) + '</div>' : '') +
                '</div></div>' + selects + '</div></div></label>'
              );
            })
            .join('');
          var bars = this.block && this.block.querySelector('.kaching-bundles__bars');
          if (bars) bars.innerHTML = html;
        }

        uid() {
          if (!this._uid) this._uid = Math.random().toString(36).slice(2, 8);
          return this._uid;
        }

        /** Cart lines for the selected bar: identical variants grouped, `_bundle` property like the product page. */
        lines() {
          if (!this.product) return null;
          var bar = this.bar(this.barId);
          if (!bar) return [{ id: firstAvailable(this.product).id, quantity: 1 }];
          var p = this.pricing(bar);
          var groups = [];
          p.variants.forEach(function (v) {
            var g = groups.filter(function (x) {
              return x.id === v.id;
            })[0];
            if (g) g.quantity += 1;
            else groups.push({ id: v.id, quantity: 1 });
          });
          if (bar.quantity > 1 || bar.discountType !== 'default') {
            groups.forEach(function (g) {
              g.properties = { _bundle: bar.title };
            });
          }
          return groups;
        }
      }
    );
  }

  /* ---------- add to cart ---------- */

  function handleFor(el, root) {
    var holder = el && el.closest('[data-product-handle]');
    return (holder && holder.dataset.productHandle) || (root && root.dataset.productHandle) || '';
  }

  /** One cart line for a GemPages product form: variant resolved from the product JSON, never from the captured id. */
  function formLines(form, root) {
    var kaching = form && form.querySelector('rise-adv-kaching');
    if (kaching && kaching.product) return Promise.resolve(kaching.lines());
    var handle = handleFor(form || root, root);
    return fetchProduct(handle).then(function (product) {
      var idInput = form && form.querySelector('input[name="id"]');
      var index = idInput ? Number(idInput.getAttribute('data-adv-variant')) : NaN;
      var variant = (!isNaN(index) && product.variants[index]) || firstAvailable(product);
      if (idInput) idInput.value = variant.id;
      var qty = Number(form && form.querySelector('input[name="quantity"]') && form.querySelector('input[name="quantity"]').value) || 1;
      return [{ id: variant.id, quantity: qty }];
    });
  }

  function setBusy(button, busy) {
    var target = button.querySelector('button') || button;
    target.setAttribute('data-state', busy ? 'loading' : 'idle');
    if (busy) target.setAttribute('aria-busy', 'true');
    else target.removeAttribute('aria-busy');
  }

  /* ---------- lazy media ---------- */

  function revealLazy(root) {
    root.querySelectorAll('.gps-lazy').forEach(function (el) {
      el.classList.remove('gps-lazy');
    });
    root.querySelectorAll('img[data-src], source[data-src], iframe[data-src]').forEach(function (el) {
      var src = el.getAttribute('src');
      if (!src || src.indexOf('data:') === 0) el.setAttribute('src', el.getAttribute('data-src'));
    });
    root.querySelectorAll('[data-srcset]').forEach(function (el) {
      el.setAttribute('srcset', el.getAttribute('data-srcset'));
    });
    root.querySelectorAll('video[data-src]').forEach(function (video) {
      if (!video.getAttribute('src')) video.src = video.getAttribute('data-src');
      if (video.getAttribute('data-poster')) video.poster = video.getAttribute('data-poster');
      if (video.autoplay) {
        video.muted = true;
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
      }
    });
    root.querySelectorAll('gp-lite-html5-embed').forEach(function (el) {
      el.setAttribute('is-check-loaded', 'true');
    });
  }

  /* ---------- countdown (GemPages evergreen / daily / standard) ---------- */

  function countdown(el) {
    var data = readData(el) || {};
    var part = function (id) {
      return el.querySelector('#' + id + ' .gp-countdown-number');
    };
    var parts = { week: part('week'), day: part('day'), hour: part('hour'), minute: part('minute'), second: part('second') };
    var ever = data.timerEverygreen || {};
    var duration = ((ever.days || 0) * 86400 + (ever.hours || 0) * 3600 + (ever.mins || 0) * 60 + (ever.seconds || 0)) * 1000 || 3600000;
    var end;
    if (data.behaviour === 'evergreen') {
      var key = 'gp-countdown-' + (data.uid || 'x');
      var start = Date.now();
      try {
        var saved = Number(localStorage.getItem(key));
        if (saved) start = saved;
        else localStorage.setItem(key, String(start));
      } catch (e) {
        /* storage unavailable: count from page load */
      }
      end = start + duration;
    } else if (data.behaviour === 'daily') {
      var d = new Date();
      d.setHours((data.timerDaily && data.timerDaily.hours) || 0, (data.timerDaily && data.timerDaily.mins) || 0, 0, 0);
      if (d.getTime() <= Date.now()) d.setDate(d.getDate() + 1);
      end = d.getTime();
    } else {
      end = new Date(data.dateStandard || Date.now()).getTime();
    }
    var pad = function (n) {
      return String(n).padStart(2, '0');
    };
    var tick = function () {
      var left = end - Date.now();
      if (left < 0) {
        if (data.loopAfterFinish && data.behaviour !== 'standard') {
          end += Math.ceil(-left / duration) * duration;
          left = end - Date.now();
        } else left = 0;
      }
      var s = Math.floor(left / 1000);
      var weeks = parts.week ? Math.floor(s / 604800) : 0;
      s -= weeks * 604800;
      var days = parts.day ? Math.floor(s / 86400) : 0;
      s -= days * 86400;
      var hours = Math.floor(s / 3600);
      s -= hours * 3600;
      var mins = Math.floor(s / 60);
      var secs = s - mins * 60;
      if (parts.week) parts.week.textContent = pad(weeks);
      if (parts.day) parts.day.textContent = pad(days);
      if (parts.hour) parts.hour.textContent = pad(hours);
      if (parts.minute) parts.minute.textContent = pad(mins);
      if (parts.second) parts.second.textContent = pad(secs);
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- accordion ---------- */

  function accordion(el) {
    var setting = (readData(el) || {}).setting || {};
    var items = Array.prototype.slice.call(el.querySelectorAll('.gp-accordion-item'));
    var openInner = items
      .map(function (item) {
        var inner = item.querySelector('.gp-accordion-item_body-inner');
        return (inner && inner.getAttribute('style')) || '';
      })
      .filter(function (style) {
        return style.indexOf('--pt') !== -1;
      })[0];
    var setOpen = function (item, open) {
      var body = item.querySelector('.gp-accordion-item_body');
      var inner = item.querySelector('.gp-accordion-item_body-inner');
      var icon = item.querySelector('.gp-accordion-item_icon');
      if (body) body.style.gridTemplateRows = open ? '1fr' : '0fr';
      if (inner && openInner) inner.setAttribute('style', open ? openInner : openInner.replace(/--p[tb]:[^;]*;?/g, ''));
      if (icon && setting.iconExpand && setting.iconCollapse) icon.innerHTML = open ? setting.iconExpand : setting.iconCollapse;
      item.dataset.open = open ? 'true' : 'false';
    };
    items.forEach(function (item) {
      var body = item.querySelector('.gp-accordion-item_body');
      item.dataset.open = body && body.style.gridTemplateRows === '1fr' ? 'true' : 'false';
    });
    el.addEventListener('click', function (event) {
      var header = event.target.closest('.gp-accordion-item_header');
      if (!header || !el.contains(header)) return;
      var item = header.closest('.gp-accordion-item');
      if (!item) return;
      var open = item.dataset.open !== 'true';
      if (open && setting.expandedMode === 'single') {
        items.forEach(function (other) {
          if (other !== item) setOpen(other, false);
        });
      }
      setOpen(item, open);
    });
  }

  /* ---------- carousel (GemPages gem-slider / gem-slider-wrapper) ---------- */

  var device = function () {
    return window.innerWidth < 768 ? 'mobile' : window.innerWidth < 1024 ? 'tablet' : 'desktop';
  };
  var pick = function (record, fallback) {
    if (!record) return fallback;
    var d = device();
    var v = record[d];
    if (v == null && d === 'mobile') v = record.tablet;
    if (v == null) v = record.desktop;
    return v == null ? fallback : v;
  };

  /** GemPages sizes slides with `--minw: calc(20% - 6.4px)` and lets JS add the matching gap. */
  function slideGap(item) {
    var style = item && item.getAttribute('style');
    var m = style && style.match(/--minw:calc\(\s*(?:100%\s*\/\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)%)\s*-\s*(\d+(?:\.\d+)?)px\)/);
    if (!m) return null;
    var n = m[1] ? Number(m[1]) : 100 / Number(m[2]);
    return n > 1 ? (Number(m[3]) * n) / (n - 1) : null;
  }

  var carousels = new WeakMap();

  function carousel(slider) {
    var isWrapper = slider.classList.contains('gem-slider-wrapper');
    var viewport = isWrapper ? slider.parentElement || slider : slider;
    var host = slider.closest('gp-carousel, gp-carousel-v3, gp-product-images-v3');
    var data = host ? readData(host) : null;
    var setting = (data && (data.setting || data)) || {};
    var wrapper = host || viewport.parentElement || viewport;
    var items = function () {
      return Array.prototype.filter.call(slider.children, function (c) {
        return c.classList.contains('gem-slider-item');
      });
    };
    if (isWrapper && !slider.style.gap) {
      var gap = slideGap(items()[0]);
      if (gap) slider.style.gap = gap + 'px';
    }
    var index = 0;
    var perView = function () {
      var first = items()[0];
      if (first && viewport.clientWidth) return Math.max(1, Math.round(viewport.clientWidth / first.getBoundingClientRect().width));
      return Math.max(1, Math.floor(pick(setting.itemNumber, 1)) || 1);
    };
    var maxIndex = function () {
      return Math.max(0, items().length - perView());
    };
    var dotsBox = wrapper.querySelector('.gp-carousel-dot-container');

    var go;
    var renderDots = function () {
      if (!dotsBox || getComputedStyle(dotsBox).display === 'none') return;
      var count = maxIndex() + 1;
      if (dotsBox.childElementCount !== count) {
        dotsBox.innerHTML = '';
        for (var i = 0; i < count; i++) {
          var dot = document.createElement('button');
          dot.type = 'button';
          dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
          dot.className = 'builder-carousel-dot';
          var size = pick(setting.dotSize, 12);
          dot.style.width = dot.style.height = size + 'px';
          dot.addEventListener('click', go.bind(null, i, true));
          dotsBox.appendChild(dot);
        }
      }
      Array.prototype.forEach.call(dotsBox.children, function (dot, i) {
        dot.style.background = i === index ? pick(setting.dotActiveColor, '#242424') : pick(setting.dotColor, 'rgba(0,0,0,.2)');
      });
    };
    go = function (i, smooth) {
      var max = maxIndex();
      var loop = pick(setting.loop, false);
      index = i > max ? (loop ? 0 : max) : i < 0 ? (loop ? max : 0) : i;
      var list = items();
      var target = list[index];
      if (target) viewport.scrollTo({ left: target.offsetLeft - list[0].offsetLeft, behavior: smooth === false ? 'auto' : 'smooth' });
      renderDots();
    };
    carousels.set(slider, go);
    var prev = wrapper.querySelector('.gem-slider-previous, .gp-carousel-action-back');
    var next = wrapper.querySelector('.gem-slider-next, .gp-carousel-action-next');
    if (prev)
      prev.addEventListener('click', function (e) {
        e.preventDefault();
        go(index - 1);
      });
    if (next)
      next.addEventListener('click', function (e) {
        e.preventDefault();
        go(index + 1);
      });

    var startX = null;
    viewport.addEventListener('pointerdown', function (e) {
      startX = e.clientX;
    });
    window.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    });

    var galleryWrap = slider.closest('.gallery-wrapper');
    var gallery = galleryWrap && galleryWrap.closest('gp-product-images-v3');
    if (gallery) {
      slider.addEventListener('click', function (e) {
        var item = e.target.closest('.gem-slider-item');
        if (!item) return;
        var i = items().indexOf(item);
        gallery.querySelectorAll('.gp-featured-image-wrapper .gem-slider-wrapper').forEach(function (featured) {
          var fn = carousels.get(featured);
          if (fn) fn(i);
        });
        items().forEach(function (thumb, n) {
          thumb.classList.toggle('builder-thumb-active', n === i);
        });
      });
    }

    if (setting.autoplay) setInterval(function () {
      go(index + 1);
    }, (setting.autoplayTimeout || 3) * 1000);
    window.addEventListener('resize', function () {
      go(index, false);
    });
    renderDots();
  }

  /* ---------- page root ---------- */

  function init(root) {
    if (root.dataset.builderReady) return;
    root.dataset.builderReady = 'true';
    revealLazy(root);
    root.querySelectorAll('gp-countdown-timer').forEach(countdown);
    root.querySelectorAll('gp-accordion').forEach(accordion);
    root.querySelectorAll('.gem-slider, .gem-slider-wrapper').forEach(carousel);

    root.addEventListener('click', function (event) {
      var target = event.target;
      var button = target.closest('gp-product-button, [data-builder-atc]');
      if (button && root.contains(button)) {
        event.preventDefault();
        var gpProduct = button.closest('gp-product');
        var form = button.closest('form') || (gpProduct && gpProduct.querySelector('form'));
        var href = button.getAttribute('gp-href');
        setBusy(button, true);
        formLines(form, root)
          .then(function (lines) {
            // GemPages product buttons are "buy now" (gp-href="/cart"): add, then go to the cart
            var redirect = href && href !== '#';
            return addItems(lines, !redirect).then(function () {
              if (redirect) window.location.href = href.charAt(0) === '/' ? href : rootUrl() + 'cart';
            });
          })
          .catch(function (err) {
            console.error('[builder-runtime] add to cart failed', err);
          })
          .then(function () {
            setBusy(button, false);
          });
        return;
      }
      // Replo CTA buttons: the Replo runtime opened the product page in a new tab
      var replo = target.closest('#replo-fullpage-element button');
      if (replo && !replo.closest('form')) {
        event.preventDefault();
        window.open(rootUrl() + 'products/' + handleFor(replo, root), '_blank', 'noopener');
      }
    });

    root.addEventListener('submit', function (event) {
      var form = event.target;
      if (!root.contains(form)) return;
      event.preventDefault();
      formLines(form, root)
        .then(function (lines) {
          return addItems(lines, true);
        })
        .catch(function (err) {
          console.error('[builder-runtime] add to cart failed', err);
        });
    });
  }

  function boot() {
    document.querySelectorAll('[data-builder-root]').forEach(init);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  // theme editor: re-run when a section is re-rendered
  document.addEventListener('shopify:section:load', boot);
})();
