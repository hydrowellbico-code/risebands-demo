/*
 * RISE theme — lightweight replacement for the Shrine splide sliders used by the
 * review slider block, Facebook testimonials and icon bar sections.
 * Markup: <splide-component data-rise-slider data-slides-desktop="3" data-slides-mobile="1"
 *          data-gap-desktop="24" data-gap-mobile="15" data-side-padding-mobile="15"
 *          data-destroy-desktop="true" data-type="loop|slide" data-autoplay="true" data-autoplay-speed="5">
 *   <div class="splide"><div class="splide__track"><ul class="splide__list"><li class="splide__slide">…
 *   <ul class="splide__pagination"></ul><div class="splide__arrows"></div>
 */
(function () {
  'use strict';

  var ARROW =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40" focusable="false"><path d="m15.5 0.932-4.3 4.38 14.5 14.6-14.5 14.5 4.3 4.4 14.6-14.6 4.4-4.3-4.4-4.4-14.6-14.6z"></path></svg>';

  function initSlider(host) {
    if (!host || host.__riseSlider) return;
    host.__riseSlider = true;
    var splide = host.querySelector('.splide');
    var track = splide && splide.querySelector('.splide__track');
    var list = track && track.querySelector('.splide__list');
    if (!splide || !track || !list) return;
    var slides = Array.prototype.slice.call(list.children);
    var d = host.dataset;
    var arrows = splide.querySelector('.splide__arrows');
    var pagination = splide.querySelector('.splide__pagination');
    var index = 0;
    var timer = 0;
    var active = false;

    function cfg() {
      var mobile = window.innerWidth < 750;
      return {
        destroyed: mobile ? d.destroyMobile === 'true' : d.destroyDesktop === 'true',
        perPage: Number((mobile ? d.slidesMobile : d.slidesDesktop) || 1),
        gap: Number((mobile ? d.gapMobile : d.gapDesktop) || 0),
        padding: Number((mobile ? d.sidePaddingMobile : d.sidePaddingDesktop) || 0),
        adaptive: splide.getAttribute(mobile ? 'data-mobile-adaptive-height' : 'data-desktop-adaptive-height') === 'true',
      };
    }

    function pages() {
      return Math.max(1, slides.length - cfg().perPage + 1);
    }

    function render() {
      if (!active) return;
      var c = cfg();
      var inner = track.clientWidth - c.padding * 2;
      var width = (inner - c.gap * (c.perPage - 1)) / c.perPage;
      list.style.transform = 'translateX(' + -index * (width + c.gap) + 'px)';
      slides.forEach(function (s, i) {
        s.classList.toggle('is-active', i === index);
        s.classList.toggle('is-visible', i >= index && i < index + c.perPage);
      });
      if (pagination) {
        Array.prototype.forEach.call(pagination.querySelectorAll('button'), function (b, i) {
          b.classList.toggle('is-active', i === index);
        });
      }
      if (c.adaptive && slides[index]) {
        var h = slides[index].offsetHeight;
        if (h) track.style.height = h + 'px';
      }
    }

    function layout() {
      var c = cfg();
      active = !c.destroyed && slides.length > 0;
      splide.classList.toggle('is-initialized', active);
      splide.classList.toggle('is-overflow', active && slides.length > c.perPage);
      if (!active) {
        list.style.removeProperty('transform');
        list.style.removeProperty('display');
        track.style.removeProperty('height');
        track.style.removeProperty('padding-left');
        track.style.removeProperty('padding-right');
        slides.forEach(function (s) {
          s.style.removeProperty('width');
          s.style.removeProperty('margin-right');
        });
        return;
      }
      var inner = track.clientWidth - c.padding * 2;
      var width = (inner - c.gap * (c.perPage - 1)) / c.perPage;
      track.style.paddingLeft = c.padding + 'px';
      track.style.paddingRight = c.padding + 'px';
      list.style.display = 'flex';
      list.style.transition = 'transform 0.4s ease';
      if (c.adaptive) {
        list.style.alignItems = 'flex-start';
        track.style.transition = 'height 0.3s ease';
      }
      slides.forEach(function (s) {
        s.style.setProperty('flex-shrink', '0');
        s.style.setProperty('width', width + 'px', 'important');
        s.style.setProperty('margin-right', c.gap + 'px', 'important');
      });
      index = Math.min(index, pages() - 1);
      if (arrows && !arrows.childElementCount && slides.length > c.perPage) {
        var color = d.arrowsColor ? ' color-' + d.arrowsColor : '';
        arrows.innerHTML =
          '<button class="splide__arrow splide__arrow--prev' + color + '" type="button" aria-label="Previous slide">' + ARROW + '</button>' +
          '<button class="splide__arrow splide__arrow--next' + color + '" type="button" aria-label="Next slide">' + ARROW + '</button>';
        arrows.querySelector('.splide__arrow--prev').addEventListener('click', function () { go(index - 1); });
        arrows.querySelector('.splide__arrow--next').addEventListener('click', function () { go(index + 1); });
      }
      if (pagination) {
        var count = pages();
        if (pagination.childElementCount !== count && count > 1) {
          var html = '';
          for (var i = 0; i < count; i++) {
            html += '<li role="presentation"><button class="splide__pagination__page' + (d.dotsColor ? ' color-' + d.dotsColor : '') + '" type="button" aria-label="Go to slide ' + (i + 1) + '"></button></li>';
          }
          pagination.innerHTML = html;
          Array.prototype.forEach.call(pagination.querySelectorAll('button'), function (b, n) {
            b.addEventListener('click', function () { go(n); });
          });
        }
      }
      render();
    }

    function go(to) {
      var count = pages();
      index = d.type === 'loop' ? ((to % count) + count) % count : Math.max(0, Math.min(to, count - 1));
      render();
      restart();
    }

    function restart() {
      window.clearInterval(timer);
      if (d.autoplay === 'true' && active && slides.length > 1) {
        timer = window.setInterval(function () {
          index = (index + 1) % pages();
          render();
        }, Number(d.autoplaySpeed || 5) * 1000);
      }
    }

    var startX = null;
    track.addEventListener('pointerdown', function (e) {
      if (active) startX = e.clientX;
    });
    window.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    });
    var resizeTimer = 0;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(layout, 100);
    });
    Array.prototype.forEach.call(list.querySelectorAll('img'), function (img) {
      if (!img.complete) img.addEventListener('load', render);
    });
    layout();
    restart();
  }

  function init(scope) {
    Array.prototype.forEach.call((scope || document).querySelectorAll('splide-component[data-rise-slider]'), initSlider);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); });
  else init();
  document.addEventListener('shopify:section:load', function (e) { init(e.target); });
})();
