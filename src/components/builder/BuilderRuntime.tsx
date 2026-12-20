"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import { products, type Product, type Variant } from "@/lib/products";
import { BuilderKaching, kachingAddToCart } from "./BuilderKaching";
import { BASE, withBase } from "@/lib/base";

/**
 * Re-implements, on top of the static builder markup, what the stripped GemPages / Replo runtimes did:
 * lazy media, carousels, accordions, countdowns, marquees and add-to-cart buttons.
 */
export function BuilderRuntime({ handle }: { handle: string }) {
  const { add } = useCart();
  const router = useRouter();
  const [kachingHosts, setKachingHosts] = useState<Element[]>([]);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(`[data-builder-root="${handle}"]`);
    if (!root) return;
    const cleanups: Array<() => void> = [];
    // eslint-disable-next-line react-hooks/set-state-in-effect -- portal targets only exist in the injected markup
    setKachingHosts([...root.querySelectorAll("kaching-bundle")]);

    revealLazy(root);
    fixProductLinks(root);
    cleanups.push(...[...root.querySelectorAll<HTMLElement>("gp-countdown-timer")].map(countdown));
    cleanups.push(...[...root.querySelectorAll<HTMLElement>("gp-accordion")].map(accordion));
    cleanups.push(...[...root.querySelectorAll<HTMLElement>(".gem-slider, .gem-slider-wrapper")].map(carousel));

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const button = target.closest<HTMLElement>("gp-product-button, [data-builder-atc]");
      if (button && root.contains(button)) {
        event.preventDefault();
        const form = button.closest("form") ?? button.closest("gp-product")?.querySelector("form");
        const host = form?.querySelector("kaching-bundle");
        const kachingAdd = host ? kachingAddToCart.get(host) : undefined;
        if (kachingAdd) kachingAdd();
        else {
          const line = lineFor(form ?? null);
          if (line) add(line);
        }
        // GemPages product buttons redirect after adding (gp-href="/cart"); the listicles have no cart drawer
        const href = button.getAttribute("gp-href");
        if (href && href !== "#") router.push(href.startsWith("/") ? href : "/cart");
        return;
      }
      // Replo CTA buttons: the Replo runtime opened the product page in a new tab
      const replo = target.closest<HTMLElement>("#replo-fullpage-element button");
      if (replo && !replo.closest("form")) {
        event.preventDefault();
        window.open(withBase(REPLO_CTA_URL), "_blank", "noopener");
      }
    };
    const onSubmit = (event: SubmitEvent) => {
      const form = event.target as HTMLFormElement;
      if (!root.contains(form)) return;
      event.preventDefault();
      const line = lineFor(form);
      if (line) add(line);
    };
    root.addEventListener("click", onClick);
    root.addEventListener("submit", onSubmit);
    cleanups.push(() => {
      root.removeEventListener("click", onClick);
      root.removeEventListener("submit", onSubmit);
    });
    return () => cleanups.forEach((fn) => fn());
  }, [handle, add, router]);

  return (
    <>
      {kachingHosts.map((host, i) => (
        <BuilderKaching key={i} host={host} />
      ))}
    </>
  );
}

/* ---------- catalog ---------- */

const byVariant = new Map<number, { product: Product; variant: Variant }>();
for (const product of products) for (const variant of product.variants) byVariant.set(variant.id, { product, variant });

function lineFor(form: Element | null): { product: Product; variant: Variant; quantity: number; unitPrice?: number; bundleLabel?: string } | null {
  const idInput = form?.querySelector<HTMLInputElement>('input[name="id"]');
  const found = idInput ? byVariant.get(Number(idInput.value)) : undefined;
  const fallback = products.find((p) => p.handle === "rise-band")!;
  const { product, variant } = found ?? { product: fallback, variant: fallback.variants[0] };
  const qty = Number(form?.querySelector<HTMLInputElement>('input[name="quantity"]')?.value) || 1;
  const bundle = form?.querySelector<HTMLElement>("[data-builder-bundle-selected]");
  if (bundle) {
    const quantity = Number(bundle.dataset.quantity) || qty;
    const unitPrice = Number(bundle.dataset.unitPrice) || undefined;
    return { product, variant, quantity, unitPrice, bundleLabel: bundle.dataset.label || undefined };
  }
  return { product, variant, quantity: qty };
}

const REPLO_CTA_URL = "/products/deaf-band";

/** Links to product handles that only exist on the original store fall back to the deaf-band PDP. */
function fixProductLinks(root: HTMLElement) {
  const handles = new Set(products.map((p) => p.handle));
  root.querySelectorAll<HTMLAnchorElement>(`a[href^="${BASE}/products/"]`).forEach((a) => {
    const url = new URL(a.getAttribute("href")!, location.origin);
    const handle = url.pathname.slice(BASE.length).split("/")[2];
    if (handle && !handles.has(handle)) a.setAttribute("href", `${BASE}/products/deaf-band${url.search}`);
  });
}

/* ---------- lazy media ---------- */

function revealLazy(root: HTMLElement) {
  root.querySelectorAll(".gps-lazy").forEach((el) => el.classList.remove("gps-lazy"));
  root.querySelectorAll<HTMLElement>("img[data-src], source[data-src], iframe[data-src]").forEach((el) => {
    if (!el.getAttribute("src") || el.getAttribute("src")!.startsWith("data:")) el.setAttribute("src", el.dataset.src!);
  });
  root.querySelectorAll<HTMLElement>("[data-srcset]").forEach((el) => el.setAttribute("srcset", el.dataset.srcset!));
  root.querySelectorAll<HTMLVideoElement>("video[data-src]").forEach((video) => {
    if (!video.getAttribute("src")) video.src = video.dataset.src!;
    if (video.dataset.poster) video.poster = video.dataset.poster;
    if (video.autoplay) {
      video.muted = true;
      video.play().catch(() => undefined);
    }
  });
  root.querySelectorAll("gp-lite-html5-embed").forEach((el) => el.setAttribute("is-check-loaded", "true"));
}

/* ---------- countdown (GemPages evergreen / standard) ---------- */

type CountdownData = {
  behaviour?: string;
  dateStandard?: string | number;
  loopAfterFinish?: boolean;
  timerEverygreen?: { days?: number; hours?: number; mins?: number; seconds?: number };
  timerDaily?: { format?: string; hours?: number; mins?: number };
  uid?: string;
};

function readData<T>(el: Element, attr = "gp-data"): T | null {
  try {
    return JSON.parse(el.getAttribute(attr) ?? "") as T;
  } catch {
    return null;
  }
}

function countdown(el: HTMLElement) {
  const data = readData<CountdownData>(el) ?? {};
  const parts = {
    week: el.querySelector("#week .gp-countdown-number"),
    day: el.querySelector("#day .gp-countdown-number"),
    hour: el.querySelector("#hour .gp-countdown-number"),
    minute: el.querySelector("#minute .gp-countdown-number"),
    second: el.querySelector("#second .gp-countdown-number"),
  };
  const ever = data.timerEverygreen ?? {};
  const duration =
    ((ever.days ?? 0) * 86400 + (ever.hours ?? 0) * 3600 + (ever.mins ?? 0) * 60 + (ever.seconds ?? 0)) * 1000 || 3600_000;
  let end: number;
  if (data.behaviour === "evergreen") {
    const key = `gp-countdown-${data.uid ?? "x"}`;
    let start = Date.now();
    try {
      const saved = Number(localStorage.getItem(key));
      if (saved) start = saved;
      else localStorage.setItem(key, String(start));
    } catch {
      /* storage unavailable: count from page load */
    }
    end = start + duration;
  } else if (data.behaviour === "daily") {
    const d = new Date();
    d.setHours(data.timerDaily?.hours ?? 0, data.timerDaily?.mins ?? 0, 0, 0);
    if (d.getTime() <= Date.now()) d.setDate(d.getDate() + 1);
    end = d.getTime();
  } else {
    end = new Date(data.dateStandard ?? Date.now()).getTime();
  }
  const pad = (n: number) => String(n).padStart(2, "0");
  const tick = () => {
    let left = end - Date.now();
    if (left < 0) {
      if (data.loopAfterFinish && data.behaviour !== "standard") {
        end += Math.ceil(-left / duration) * duration;
        left = end - Date.now();
      } else left = 0;
    }
    let s = Math.floor(left / 1000);
    const showWeek = !!parts.week;
    const showDay = !!parts.day;
    const weeks = showWeek ? Math.floor(s / 604800) : 0;
    s -= weeks * 604800;
    const days = showDay ? Math.floor(s / 86400) : 0;
    s -= days * 86400;
    const hours = Math.floor(s / 3600);
    s -= hours * 3600;
    const mins = Math.floor(s / 60);
    const secs = s - mins * 60;
    if (parts.week) parts.week.textContent = pad(weeks);
    if (parts.day) parts.day.textContent = pad(days);
    if (parts.hour) parts.hour.textContent = pad(hours);
    if (parts.minute) parts.minute.textContent = pad(mins);
    if (parts.second) parts.second.textContent = pad(secs);
  };
  tick();
  const id = window.setInterval(tick, 1000);
  return () => window.clearInterval(id);
}

/* ---------- accordion ---------- */

type AccordionData = { setting?: { iconExpand?: string; iconCollapse?: string; expandedMode?: string } };

function accordion(el: HTMLElement) {
  const setting = readData<AccordionData>(el)?.setting ?? {};
  const items = [...el.querySelectorAll<HTMLElement>(".gp-accordion-item")];
  const openInner = items
    .map((item) => item.querySelector<HTMLElement>(".gp-accordion-item_body-inner")?.getAttribute("style") ?? "")
    .find((style) => style.includes("--pt"));
  const setOpen = (item: HTMLElement, open: boolean) => {
    const body = item.querySelector<HTMLElement>(".gp-accordion-item_body");
    const inner = item.querySelector<HTMLElement>(".gp-accordion-item_body-inner");
    const icon = item.querySelector<HTMLElement>(".gp-accordion-item_icon");
    if (body) body.style.gridTemplateRows = open ? "1fr" : "0fr";
    if (inner && openInner) inner.setAttribute("style", open ? openInner : openInner.replace(/--p[tb]:[^;]*;?/g, ""));
    if (icon && setting.iconExpand && setting.iconCollapse) icon.innerHTML = open ? setting.iconExpand : setting.iconCollapse;
    item.dataset.open = open ? "true" : "false";
  };
  items.forEach((item) => {
    const body = item.querySelector<HTMLElement>(".gp-accordion-item_body");
    item.dataset.open = body?.style.gridTemplateRows === "1fr" ? "true" : "false";
  });
  const onClick = (event: MouseEvent) => {
    const header = (event.target as HTMLElement).closest(".gp-accordion-item_header");
    if (!header || !el.contains(header)) return;
    const item = header.closest<HTMLElement>(".gp-accordion-item");
    if (!item) return;
    const open = item.dataset.open !== "true";
    if (open && setting.expandedMode === "single") items.forEach((other) => other !== item && setOpen(other, false));
    setOpen(item, open);
  };
  el.addEventListener("click", onClick);
  return () => el.removeEventListener("click", onClick);
}

/* ---------- carousel (GemPages gem-slider / gem-slider-wrapper) ---------- */

type CarouselSetting = {
  itemNumber?: Record<string, number>;
  loop?: Record<string, boolean>;
  autoplay?: boolean;
  autoplayTimeout?: number;
  dotColor?: Record<string, string>;
  dotActiveColor?: Record<string, string>;
  dotSize?: Record<string, number>;
};

const device = () => (window.innerWidth < 768 ? "mobile" : window.innerWidth < 1024 ? "tablet" : "desktop");
const pick = <T,>(record: Record<string, T> | undefined, fallback: T): T => {
  if (!record) return fallback;
  const d = device();
  return record[d] ?? (d === "mobile" ? record.tablet : undefined) ?? record.desktop ?? fallback;
};

/** GemPages sizes slides with `--maxw: calc(20% - 6.4px)` and lets JS add the matching gap (8px here). */
function slideGap(item: HTMLElement | undefined) {
  const m = item?.getAttribute("style")?.match(/--minw:calc\(\s*(?:100%\s*\/\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)%)\s*-\s*(\d+(?:\.\d+)?)px\)/);
  if (!m) return null;
  const n = m[1] ? Number(m[1]) : 100 / Number(m[2]);
  return n > 1 ? (Number(m[3]) * n) / (n - 1) : null;
}

const carousels = new WeakMap<Element, (index: number) => void>();

function carousel(slider: HTMLElement) {
  const isWrapper = slider.classList.contains("gem-slider-wrapper");
  const viewport = isWrapper ? (slider.parentElement ?? slider) : slider;
  const host = slider.closest("gp-carousel, gp-carousel-v3, gp-product-images-v3");
  const data = host ? readData<{ setting?: CarouselSetting } & CarouselSetting>(host) : null;
  const setting: CarouselSetting = data?.setting ?? data ?? {};
  const wrapper = host ?? viewport.parentElement ?? viewport;
  const items = () => [...slider.children].filter((c) => c.classList.contains("gem-slider-item")) as HTMLElement[];
  if (isWrapper && !slider.style.gap) {
    const gap = slideGap(items()[0]);
    if (gap) slider.style.gap = `${gap}px`;
  }
  let index = 0;
  const perView = () => {
    const first = items()[0];
    if (first && viewport.clientWidth) return Math.max(1, Math.round(viewport.clientWidth / first.getBoundingClientRect().width));
    return Math.max(1, Math.floor(pick(setting.itemNumber, 1)));
  };
  const maxIndex = () => Math.max(0, items().length - perView());
  const dotsBox = wrapper.querySelector<HTMLElement>(".gp-carousel-dot-container");

  const renderDots = () => {
    if (!dotsBox || getComputedStyle(dotsBox).display === "none") return;
    const count = maxIndex() + 1;
    if (dotsBox.childElementCount !== count) {
      dotsBox.innerHTML = "";
      for (let i = 0; i < count; i++) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
        dot.className = "builder-carousel-dot";
        const size = pick(setting.dotSize, 12);
        dot.style.width = dot.style.height = `${size}px`;
        dot.addEventListener("click", () => go(i));
        dotsBox.appendChild(dot);
      }
    }
    [...dotsBox.children].forEach((dot, i) => {
      (dot as HTMLElement).style.background =
        i === index ? pick(setting.dotActiveColor, "#242424") : pick(setting.dotColor, "rgba(0,0,0,.2)");
    });
  };
  const go = (i: number, smooth = true) => {
    const max = maxIndex();
    const loop = pick(setting.loop, false);
    index = i > max ? (loop ? 0 : max) : i < 0 ? (loop ? max : 0) : i;
    const list = items();
    const target = list[index];
    if (target) viewport.scrollTo({ left: target.offsetLeft - list[0].offsetLeft, behavior: smooth ? "smooth" : "auto" });
    renderDots();
  };
  carousels.set(slider, go);
  const prev = wrapper.querySelector<HTMLElement>(".gem-slider-previous, .gp-carousel-action-back");
  const next = wrapper.querySelector<HTMLElement>(".gem-slider-next, .gp-carousel-action-next");
  const onPrev = (e: Event) => {
    e.preventDefault();
    go(index - 1);
  };
  const onNext = (e: Event) => {
    e.preventDefault();
    go(index + 1);
  };
  prev?.addEventListener("click", onPrev);
  next?.addEventListener("click", onNext);

  // swipe / drag
  let startX: number | null = null;
  const onDown = (e: PointerEvent) => {
    startX = e.clientX;
  };
  const onUp = (e: PointerEvent) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  };
  viewport.addEventListener("pointerdown", onDown);
  window.addEventListener("pointerup", onUp);

  // product gallery: a thumbnail click shows that image in the featured carousel
  const gallery = slider.closest(".gallery-wrapper")?.closest("gp-product-images-v3");
  const onThumb = (e: Event) => {
    const item = (e.target as HTMLElement).closest(".gem-slider-item");
    if (!item || !gallery) return;
    const i = items().indexOf(item as HTMLElement);
    gallery.querySelectorAll(".gp-featured-image-wrapper .gem-slider-wrapper").forEach((featured) => carousels.get(featured)?.(i));
    items().forEach((thumb, n) => thumb.classList.toggle("builder-thumb-active", n === i));
  };
  if (gallery) slider.addEventListener("click", onThumb);

  let timer = 0;
  if (setting.autoplay) timer = window.setInterval(() => go(index + 1), (setting.autoplayTimeout ?? 3) * 1000);
  const onResize = () => go(index, false);
  window.addEventListener("resize", onResize);
  renderDots();

  return () => {
    prev?.removeEventListener("click", onPrev);
    next?.removeEventListener("click", onNext);
    viewport.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("resize", onResize);
    if (gallery) slider.removeEventListener("click", onThumb);
    window.clearInterval(timer);
  };
}
