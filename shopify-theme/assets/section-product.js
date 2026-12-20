/*
 * RISE theme — product section behaviour (sections/main-product.liquid):
 * media gallery, variant pills, quantity breaks (Kaching look), add to cart through
 * window.RiseTheme.addToCart, sizing popup, video slider.
 * No dependencies. Re-initialises on shopify:section:load (theme editor).
 */
(function () {
  'use strict';

  function money(cents, noDecimals) {
    cents = Math.round(Number(cents) || 0);
    var out = window.RiseTheme && window.RiseTheme.formatMoney
      ? window.RiseTheme.formatMoney(cents)
      : '$' + (cents / 100).toFixed(2);
    if (noDecimals && cents % 100 === 0) out = out.replace(/([.,])00(?!\d)/, '');
    return out;
  }

  function toArray(list) {
    return Array.prototype.slice.call(list || []);
  }

  /* ------------------------------------------------------------ media gallery */
  function initGallery(gallery) {
    if (!gallery || gallery.__riseGallery) return;
    gallery.__riseGallery = true;
    var list = gallery.querySelector('[data-gallery-list]');
    var thumbs = gallery.querySelector('[data-thumbs-list]');
    if (!list) return;
    var slides = toArray(list.children);
    var index = 0;

    function setActive(i, scroll) {
      if (!slides.length) return;
      i = Math.max(0, Math.min(slides.length - 1, i));
      index = i;
      slides.forEach(function (s, n) { s.classList.toggle('is-active', n === i); });
      if (scroll) {
        list.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: 'smooth' });
      }
      if (thumbs) {
        var items = toArray(thumbs.children);
        items.forEach(function (item, n) {
          var button = item.querySelector('button');
          if (!button) return;
          if (n === i) button.setAttribute('aria-current', 'true');
          else button.removeAttribute('aria-current');
        });
        var item = items[i];
        if (item) {
          var left = item.offsetLeft - thumbs.offsetLeft;
          if (left < thumbs.scrollLeft || left + item.offsetWidth > thumbs.scrollLeft + thumbs.clientWidth) {
            thumbs.scrollTo({ left: left, behavior: 'smooth' });
          }
        }
      }
    }

    gallery.riseShowMedia = function (mediaId) {
      var i = slides.findIndex(function (s) { return String(s.getAttribute('data-media')) === String(mediaId); });
      if (i >= 0) setActive(i, true);
    };

    var frame = 0;
    list.addEventListener('scroll', function () {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(function () {
        var width = list.clientWidth || 1;
        var i = Math.round(list.scrollLeft / width);
        if (i !== index) setActive(i, false);
      });
    }, { passive: true });

    if (thumbs) {
      thumbs.addEventListener('click', function (e) {
        var item = e.target.closest('[data-target]');
        if (!item) return;
        setActive(toArray(thumbs.children).indexOf(item), true);
      });
    }

    gallery.addEventListener('click', function (e) {
      if (e.target.closest('[data-gallery-prev]')) setActive(index - 1, true);
      if (e.target.closest('[data-gallery-next]')) setActive(index + 1, true);
      var step = e.target.closest('[data-thumbs-prev], [data-thumbs-next]');
      if (step && thumbs && thumbs.firstElementChild) {
        var dir = step.hasAttribute('data-thumbs-next') ? 1 : -1;
        thumbs.scrollBy({ left: dir * 3 * (thumbs.firstElementChild.offsetWidth + 8), behavior: 'smooth' });
      }
    });
  }

  /* ------------------------------------------------------------ product form */
  function initProduct(root) {
    if (!root || root.__riseProduct) return;
    root.__riseProduct = true;

    var jsonEl = root.querySelector('[data-product-json]');
    if (!jsonEl) return;
    var product;
    try {
      product = JSON.parse(jsonEl.textContent);
    } catch (e) {
      return;
    }
    var variants = product.variants || [];
    var optionNames = (product.options || []).map(function (o) { return typeof o === 'string' ? o : o.name; });
    var gallery = root.querySelector('[data-rise-gallery]');
    var picker = root.querySelector('[data-variant-picker]');
    var qb = root.querySelector('[data-qb]');
    var form = root.querySelector('form[data-rise-buy-form]');
    var idInput = form ? form.querySelector('[data-variant-id-input]') : root.querySelector('[data-variant-id-input]');
    var qbOption = root.getAttribute('data-qb-option') || '';
    var qbOptionIndex = qbOption ? optionNames.indexOf(qbOption) : -1;
    var bars = qb ? toArray(qb.querySelectorAll('[data-qb-bar]')) : [];
    var noDecimals = qb ? qb.getAttribute('data-no-decimals') === 'true' : false;

    function findVariant(opts) {
      return variants.find(function (v) {
        return v.options.every(function (value, i) { return value === opts[i]; });
      });
    }
    function findById(id) {
      return variants.find(function (v) { return String(v.id) === String(id); });
    }

    var current = findById(idInput && idInput.value) || variants.find(function (v) { return v.available; }) || variants[0];
    if (!current) return;
    var options = current.options.slice();

    /* -- quantity breaks */
    function selectedBar() {
      return bars.find(function (b) { return b.classList.contains('kaching-bundles__bar--selected'); }) || bars[0];
    }

    function barVariants(bar) {
      var qty = parseInt(bar.getAttribute('data-qty'), 10) || 1;
      var base = options.slice();
      var optionValue = bar.getAttribute('data-option-value');
      if (qbOptionIndex >= 0 && optionValue) base[qbOptionIndex] = optionValue;
      var list = [];
      for (var item = 0; item < qty; item++) {
        var opts = base.slice();
        toArray(bar.querySelectorAll('select[data-item="' + item + '"]')).forEach(function (select) {
          opts[parseInt(select.getAttribute('data-option-index'), 10)] = select.value;
        });
        list.push(findVariant(opts) || findVariant(base) || current);
      }
      return list;
    }

    function unitPrice(bar, price) {
      var type = bar.getAttribute('data-type');
      var value = parseFloat(bar.getAttribute('data-value')) || 0;
      if (type === 'amount') return Math.max(0, price - Math.round(value * 100));
      if (type === 'percentage') return (price * (100 - value)) / 100;
      return price;
    }

    function barPricing(bar) {
      var list = barVariants(bar);
      var total;
      if (bar.getAttribute('data-type') === 'fixed') {
        total = Math.round((parseFloat(bar.getAttribute('data-value')) || 0) * 100);
      } else {
        total = Math.round(list.reduce(function (sum, v) { return sum + unitPrice(bar, v.price); }, 0));
      }
      var compare = list.reduce(function (sum, v) { return sum + Math.max(v.compare_at_price || 0, v.price); }, 0);
      return { variants: list, total: total, compare: compare, saved: Math.max(0, compare - total) };
    }

    function repriceBars() {
      bars.forEach(function (bar) {
        var p = barPricing(bar);
        var priceEl = bar.querySelector('[data-qb-price]');
        var compareEl = bar.querySelector('[data-qb-compare]');
        var labelEl = bar.querySelector('[data-qb-label]');
        if (priceEl) priceEl.textContent = money(p.total, noDecimals);
        if (compareEl) {
          compareEl.textContent = money(p.compare, noDecimals);
          compareEl.hidden = p.compare <= p.total;
        }
        if (labelEl) {
          var tpl = bar.getAttribute('data-label') || '';
          if (tpl && p.saved > 0) {
            labelEl.textContent = tpl
              .replace('{saved_total}', money(p.saved, noDecimals))
              .replace('{saved_percent}', Math.floor((p.saved * 100) / p.compare) + '%');
            labelEl.hidden = false;
          } else {
            labelEl.hidden = true;
          }
        }
      });
    }

    function selectBar(bar) {
      bars.forEach(function (b) {
        var on = b === bar;
        b.classList.toggle('kaching-bundles__bar--selected', on);
        var radio = b.querySelector('.kaching-bundles__bar-radio');
        if (radio) radio.checked = on;
        var selects = b.querySelector('[data-qb-variants]');
        if (selects) selects.hidden = !on;
      });
      var optionValue = bar.getAttribute('data-option-value');
      if (qbOptionIndex >= 0 && optionValue) {
        options[qbOptionIndex] = optionValue;
        update();
      } else {
        repriceBars();
      }
    }

    bars.forEach(function (bar) {
      var radio = bar.querySelector('.kaching-bundles__bar-radio');
      if (radio) radio.addEventListener('change', function () { if (radio.checked) selectBar(bar); });
      toArray(bar.querySelectorAll('select')).forEach(function (select) {
        select.addEventListener('click', function (e) { e.stopPropagation(); });
        select.addEventListener('change', repriceBars);
      });
    });

    /* -- variant picker */
    function syncPicker() {
      if (!picker) return;
      toArray(picker.querySelectorAll('input[type="radio"]')).forEach(function (input) {
        var i = parseInt(input.getAttribute('data-option-index'), 10);
        input.checked = options[i] === input.value;
        var test = options.slice();
        test[i] = input.value;
        var v = findVariant(test);
        input.classList.toggle('disabled', !v || !v.available);
      });
      toArray(picker.querySelectorAll('[data-selected-value]')).forEach(function (el) {
        el.textContent = options[0];
      });
    }

    if (picker) {
      picker.addEventListener('change', function (e) {
        var input = e.target;
        if (!input || input.type !== 'radio') return;
        var i = parseInt(input.getAttribute('data-option-index'), 10);
        options[i] = input.value;
        // the picker drives every bundle item (like Kaching's option sync)
        bars.forEach(function (bar) {
          toArray(bar.querySelectorAll('select[data-option-index="' + i + '"]')).forEach(function (s) { s.value = input.value; });
        });
        // a bar mapped to this option follows the picker
        if (i === qbOptionIndex) {
          var match = bars.find(function (b) { return b.getAttribute('data-option-value') === input.value; });
          if (match) {
            bars.forEach(function (b) {
              var on = b === match;
              b.classList.toggle('kaching-bundles__bar--selected', on);
              var r = b.querySelector('.kaching-bundles__bar-radio');
              if (r) r.checked = on;
            });
          }
        }
        update();
      });
    }

    /* -- price / button / media / url */
    function updatePrice(v) {
      toArray(root.querySelectorAll('.product-page-price .price')).forEach(function (price) {
        if (!v) return;
        var sale = v.compare_at_price && v.compare_at_price > v.price;
        price.classList.toggle('price--on-sale', !!sale);
        price.classList.toggle('price--sold-out', !v.available);
        toArray(price.querySelectorAll('[data-price-current]')).forEach(function (el) { el.textContent = money(v.price); });
        toArray(price.querySelectorAll('[data-price-compare]')).forEach(function (el) { el.textContent = sale ? money(v.compare_at_price) : ''; });
        var badge = price.querySelector('[data-price-badge]');
        if (badge) badge.hidden = !sale;
        var pct = price.querySelector('.badge__percentage-saved');
        if (pct && sale) pct.textContent = Math.floor(((v.compare_at_price - v.price) * 100) / v.compare_at_price);
      });
    }

    function updateButton(v) {
      var button = root.querySelector('[data-atc-button]');
      if (!button) return;
      var label = button.querySelector('[data-atc-label]');
      var available = !!(v && v.available);
      button.disabled = !available;
      if (label) {
        label.textContent = !v ? 'Unavailable' : available ? button.getAttribute('data-label-available') : button.getAttribute('data-label-sold-out');
      }
    }

    function update() {
      var v = findVariant(options);
      if (v) current = v;
      syncPicker();
      toArray(root.querySelectorAll('[data-variant-id-input]')).forEach(function (input) {
        if (!v || String(input.value) === String(v.id)) return;
        input.value = v.id;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      });
      updatePrice(v);
      updateButton(v);
      if (v && v.featured_media && gallery && gallery.riseShowMedia) gallery.riseShowMedia(v.featured_media.id);
      if (v && root.getAttribute('data-update-url') === 'true' && window.history.replaceState) {
        window.history.replaceState({}, '', root.getAttribute('data-product-url') + '?variant=' + v.id);
      }
      repriceBars();
    }

    /* -- add to cart */
    if (form) {
      form.addEventListener('submit', function (e) {
        var theme = window.RiseTheme;
        if (!theme || typeof theme.addToCart !== 'function') return; // native POST to /cart/add
        e.preventDefault();
        var button = form.querySelector('[type="submit"]');
        if (button && (button.disabled || button.getAttribute('aria-disabled') === 'true')) return;
        var items = [];
        if (bars.length) {
          var bar = selectedBar();
          var p = barPricing(bar);
          var qty = parseInt(bar.getAttribute('data-qty'), 10) || 1;
          var discounted = bar.getAttribute('data-type') !== 'none';
          var bundle = qty > 1 || discounted ? bar.getAttribute('data-title') : '';
          var byId = {};
          p.variants.forEach(function (v) {
            if (byId[v.id]) {
              byId[v.id].quantity += 1;
            } else {
              byId[v.id] = { id: v.id, quantity: 1, properties: bundle ? { _bundle: bundle } : {} };
              items.push(byId[v.id]);
            }
          });
        } else {
          var qtyInput = form.querySelector('[name="quantity"]');
          items.push({ id: current.id, quantity: qtyInput ? parseInt(qtyInput.value, 10) || 1 : 1 });
        }
        var errorWrap = root.querySelector('.product-form__error-message-wrapper');
        var errorBox = root.querySelector('[data-form-error]');
        if (errorWrap) errorWrap.hidden = true;
        if (button) {
          button.classList.add('loading');
          button.setAttribute('aria-disabled', 'true');
          var spinner = button.querySelector('.loading-overlay__spinner');
          if (spinner) spinner.classList.remove('hidden');
        }
        theme.addToCart(items)
          .catch(function (err) {
            if (errorBox) errorBox.textContent = (err && err.message) || 'Error';
            if (errorWrap) errorWrap.hidden = false;
          })
          .then(function () {
            if (!button) return;
            button.classList.remove('loading');
            button.removeAttribute('aria-disabled');
            var spinner = button.querySelector('.loading-overlay__spinner');
            if (spinner) spinner.classList.add('hidden');
          });
      });
    }

    /* -- initial state: the preselected bar drives its option (doorbell "Pack Size") */
    var initialBar = selectedBar();
    if (initialBar && qbOptionIndex >= 0 && initialBar.getAttribute('data-option-value')) {
      options[qbOptionIndex] = initialBar.getAttribute('data-option-value');
    }
    update();
  }

  /* ------------------------------------------------------------ video slider block */
  function initVideoSlider(slider) {
    if (!slider || slider.__riseVideos) return;
    slider.__riseVideos = true;
    var wrapper = slider.querySelector('.swiper-wrapper');
    if (!wrapper) return;
    var bar = slider.parentElement && slider.parentElement.querySelector('.video-scrollbar');
    var drag = bar && bar.querySelector('.swiper-scrollbar-drag');
    toArray(wrapper.querySelectorAll('video')).forEach(function (video) {
      video.removeAttribute('controls');
      video.removeAttribute('autoplay');
      video.preload = 'metadata';
    });
    function updateBar() {
      if (!bar || !drag || !wrapper.scrollWidth) return;
      var ratio = Math.min(1, wrapper.clientWidth / wrapper.scrollWidth);
      drag.style.width = ratio * 100 + '%';
      var max = wrapper.scrollWidth - wrapper.clientWidth;
      var progress = max > 0 ? wrapper.scrollLeft / max : 0;
      drag.style.transform = 'translateX(' + progress * (bar.clientWidth - bar.clientWidth * ratio) + 'px)';
    }
    wrapper.addEventListener('scroll', updateBar, { passive: true });
    window.addEventListener('resize', updateBar);
    updateBar();
    wrapper.addEventListener('click', function (e) {
      var slide = e.target.closest('.swiper-slide');
      var video = slide && slide.querySelector('video');
      if (!video) return;
      var icon = slide.querySelector('.video-icon');
      if (video.paused) {
        toArray(wrapper.querySelectorAll('video')).forEach(function (v) { if (v !== video) v.pause(); });
        toArray(wrapper.querySelectorAll('.video-icon')).forEach(function (i) { i.classList.remove('active'); });
        video.muted = false;
        var playing = video.play();
        if (playing && playing.catch) playing.catch(function () {});
        if (icon) icon.classList.add('active');
      } else {
        video.pause();
        if (icon) icon.classList.remove('active');
      }
    });
  }

  /* ------------------------------------------------------------ popups (sizing info) */
  function closeModals() {
    toArray(document.querySelectorAll('[data-rise-modal][open]')).forEach(function (m) { m.removeAttribute('open'); });
    document.body.classList.remove('overflow-hidden');
  }

  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-rise-modal-open]');
    if (opener) {
      var modal = document.querySelector(opener.getAttribute('data-rise-modal-open'));
      if (modal) {
        e.preventDefault();
        modal.setAttribute('open', '');
        document.body.classList.add('overflow-hidden');
        var dialog = modal.querySelector('[role="dialog"]');
        if (dialog) dialog.focus({ preventScroll: true });
      }
      return;
    }
    var open = e.target.closest('[data-rise-modal][open]');
    if (open && (e.target.closest('[data-rise-modal-close]') || e.target === open)) closeModals();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModals();
  });

  /* ------------------------------------------------------------ boot */
  function init(scope) {
    scope = scope || document;
    toArray(scope.querySelectorAll('[data-rise-gallery]')).forEach(initGallery);
    toArray(scope.querySelectorAll('[data-rise-product]')).forEach(initProduct);
    toArray(scope.querySelectorAll('[data-rise-video-slider]')).forEach(initVideoSlider);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); });
  else init();

  document.addEventListener('shopify:section:load', function (e) { init(e.target); });
})();
