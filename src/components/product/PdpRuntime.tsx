"use client";

import { useEffect } from "react";

/**
 * Behaviour for the theme markup injected verbatim on the product page (the original runs
 * Shrine's global.js / splide / swiper): carousels, popup modals, inline videos.
 * Only touches elements inside `[data-pdp]` nodes.
 */

const ARROW =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40" focusable="false"><path d="m15.5 0.932-4.3 4.38 14.5 14.6-14.5 14.5 4.3 4.4 14.6-14.6 4.4-4.3-4.4-4.4-14.6-14.6z"></path></svg>';

function initSplide(host: HTMLElement): () => void {
  const splide = host.querySelector<HTMLElement>(".splide");
  const track = splide?.querySelector<HTMLElement>(".splide__track");
  const list = track?.querySelector<HTMLElement>(".splide__list");
  if (!splide || !track || !list) return () => {};
  const slides = Array.from(list.children) as HTMLElement[];
  const d = host.dataset;
  let index = 0;
  let timer = 0;
  let active = false;
  const arrows = splide.querySelector<HTMLElement>(".splide__arrows");
  const pagination = splide.querySelector<HTMLElement>(".splide__pagination");

  const cfg = () => {
    const mobile = window.innerWidth < 750;
    return {
      mobile,
      destroyed: mobile ? d.destroyMobile === "true" : d.destroyDesktop === "true",
      perPage: Number((mobile ? d.slidesMobile : d.slidesDesktop) || 1),
      gap: Number((mobile ? d.gapMobile : d.gapDesktop) || 0),
      padding: Number((mobile ? d.sidePaddingMobile : d.sidePaddingDesktop) || 0),
      adaptive: splide.dataset[mobile ? "mobileAdaptiveHeight" : "desktopAdaptiveHeight"] === "true",
    };
  };

  const pages = () => Math.max(1, slides.length - cfg().perPage + 1);

  const render = () => {
    const c = cfg();
    if (!active) return;
    const inner = track.clientWidth - c.padding * 2;
    const width = (inner - c.gap * (c.perPage - 1)) / c.perPage;
    list.style.transform = `translateX(${-index * (width + c.gap)}px)`;
    slides.forEach((s, i) => {
      s.classList.toggle("is-active", i === index);
      s.classList.toggle("is-visible", i >= index && i < index + c.perPage);
    });
    pagination?.querySelectorAll("button").forEach((b, i) => b.classList.toggle("is-active", i === index));
    if (c.adaptive) {
      const h = slides[index]?.offsetHeight;
      if (h) track.style.height = `${h}px`;
    }
  };

  const layout = () => {
    const c = cfg();
    active = !c.destroyed && slides.length > 0;
    splide.classList.toggle("is-initialized", active);
    splide.classList.toggle("is-overflow", active && slides.length > c.perPage);
    if (!active) {
      list.style.removeProperty("transform");
      track.style.removeProperty("height");
      track.style.removeProperty("padding");
      slides.forEach((s) => {
        s.style.removeProperty("width");
        s.style.removeProperty("margin-right");
      });
      return;
    }
    const inner = track.clientWidth - c.padding * 2;
    const width = (inner - c.gap * (c.perPage - 1)) / c.perPage;
    track.style.paddingLeft = `${c.padding}px`;
    track.style.paddingRight = `${c.padding}px`;
    list.style.transition = "transform 0.4s ease";
    if (c.adaptive) {
      list.style.alignItems = "flex-start";
      track.style.transition = "height 0.3s ease";
    }
    slides.forEach((s) => {
      s.style.setProperty("width", `${width}px`, "important");
      s.style.setProperty("margin-right", `${c.gap}px`, "important");
    });
    index = Math.min(index, pages() - 1);
    // arrows + dots, like splide's generated markup
    if (arrows && !arrows.childElementCount && slides.length > c.perPage) {
      const color = d.arrowsColor ? ` color-${d.arrowsColor}` : "";
      arrows.innerHTML = `<button class="splide__arrow splide__arrow--prev${color}" type="button" aria-label="Previous slide">${ARROW}</button><button class="splide__arrow splide__arrow--next${color}" type="button" aria-label="Next slide">${ARROW}</button>`;
      arrows.querySelector(".splide__arrow--prev")?.addEventListener("click", () => go(index - 1));
      arrows.querySelector(".splide__arrow--next")?.addEventListener("click", () => go(index + 1));
    }
    if (pagination) {
      const count = pages();
      if (pagination.childElementCount !== count && count > 1) {
        pagination.innerHTML = Array.from(
          { length: count },
          (_, i) => `<li role="presentation"><button class="splide__pagination__page${d.dotsColor ? ` color-${d.dotsColor}` : ""}" type="button" aria-label="Go to slide ${i + 1}"></button></li>`,
        ).join("");
        pagination.querySelectorAll("button").forEach((b, i) => b.addEventListener("click", () => go(i)));
      }
    }
    render();
  };

  const go = (to: number) => {
    const count = pages();
    index = host.dataset.type === "loop" ? ((to % count) + count) % count : Math.max(0, Math.min(to, count - 1));
    render();
    restart();
  };

  const restart = () => {
    window.clearInterval(timer);
    if (host.dataset.autoplay === "true" && active) {
      timer = window.setInterval(() => {
        const count = pages();
        index = (index + 1) % count;
        render();
      }, Number(host.dataset.autoplaySpeed || 5) * 1000);
    }
  };

  // swipe
  let startX = 0;
  let dragging = false;
  const down = (e: PointerEvent) => {
    if (!active) return;
    dragging = true;
    startX = e.clientX;
  };
  const up = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  };
  track.addEventListener("pointerdown", down);
  window.addEventListener("pointerup", up);
  const onResize = () => layout();
  window.addEventListener("resize", onResize);
  layout();
  restart();
  return () => {
    window.clearInterval(timer);
    track.removeEventListener("pointerdown", down);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("resize", onResize);
  };
}

/** ss_product_videos (Swiper on the original): horizontal drag scroll + scrollbar + tap to play. */
function initVideoSlider(slider: HTMLElement): () => void {
  const wrapper = slider.querySelector<HTMLElement>(".swiper-wrapper");
  if (!wrapper) return () => {};
  slider.classList.add("pdp-video-slider");
  // show the first frame as poster, like the lazy-loaded swiper slides
  wrapper.querySelectorAll("video").forEach((v) => {
    const src = v.getAttribute("src");
    if (src && !src.includes("#t=")) {
      v.setAttribute("src", `${src}#t=0.1`);
      v.load();
    }
  });
  const bar = slider.parentElement?.querySelector<HTMLElement>("[class*='video-scrollbar']");
  let drag = bar?.querySelector<HTMLElement>(".swiper-scrollbar-drag") ?? null;
  if (bar && !drag) {
    drag = document.createElement("div");
    drag.className = "swiper-scrollbar-drag";
    bar.appendChild(drag);
  }
  const update = () => {
    if (!bar || !drag) return;
    const ratio = wrapper.clientWidth / wrapper.scrollWidth;
    drag.style.width = `${ratio * 100}%`;
    drag.style.transform = `translateX(${(wrapper.scrollLeft / wrapper.clientWidth) * (bar.clientWidth * ratio)}px)`;
  };
  wrapper.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
  const onClick = (e: Event) => {
    const slide = (e.target as HTMLElement).closest(".swiper-slide");
    const video = slide?.querySelector("video");
    if (!video) return;
    const icon = slide?.querySelector("[class*='video-icon']");
    if (video.paused) {
      wrapper.querySelectorAll("video").forEach((v) => v !== video && v.pause());
      wrapper.querySelectorAll("[class*='video-icon']").forEach((i) => i.classList.remove("active"));
      video.muted = false;
      void video.play();
      icon?.classList.add("active");
    } else {
      video.pause();
      icon?.classList.remove("active");
    }
  };
  wrapper.addEventListener("click", onClick);
  return () => {
    wrapper.removeEventListener("scroll", update);
    window.removeEventListener("resize", update);
    wrapper.removeEventListener("click", onClick);
  };
}

export function PdpRuntime() {
  useEffect(() => {
    const roots = Array.from(document.querySelectorAll<HTMLElement>("[data-pdp]"));
    const cleanups: (() => void)[] = [];

    roots.forEach((root) => {
      root.querySelectorAll<HTMLElement>("splide-component").forEach((el) => cleanups.push(initSplide(el)));
      root.querySelectorAll<HTMLElement>(".swiper").forEach((el) => cleanups.push(initVideoSlider(el)));
      // internal-video: the theme's play button toggles playback
      root.querySelectorAll<HTMLElement>("internal-video").forEach((el) => {
        const video = el.querySelector("video");
        const button = el.querySelector<HTMLElement>(".internal-video__play");
        if (!video) return;
        if (el.dataset.autoplay === "true") {
          video.muted = true;
          void video.play().catch(() => {});
        }
        const toggle = () => (video.paused ? void video.play() : video.pause());
        button?.addEventListener("click", toggle);
        cleanups.push(() => button?.removeEventListener("click", toggle));
      });
    });

    // modal-opener -> modal-dialog (sizing chart popup)
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const opener = target.closest<HTMLElement>("[data-pdp] modal-opener[data-modal]");
      if (opener && opener.querySelector(".product-popup-modal__button")) {
        const modal = document.querySelector<HTMLElement>(opener.dataset.modal!);
        if (modal) {
          modal.setAttribute("open", "");
          document.body.classList.add("overflow-hidden");
          e.preventDefault();
        }
        return;
      }
      const modal = target.closest<HTMLElement>("[data-pdp] modal-dialog[open]");
      if (modal && (target.closest(".product-popup-modal__toggle") || target === modal)) {
        modal.removeAttribute("open");
        document.body.classList.remove("overflow-hidden");
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      document.querySelectorAll("[data-pdp] modal-dialog[open]").forEach((m) => m.removeAttribute("open"));
      document.body.classList.remove("overflow-hidden");
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      cleanups.forEach((c) => c());
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  return null;
}
