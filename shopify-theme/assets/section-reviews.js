/*
 * RISE theme — static Judge.me-look review widget (sections/product-reviews.liquid):
 * masonry columns (3 / 2 / 1), "Read more" on long bodies, sort menu, "Load More".
 */
(function () {
  'use strict';

  var LIMIT = 300;

  function plainLength(html) {
    return html.replace(/<[^>]+>/g, '').trim().length;
  }

  function truncate(html) {
    var paragraphs = html.match(/<p[\s\S]*?<\/p>/g) || [html];
    var total = 0;
    var kept = [];
    for (var i = 0; i < paragraphs.length; i++) {
      var len = plainLength(paragraphs[i]);
      if (total + len > LIMIT && kept.length) break;
      kept.push(paragraphs[i]);
      total += len;
    }
    return kept.join('');
  }

  function parseDate(text) {
    var m = /(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(text || '');
    return m ? new Date(Number(m[3]), Number(m[1]) - 1, Number(m[2])).getTime() : 0;
  }

  function initReviews(widget) {
    if (!widget || widget.__riseReviews) return;
    widget.__riseReviews = true;
    var list = widget.querySelector('[data-reviews-list]');
    if (!list) return;
    var cards = Array.prototype.slice.call(list.querySelectorAll('.jdgm-rev'));
    var perPage = Number(widget.getAttribute('data-per-page')) || 10;
    var showAll = false;
    var more = widget.querySelector('[data-reviews-more]');
    var sort = widget.querySelector('[data-reviews-sort]');
    var order = cards.slice();

    cards.forEach(function (card) {
      var body = card.querySelector('[data-review-body]');
      if (!body) return;
      var full = body.innerHTML;
      var short = truncate(full);
      if (plainLength(full) <= LIMIT || short === full) return;
      body.innerHTML = short + '<p>...</p>';
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'jdgm-rev__read-more';
      button.textContent = 'Read more';
      button.addEventListener('click', function () {
        body.innerHTML = full;
        button.remove();
        layout();
      });
      body.after(button);
    });

    function columnsFor(width) {
      return width >= 992 ? 3 : width >= 768 ? 2 : 1;
    }

    function layout() {
      var count = columnsFor(window.innerWidth);
      var visible = order.filter(function (_, i) { return showAll || i < perPage; });
      cards.forEach(function (card) {
        card.hidden = visible.indexOf(card) === -1;
      });
      // measure in one column first so every card has its real height
      Array.prototype.slice.call(list.querySelectorAll('.jdgm-rev-widg__column')).forEach(function (col) { col.remove(); });
      var columns = [];
      var heights = [];
      for (var c = 0; c < count; c++) {
        var col = document.createElement('div');
        col.className = 'jdgm-rev-widg__column';
        list.appendChild(col);
        columns.push(col);
        heights.push(0);
      }
      visible.forEach(function (card) {
        var target = heights.indexOf(Math.min.apply(null, heights));
        columns[target].appendChild(card);
        heights[target] += card.offsetHeight + 16;
      });
      cards.forEach(function (card) {
        if (card.hidden) list.appendChild(card);
      });
      list.setAttribute('data-columns', count);
    }

    if (sort) {
      sort.addEventListener('change', function () {
        var value = sort.value;
        order = cards.slice().sort(function (a, b) {
          var ra = Number(a.getAttribute('data-rating'));
          var rb = Number(b.getAttribute('data-rating'));
          var da = parseDate(a.getAttribute('data-date'));
          var db = parseDate(b.getAttribute('data-date'));
          var ia = Number(a.getAttribute('data-index'));
          var ib = Number(b.getAttribute('data-index'));
          if (value === 'highest-rating') return rb - ra || db - da;
          if (value === 'lowest-rating') return ra - rb || db - da;
          if (value === 'pictures-first') {
            var pa = a.getAttribute('data-pics') === 'true' ? 1 : 0;
            var pb = b.getAttribute('data-pics') === 'true' ? 1 : 0;
            return pb - pa || ia - ib;
          }
          return db - da || ia - ib;
        });
        layout();
      });
    }

    if (more) {
      more.addEventListener('click', function () {
        showAll = true;
        more.parentElement.hidden = true;
        layout();
      });
    }

    var timer = 0;
    var lastCount = columnsFor(window.innerWidth);
    window.addEventListener('resize', function () {
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        var count = columnsFor(window.innerWidth);
        if (count !== lastCount) {
          lastCount = count;
          layout();
        }
      }, 120);
    });
    Array.prototype.forEach.call(list.querySelectorAll('img'), function (img) {
      if (!img.complete) img.addEventListener('load', layout);
    });
    layout();
  }

  function init(scope) {
    Array.prototype.forEach.call((scope || document).querySelectorAll('[data-rise-reviews]'), initReviews);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); });
  else init();
  document.addEventListener('shopify:section:load', function (e) { init(e.target); });
})();
