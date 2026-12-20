"use client";

import { useEffect } from "react";
import { useCart } from "@/components/CartProvider";
import { getProduct } from "@/lib/products";
import { withBase } from "@/lib/base";

const SUCCESS_ICON =
  '<svg aria-hidden="true" focusable="false" class="icon icon-success" viewBox="0 0 13 13"><path d="M6.5 12.35C9.73087 12.35 12.35 9.73086 12.35 6.5C12.35 3.26913 9.73087 0.65 6.5 0.65C3.26913 0.65 0.65 3.26913 0.65 6.5C0.65 9.73086 3.26913 12.35 6.5 12.35Z" fill="#428445" stroke="white" stroke-width="0.7"/><path d="M5.53271 8.66357L9.25213 4.68197" stroke="white"/><path d="M4.10645 6.7688L6.13766 8.62553" stroke="white"/></svg>';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Shopify-like local submit for the theme contact form (no network). */
function bindContactForm(form: HTMLFormElement, signal: AbortSignal) {
  form.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
      let firstInvalid: HTMLElement | null = null;
      form.querySelectorAll<HTMLElement>(".field-wrapper").forEach((wrapper) => {
        const input = wrapper.querySelector<HTMLInputElement | HTMLTextAreaElement>("input, textarea");
        const error = wrapper.querySelector<HTMLElement>(".contact__field-error");
        if (!input || !error) return;
        const required = wrapper.dataset.required === "true";
        const value = input.value.trim();
        const invalid = (required && !value) || (input.type === "email" && value !== "" && !EMAIL_RE.test(value));
        const message = error.querySelector(".form__message");
        if (message && input.type === "email" && value) message.textContent = "Email is invalid";
        error.classList.toggle("hidden", !invalid);
        input.setAttribute("aria-invalid", String(invalid));
        if (invalid && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) {
        (firstInvalid as HTMLElement).focus();
        return;
      }
      const container = form.closest("contact-form") ?? form.parentElement!;
      container.querySelector(".contact-from__success-container")?.remove();
      const success = document.createElement("div");
      success.className = "contact-from__success-container";
      success.innerHTML = `<h2 class="form-status form-status-list form__message" tabindex="-1" autofocus>${SUCCESS_ICON} Thanks for contacting us. We'll get back to you as soon as possible.</h2>`;
      form.before(success);
      form.reset();
      success.querySelector<HTMLElement>("h2")?.focus();
    },
    { signal },
  );
}

/** Newsletter ("customer" form) local success state, like Shopify's ?customer_posted=true render. */
function bindNewsletterForm(form: HTMLFormElement, signal: AbortSignal) {
  form.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
      const input = form.querySelector<HTMLInputElement>('input[type="email"]');
      if (!input || !EMAIL_RE.test(input.value.trim())) {
        input?.focus();
        return;
      }
      form.querySelector(".newsletter-form__message")?.remove();
      const message = document.createElement("h3");
      message.className = "newsletter-form__message newsletter-form__message--success form__message";
      message.tabIndex = -1;
      message.innerHTML = `${SUCCESS_ICON} Thanks for subscribing`;
      form.querySelector(".newsletter-form__field-wrapper")?.after(message);
      input.value = "";
      message.focus();
    },
    { signal },
  );
}

/** "ai-collapsible-video" app block on /pages/instructions. */
function bindCollapsibleVideos(root: HTMLElement, signal: AbortSignal) {
  root.querySelectorAll<HTMLElement>('[class*="ai-collapsible-video-header-"]').forEach((header) => {
    header.addEventListener(
      "click",
      () => {
        const row = header.parentElement!;
        const content = row.querySelector<HTMLElement>(`[data-content="${header.dataset.row}"]`);
        const icon = header.querySelector<HTMLElement>('[class*="ai-collapsible-video-icon-"]');
        if (!content) return;
        const active = !content.classList.contains("active");
        content.classList.toggle("active", active);
        icon?.classList.toggle("active", active);
        header.setAttribute("aria-expanded", String(active));
        if (!active) content.querySelector("video")?.pause();
      },
      { signal },
    );
  });
}

/** presell science tabs (role=tab / tabpanel). */
function bindTabs(root: HTMLElement, signal: AbortSignal) {
  root.querySelectorAll<HTMLElement>('[id^="presell-tabs-"]').forEach((group) => {
    const tabs = Array.from(group.querySelectorAll<HTMLElement>('[role="tab"]'));
    const activate = (tab: HTMLElement, focus = true) => {
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute("aria-selected", String(selected));
        t.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls") ?? "");
        if (!panel) return;
        panel.hidden = !selected;
        const video = panel.querySelector("video");
        if (video) {
          if (selected && video.autoplay) video.play().catch(() => {});
          else if (!selected) video.pause();
        }
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => activate(tab), { signal });
      tab.addEventListener(
        "keydown",
        (e) => {
          const next =
            e.key === "ArrowRight" ? tabs[(i + 1) % tabs.length] : e.key === "ArrowLeft" ? tabs[(i - 1 + tabs.length) % tabs.length] : null;
          if (next) {
            e.preventDefault();
            activate(next);
          }
        },
        { signal },
      );
    });
  });
}

/** presell testimonial photo strip: adaptive height + desktop drag-to-scroll with snap. */
function bindTestimonialStrip(root: HTMLElement, signal: AbortSignal) {
  root.querySelectorAll<HTMLElement>('[id^="presell-testimonials-"]').forEach((list) => {
    const cards = Array.from(list.children) as HTMLElement[];
    if (!cards.length) return;
    let ticking = false;
    const nearestCard = () => {
      const center = list.scrollLeft + list.clientWidth / 2;
      let best: HTMLElement | null = null;
      let bestDist = Infinity;
      cards.forEach((c) => {
        const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
        if (d < bestDist) {
          bestDist = d;
          best = c;
        }
      });
      return best as HTMLElement | null;
    };
    const setHeight = () => {
      const best = nearestCard();
      if (best) list.style.height = best.offsetHeight + "px";
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(setHeight);
      }
    };
    list.addEventListener("scroll", onScroll, { passive: true, signal });
    window.addEventListener("resize", onScroll, { signal });
    list.querySelectorAll("img").forEach((img) => {
      if (!img.complete) img.addEventListener("load", setHeight, { signal });
    });
    setHeight();

    let isDown = false;
    let moved = false;
    let startX = 0;
    let startScroll = 0;
    list.addEventListener(
      "mousedown",
      (e) => {
        isDown = true;
        moved = false;
        startX = e.pageX;
        startScroll = list.scrollLeft;
        list.classList.add("is-dragging");
      },
      { signal },
    );
    window.addEventListener(
      "mousemove",
      (e) => {
        if (!isDown) return;
        const dx = e.pageX - startX;
        if (Math.abs(dx) > 3) moved = true;
        if (moved) {
          list.scrollLeft = startScroll - dx;
          e.preventDefault();
        }
      },
      { signal },
    );
    window.addEventListener(
      "mouseup",
      () => {
        if (!isDown) return;
        isDown = false;
        const best = nearestCard();
        if (best && moved) {
          const lr = list.getBoundingClientRect();
          const cr = best.getBoundingClientRect();
          const delta = window.matchMedia("(min-width: 750px)").matches
            ? cr.left - lr.left - parseFloat(getComputedStyle(list).paddingLeft || "0")
            : cr.left + cr.width / 2 - (lr.left + lr.width / 2);
          list.scrollTo({ left: list.scrollLeft + delta, behavior: "smooth" });
        }
        setTimeout(() => list.classList.remove("is-dragging"), 400);
      },
      { signal },
    );
    list.addEventListener(
      "click",
      (e) => {
        if (moved) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      { capture: true, signal },
    );
  });
}

/** Dawn media-gallery: thumbnails select the main slide; slider prev/next buttons. */
function bindMediaGallery(root: HTMLElement, signal: AbortSignal) {
  root.querySelectorAll<HTMLElement>("media-gallery").forEach((gallery) => {
    const viewer = gallery.querySelector<HTMLElement>('[id^="Slider-Gallery-"]');
    const thumbs = gallery.querySelector<HTMLElement>('[id^="Slider-Thumbnails-"]');
    if (!viewer) return;
    const setActive = (mediaId: string) => {
      const slide = viewer.querySelector<HTMLElement>(`[data-media-id="${mediaId}"]`);
      if (!slide) return;
      viewer.querySelectorAll(".is-active").forEach((el) => el.classList.remove("is-active"));
      slide.classList.add("is-active");
      viewer.scrollTo({ left: slide.offsetLeft - viewer.offsetLeft * 0, behavior: "smooth" });
      thumbs?.querySelectorAll("button[aria-current]").forEach((b) => b.removeAttribute("aria-current"));
      const thumb = thumbs?.querySelector<HTMLElement>(`[data-target="${mediaId}"]`);
      thumb?.querySelector("button")?.setAttribute("aria-current", "true");
      if (thumb && thumbs) thumbs.scrollTo({ left: thumb.offsetLeft - thumbs.clientWidth / 2 + thumb.offsetWidth / 2, behavior: "smooth" });
    };
    thumbs?.querySelectorAll<HTMLElement>("[data-target]").forEach((item) => {
      item.querySelector("button")?.addEventListener("click", () => setActive(item.dataset.target!), { signal });
    });
    // viewer arrows (mobile) and thumbnail arrows
    gallery.querySelectorAll<HTMLElement>("slider-component").forEach((slider) => {
      const list = slider.querySelector<HTMLElement>(".slider, ul");
      if (!list) return;
      const step = () => (list.querySelector<HTMLElement>("li")?.clientWidth ?? list.clientWidth) + 8;
      slider.querySelectorAll<HTMLButtonElement>('[name="previous"], .slider-button--prev').forEach((btn) =>
        btn.addEventListener("click", () => list.scrollBy({ left: -step(), behavior: "smooth" }), { signal }),
      );
      slider.querySelectorAll<HTMLButtonElement>('[name="next"], .slider-button--next').forEach((btn) =>
        btn.addEventListener("click", () => list.scrollBy({ left: step(), behavior: "smooth" }), { signal }),
      );
    });
  });
}

/** Initialised splide slider captured from the live page: pagination dots, arrows and swipe. */
function bindSplide(root: HTMLElement, signal: AbortSignal) {
  root.querySelectorAll<HTMLElement>("splide-component .splide").forEach((splide) => {
    const list = splide.querySelector<HTMLElement>(".splide__list");
    const slides = Array.from(splide.querySelectorAll<HTMLElement>(".splide__slide"));
    const dots = Array.from(splide.querySelectorAll<HTMLButtonElement>(".splide__pagination__page"));
    const prev = splide.querySelector<HTMLButtonElement>(".splide__arrow--prev");
    const next = splide.querySelector<HTMLButtonElement>(".splide__arrow--next");
    if (!list || !slides.length) return;
    let index = 0;
    const go = (i: number) => {
      index = Math.max(0, Math.min(slides.length - 1, i));
      const offset = slides[index].offsetLeft - slides[0].offsetLeft;
      list.style.transition = "transform 400ms cubic-bezier(0.25, 1, 0.5, 1)";
      list.style.transform = `translateX(${-offset}px)`;
      slides.forEach((s, n) => {
        s.classList.toggle("is-active", n === index);
        s.classList.toggle("is-visible", n === index);
      });
      dots.forEach((d, n) => {
        d.classList.toggle("is-active", n === index);
        d.setAttribute("aria-selected", String(n === index));
        d.tabIndex = n === index ? 0 : -1;
      });
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index === slides.length - 1;
      // adaptive height (data-*-adaptive-height="true"): the track follows the active slide
      const track = splide.querySelector<HTMLElement>(".splide__track");
      const inner = slides[index].querySelector<HTMLElement>(".splide__slide__container") ?? slides[index];
      if (track && splide.dataset.desktopAdaptiveHeight === "true") {
        track.style.transition = "height 300ms ease";
        track.style.height = `${inner.offsetHeight}px`;
        list.style.alignItems = "flex-start";
      }
    };
    dots.forEach((d, n) => d.addEventListener("click", () => go(n), { signal }));
    prev?.addEventListener("click", () => go(index - 1), { signal });
    next?.addEventListener("click", () => go(index + 1), { signal });
    let startX: number | null = null;
    list.addEventListener("pointerdown", (e) => (startX = e.clientX), { signal });
    window.addEventListener(
      "pointerup",
      (e) => {
        if (startX === null) return;
        const dx = e.clientX - startX;
        startX = null;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
      },
      { signal },
    );
    window.addEventListener("resize", () => go(index), { signal });
    go(0);
  });
}

/** Judge.me review cards masonry (the app positions cards absolutely in columns). */
function bindJudgemeMasonry(root: HTMLElement, signal: AbortSignal) {
  root.querySelectorAll<HTMLElement>(".jdgm-rev-widg__reviews").forEach((list) => {
    if (!list.querySelector(":scope > .jdgm-rev")) return;
    const widget = list.closest<HTMLElement>(".jdgm-review-widget");
    const layout = () => {
      const cards = Array.from(list.querySelectorAll<HTMLElement>(":scope > .jdgm-rev"));
      // judge.me sizes its widget by container width (small / medium / large)
      if (widget) {
        const w = widget.clientWidth;
        widget.classList.toggle("jdgm-review-widget--small", w <= 600);
        widget.classList.toggle("jdgm-review-widget--medium", w > 600 && w <= 900);
      }
      list.style.position = "relative";
      cards.forEach((c) => (c.style.position = "absolute"));
      const width = list.clientWidth;
      const cardWidth = cards[0].offsetWidth || width;
      const cols = Math.max(1, Math.floor((width + 1) / cardWidth));
      // live widget: cards at 0 / 393 / 787px in a 1168px list, ~15.5px between cards both ways
      const gap = cols > 1 ? 15.5 : 0;
      const vGap = cols > 1 ? 15.5 : 16;
      const heights = new Array(cols).fill(0);
      cards.forEach((card) => {
        const col = heights.indexOf(Math.min(...heights));
        card.style.left = `${col * (cardWidth + gap)}px`;
        card.style.top = `${heights[col]}px`;
        heights[col] += card.offsetHeight + vGap;
      });
      list.style.height = `${Math.max(...heights) - vGap}px`;
    };
    layout();
    window.addEventListener("resize", layout, { signal });
    // "Load More" appends cards and asks for a new layout
    list.addEventListener("jdgm:relayout", layout, { signal });
    list.querySelectorAll("img").forEach((img) => {
      if (!img.complete) img.addEventListener("load", layout, { signal });
    });
  });
}

type StoredReview = {
  id: string;
  verified: boolean;
  rating: number;
  date: string;
  author: string;
  title: string;
  body: string;
  pics: string[];
  source: string;
};

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

const SOURCE_LABELS: Record<string, string> = {
  review_collected_via_store_invitation: "Review collected via store invitation",
  review_written_in_shop_app: "Review written in Shop App",
};

/** Same card markup as the captured podc widget (Judge.me leex theme). */
function reviewCardHtml(r: StoredReview) {
  const stars = Array.from({ length: 5 }, (_, i) => `<span class="jdgm-star ${i < r.rating ? "jdgm--on" : "jdgm--off"}"></span>`).join("");
  const d = new Date(r.date);
  const pad = (n: number) => String(n).padStart(2, "0");
  const date = `${pad(d.getUTCMonth() + 1)}/${pad(d.getUTCDate())}/${d.getUTCFullYear()}`;
  const pics = r.pics
    .map(
      (src, i) =>
        `<a class="jdgm-rev__pic-link" target="_blank" rel="noreferrer noopener" href="${src}" aria-label="${escapeHtml(r.author)} review photo ${i + 1}"><img class="jdgm-rev__pic-img" alt="${escapeHtml(r.author)} review photo" src="${src}" loading="lazy"></a>`,
    )
    .join("");
  const source = SOURCE_LABELS[r.source];
  return `<div class="jdgm-rev jdgm-divider-top jdgm--done-setup jdgm--leex-done-setup" data-verified-buyer="${r.verified}" data-review-id="${r.id}"><div class="jdgm-rev__header"><div class="jdgm-row-product"></div><div class="jdgm-row-rating"><span class="jdgm-rev__rating" data-score="${r.rating}" role="img" aria-label="${r.rating} star review">${stars}</span><time class="jdgm-rev__timestamp" datetime="${r.date}">${date}</time></div><div class="jdgm-row-profile"><div class="jdgm-rev__icon"></div><span class="jdgm-rev__author-wrapper"> <span class="jdgm-rev__author">${escapeHtml(r.author)}</span> ${r.verified ? '<span class="jdgm-rev__buyer-badge-wrapper"> <span class="jdgm-rev__buyer-badge"></span> </span>' : ""}</span></div><div class="jdgm-rev__br"></div></div><div class="jdgm-rev__pics">${pics}</div><div class="jdgm-rev__content"><b class="jdgm-rev__title">${escapeHtml(r.title)}</b><div class="jdgm-rev__body" style="overflow-wrap: break-word;">${r.body}</div>${source ? `<div class="jdgm-rev__transparency-badge-wrapper"><div class="jdgm-rev__transparency-badge" data-badge-type="${r.source}" style="display:inline-flex;align-items:center;padding:4px 8px;margin-right:2px;border-radius:4px;border:1px solid rgb(230,230,230);font-size:12px;color:rgb(123,123,123);">${source}</div></div>` : ""}</div><div class="jdgm-rev__actions"><div class="jdgm-rev__social"></div><div class="jdgm-rev__votes"></div></div></div>`;
}

/** Static Judge.me widgets: "Load More" pulls the next reviews from the locally stored full list. */
function bindJudgemeLoadMore(root: HTMLElement, signal: AbortSignal) {
  root.querySelectorAll<HTMLButtonElement>(".jdgm-paginate__load-more").forEach((button) => {
    const widget = button.closest<HTMLElement>(".jdgm-rev-widg");
    const list = widget?.querySelector<HTMLElement>(".jdgm-rev-widg__reviews");
    if (!widget || !list) return;
    const perPage = Number(button.closest<HTMLElement>(".jdgm-paginate")?.dataset.perPage) || 10;
    let queue: StoredReview[] | null = null;
    button.addEventListener(
      "click",
      async () => {
        if (!queue) {
          button.disabled = true;
          // the podc widget shows the Rise Band review group
          let data = await fetch("/risebands-demo/data/reviews/rise-band.json").then((r) => r.json());
          if (data.sameAs) data = await fetch(`/risebands-demo/data/reviews/${data.sameAs}.json`).then((r) => r.json());
          const shown = new Set(Array.from(list.querySelectorAll<HTMLElement>("[data-review-id]"), (el) => el.dataset.reviewId));
          const rest = (data.reviews as StoredReview[]).filter((r) => !shown.has(r.id));
          // the widget's default sort is "pictures first"
          queue = [...rest.filter((r) => r.pics.length), ...rest.filter((r) => !r.pics.length)];
          button.disabled = false;
        }
        list.insertAdjacentHTML("beforeend", queue.splice(0, perPage).map(reviewCardHtml).join(""));
        list.dispatchEvent(new Event("jdgm:relayout"));
        list.querySelectorAll("img").forEach((img) => {
          if (!img.complete) img.addEventListener("load", () => list.dispatchEvent(new Event("jdgm:relayout")), { once: true });
        });
        if (!queue.length) button.closest<HTMLElement>(".jdgm-paginate")?.remove();
      },
      { signal },
    );
  });
}

const money = (n: number) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`);

/** Kaching Bundles block (rendered markup captured from the live page) + add to cart. */
function bindKaching(root: HTMLElement, signal: AbortSignal, add: ReturnType<typeof useCart>["add"]) {
  const product = getProduct("rise-band");
  root.querySelectorAll<HTMLElement>("kaching-bundles-block").forEach((block) => {
    const bars = Array.from(block.querySelectorAll<HTMLElement>(".kaching-bundles__bar"));
    // per-item discount of each quantity break (from the deal block settings)
    const discounts = [0, 15.5, 22, 25.25];
    const select = (bar: HTMLElement) => {
      bars.forEach((b) => {
        const on = b === bar;
        b.classList.toggle("kaching-bundles__bar--selected", on);
        const radio = b.querySelector<HTMLInputElement>('input[type="radio"]');
        if (radio) radio.checked = on;
      });
    };
    const reprice = (bar: HTMLElement) => {
      if (!product) return;
      const i = bars.indexOf(bar);
      const chosen = Array.from(bar.querySelectorAll<HTMLSelectElement>("select.kaching-bundles__bar-variant-select")).map(
        (s) => product.variants.find((v) => v.title === s.value) ?? product.variants[0],
      );
      if (!chosen.length) return;
      const price = chosen.reduce((sum, v) => sum + v.price - (discounts[i] ?? 0), 0);
      const full = chosen.reduce((sum, v) => sum + (v.compareAtPrice ?? v.price), 0);
      const priceEl = bar.querySelector(".kaching-bundles__bar-price");
      const fullEl = bar.querySelector(".kaching-bundles__bar-full-price");
      const label = bar.querySelector(".kaching-bundles__bar-label");
      if (priceEl) priceEl.textContent = `${money(price)} `;
      if (fullEl) fullEl.textContent = money(full);
      if (label) label.textContent = `SAVE ${money(Math.round((full - price) * 100) / 100)}`;
    };
    bars.forEach((bar) => {
      bar.querySelector("input[type=radio]")?.addEventListener("change", () => select(bar), { signal });
      bar.querySelector(".kaching-bundles__bar-main")?.addEventListener("click", () => select(bar), { signal });
      bar.querySelectorAll("select").forEach((s) =>
        s.addEventListener(
          "change",
          () => {
            s.dataset.value = s.value;
            reprice(bar);
          },
          { signal },
        ),
      );
    });

    const section = block.closest(".shopify-section") ?? root;
    const form = section.querySelector<HTMLFormElement>('form[action$="/cart/add"]');
    form?.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();
        if (!product) return;
        const bar = bars.find((b) => b.classList.contains("kaching-bundles__bar--selected")) ?? bars[0];
        const i = bars.indexOf(bar);
        const title = bar.querySelector(".kaching-bundles__bar-title")?.textContent?.trim() ?? "";
        const selects = Array.from(bar.querySelectorAll<HTMLSelectElement>("select.kaching-bundles__bar-variant-select"));
        const counts = new Map<string, number>();
        selects.forEach((s) => counts.set(s.value, (counts.get(s.value) ?? 0) + 1));
        if (!counts.size) counts.set(product.variants[0].title, 1);
        counts.forEach((quantity, variantTitle) => {
          const variant = product.variants.find((v) => v.title === variantTitle) ?? product.variants[0];
          add({
            product,
            variant,
            quantity,
            unitPrice: variant.price - (discounts[i] ?? 0),
            bundleLabel: i > 0 ? title : undefined,
          });
        });
      },
      { signal },
    );
  });
}

/**
 * Re-creates the theme / app JavaScript behaviours for server-rendered theme HTML
 * (captured markup injected with dangerouslySetInnerHTML).
 */
export function ContentBehaviors({ rootId }: { rootId: string }) {
  const { add } = useCart();
  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;
    const controller = new AbortController();
    const { signal } = controller;
    root.querySelectorAll<HTMLFormElement>('form[action*="/contact"]').forEach((form) => {
      const type = form.querySelector<HTMLInputElement>('input[name="form_type"]')?.value;
      if (type === "customer") bindNewsletterForm(form, signal);
      else bindContactForm(form, signal);
    });
    bindCollapsibleVideos(root, signal);
    bindTabs(root, signal);
    bindTestimonialStrip(root, signal);
    bindMediaGallery(root, signal);
    bindSplide(root, signal);
    bindKaching(root, signal, add);
    bindJudgemeMasonry(root, signal);
    bindJudgemeLoadMore(root, signal);
    // the theme reveals sections on scroll; show them immediately
    root.querySelectorAll(".animate--hidden").forEach((el) => {
      el.classList.remove("animate--hidden");
      el.classList.add("animate--shown");
    });
    return () => controller.abort();
  }, [rootId, add]);
  return null;
}
