/*
 * RISE theme — behaviour for content page sections:
 *   [data-rise-tabs]        presell tabs (role=tab / tabpanel, arrow keys)
 *   [data-rise-strip]       presell photo strip (adaptive height + desktop drag-to-scroll)
 *   [data-rise-video-rows]  collapsible video rows (instructions page)
 *   [data-rise-track]       order tracking form (Track123 look)
 */
(function () {
  'use strict';

  function each(scope, selector, fn) {
    Array.prototype.forEach.call((scope || document).querySelectorAll(selector), fn);
  }

  function initTabs(group) {
    if (group.__riseTabs) return;
    group.__riseTabs = true;
    var tabs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));
    function activate(tab, focus) {
      tabs.forEach(function (t) {
        var selected = t === tab;
        t.setAttribute('aria-selected', String(selected));
        t.tabIndex = selected ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls') || '');
        if (!panel) return;
        panel.hidden = !selected;
        var video = panel.querySelector('video');
        if (video) {
          if (selected && video.autoplay) {
            var p = video.play();
            if (p && p.catch) p.catch(function () {});
          } else if (!selected) {
            video.pause();
          }
        }
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { activate(tab, true); });
      tab.addEventListener('keydown', function (e) {
        var next = e.key === 'ArrowRight' ? tabs[(i + 1) % tabs.length] : e.key === 'ArrowLeft' ? tabs[(i - 1 + tabs.length) % tabs.length] : null;
        if (next) {
          e.preventDefault();
          activate(next, true);
        }
      });
    });
  }

  function initStrip(list) {
    if (list.__riseStrip) return;
    list.__riseStrip = true;
    var cards = Array.prototype.slice.call(list.children);
    if (!cards.length) return;
    var ticking = false;
    function nearest() {
      var center = list.scrollLeft + list.clientWidth / 2;
      var best = null;
      var bestDist = Infinity;
      cards.forEach(function (c) {
        var d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
        if (d < bestDist) {
          bestDist = d;
          best = c;
        }
      });
      return best;
    }
    function setHeight() {
      var best = nearest();
      if (best) list.style.height = best.offsetHeight + 'px';
      ticking = false;
    }
    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(setHeight);
      }
    }
    list.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    each(list, 'img', function (img) {
      if (!img.complete) img.addEventListener('load', setHeight);
    });
    setHeight();

    var down = false;
    var moved = false;
    var startX = 0;
    var startScroll = 0;
    list.addEventListener('mousedown', function (e) {
      down = true;
      moved = false;
      startX = e.pageX;
      startScroll = list.scrollLeft;
      list.classList.add('is-dragging');
    });
    window.addEventListener('mousemove', function (e) {
      if (!down) return;
      var dx = e.pageX - startX;
      if (Math.abs(dx) > 3) moved = true;
      if (moved) {
        list.scrollLeft = startScroll - dx;
        e.preventDefault();
      }
    });
    window.addEventListener('mouseup', function () {
      if (!down) return;
      down = false;
      var best = nearest();
      if (best && moved) {
        var lr = list.getBoundingClientRect();
        var cr = best.getBoundingClientRect();
        var delta = window.matchMedia('(min-width: 750px)').matches
          ? cr.left - lr.left - parseFloat(getComputedStyle(list).paddingLeft || '0')
          : cr.left + cr.width / 2 - (lr.left + lr.width / 2);
        list.scrollTo({ left: list.scrollLeft + delta, behavior: 'smooth' });
      }
      setTimeout(function () { list.classList.remove('is-dragging'); }, 400);
    });
    list.addEventListener('click', function (e) {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  function initVideoRows(root) {
    if (root.__riseRows) return;
    root.__riseRows = true;
    root.addEventListener('click', function (e) {
      var header = e.target.closest('[data-video-row-toggle]');
      if (!header || !root.contains(header)) return;
      var row = header.parentElement;
      var content = row.querySelector('[data-video-row-content]');
      if (!content) return;
      var active = !content.classList.contains('active');
      content.classList.toggle('active', active);
      var icon = header.querySelector('.collapsible-videos__icon');
      if (icon) icon.classList.toggle('active', active);
      header.setAttribute('aria-expanded', String(active));
      if (!active) {
        var video = content.querySelector('video');
        if (video) video.pause();
      }
    });
  }

  function initTrack(root) {
    if (root.__riseTrack) return;
    root.__riseTrack = true;
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[data-track-tab]'));
    var panes = Array.prototype.slice.call(root.querySelectorAll('[data-track-pane]'));
    var result = root.querySelector('[data-track-result]');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var name = tab.getAttribute('data-track-tab');
        tabs.forEach(function (t) {
          var on = t === tab;
          t.classList.toggle('track123_tab_bar_color', on);
          t.setAttribute('aria-selected', String(on));
        });
        panes.forEach(function (p) {
          p.hidden = p.getAttribute('data-track-pane') !== name;
        });
        each(root, '.track123_form_error', function (el) { el.hidden = true; });
        if (result) result.hidden = true;
      });
    });
    panes.forEach(function (form) {
      form.addEventListener('submit', function (e) {
        var ok = true;
        each(form, '[data-track-field]', function (input) {
          var error = input.parentElement.querySelector('.track123_form_error');
          var empty = !input.value.trim();
          if (error) error.hidden = !empty;
          if (empty) ok = false;
        });
        if (!ok) {
          e.preventDefault();
          return;
        }
        if (form.getAttribute('data-submit') === 'message') {
          e.preventDefault();
          if (result) result.hidden = false;
        }
      });
    });
  }

  function init(scope) {
    each(scope, '[data-rise-tabs]', initTabs);
    each(scope, '[data-rise-strip]', initStrip);
    each(scope, '[data-rise-video-rows]', initVideoRows);
    each(scope, '[data-rise-track]', initTrack);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); });
  else init();
  document.addEventListener('shopify:section:load', function (e) { init(e.target); });
})();
