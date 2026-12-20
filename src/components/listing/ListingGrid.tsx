"use client";

import { useMemo, useRef, useState } from "react";
import { minPrice, type Product } from "@/lib/products";
import { CheckboxIcons, IconCaret, IconClose, IconFilter, Spinner } from "./icons";
import { CustomElement } from "./CustomElement";
import { ProductCard } from "./ProductCard";
import { withBase } from "@/lib/base";

export type SortOption = { value: string; label: string };

export const COLLECTION_SORT_OPTIONS: SortOption[] = [
  { value: "manual", label: "Featured" },
  { value: "most-relevant", label: "Most relevant" },
  { value: "best-selling", label: "Best selling" },
  { value: "title-ascending", label: "Alphabetically, A-Z" },
  { value: "title-descending", label: "Alphabetically, Z-A" },
  { value: "price-ascending", label: "Price, low to high" },
  { value: "price-descending", label: "Price, high to low" },
  { value: "created-ascending", label: "Date, old to new" },
  { value: "created-descending", label: "Date, new to old" },
];

export const SEARCH_SORT_OPTIONS: SortOption[] = [
  { value: "relevance", label: "Relevance" },
  { value: "price-ascending", label: "Price, low to high" },
  { value: "price-descending", label: "Price, high to low" },
];

export type PageResult = { title: string; url: string };

type ListingGridProps = {
  products: Product[];
  sortOptions: SortOption[];
  defaultSort: string;
  /** "collection" → animated grid with quick-add buttons; "search" → search results grid (+ page cards). */
  mode: "collection" | "search";
  resetHref: string;
  pages?: PageResult[];
  /** Drawer flavour of the mobile filter menu (collection = accordion). */
  drawerClass?: string;
};

const isAvailable = (product: Product) => product.variants.some((v) => v.available);
const maxPrice = (products: Product[]) => Math.max(0, ...products.flatMap((p) => p.variants.map((v) => v.price)));

function sortProducts(products: Product[], sort: string) {
  const list = [...products];
  const byTitle = (a: Product, b: Product) => a.title.localeCompare(b.title, "en", { sensitivity: "base" });
  switch (sort) {
    case "title-ascending":
      return list.sort(byTitle);
    case "title-descending":
      return list.sort((a, b) => byTitle(b, a));
    case "price-ascending":
      return list.sort((a, b) => minPrice(a) - minPrice(b));
    case "price-descending":
      return list.sort((a, b) => minPrice(b) - minPrice(a));
    case "created-ascending":
      return list.sort((a, b) => a.id - b.id);
    case "created-descending":
      return list.sort((a, b) => b.id - a.id);
    default:
      return list; // manual / relevance / best-selling keep the source order
  }
}

export function ListingGrid({
  products,
  sortOptions,
  defaultSort,
  mode,
  resetHref,
  pages = [],
  drawerClass = "drawer--open-accordion",
}: ListingGridProps) {
  const [sort, setSort] = useState(defaultSort);
  const [inStock, setInStock] = useState(false);
  const [outOfStock, setOutOfStock] = useState(false);
  const [gte, setGte] = useState<number | null>(null);
  const [lte, setLte] = useState<number | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const max = maxPrice(products);
  const inStockCount = products.filter(isAvailable).length;
  const outCount = products.length - inStockCount;

  const visible = useMemo(() => {
    const filtered = products.filter((p) => {
      if (inStock !== outOfStock && isAvailable(p) !== inStock) return false;
      const price = minPrice(p);
      if (gte != null && price < gte) return false;
      if (lte != null && price > lte) return false;
      return true;
    });
    return sortProducts(filtered, sort);
  }, [products, inStock, outOfStock, gte, lte, sort]);

  // Pages only show when no product-only filter narrows the results (as on Shopify).
  const filtersActive = inStock || outOfStock || gte != null || lte != null;
  const shownPages = mode === "search" && !filtersActive && sort === "relevance" ? pages : [];
  const total = visible.length + shownPages.length;
  const countText = mode === "search" ? `${total} result${total === 1 ? "" : "s"}` : `${total} product${total === 1 ? "" : "s"}`;

  const resetAll = () => {
    setInStock(false);
    setOutOfStock(false);
    setGte(null);
    setLte(null);
  };

  const availabilityList = (prefix: string, itemClass: string, labelClass = "") => (
    <ul className={`${prefix === "mobile" ? "mobile-facets__list" : "facets__list"} list-unstyled no-js-hidden facets-list--checkbox`} role="list">
      {[
        { value: "1", label: "In stock", count: inStockCount, checked: inStock, set: setInStock },
        { value: "0", label: "Out of stock", count: outCount, checked: outOfStock, set: setOutOfStock },
      ].map((item, i) => {
        const id = `Filter-filter.v.availability-${prefix === "mobile" ? "mobile-" : ""}${i + 1}`;
        const disabled = item.count === 0;
        return (
          <li key={item.value} className={itemClass}>
            <label
              htmlFor={id}
              className={`facet-item facet-checkbox ${labelClass} ${disabled ? "disabled" : ""} ${item.checked ? "active" : "inactive"}`}
            >
              <input
                type="checkbox"
                name="filter.v.availability"
                value={item.value}
                id={id}
                className="visually-hidden"
                disabled={disabled}
                checked={item.checked}
                onChange={(e) => item.set(e.target.checked)}
              />
              <CheckboxIcons />
              <span aria-hidden="true">
                {item.label} ({item.count})
              </span>
              <span className="visually-hidden">
                {item.label} ({item.count} products)
              </span>
            </label>
          </li>
        );
      })}
    </ul>
  );

  const priceRange = (prefix: string) => (
    <PriceRange prefix={prefix} max={max} gte={gte} lte={lte} setGte={setGte} setLte={setLte} />
  );

  const sortSelect = (id: string, className: string) => (
    <select name="sort_by" className={className} id={id} value={sort} onChange={(e) => setSort(e.target.value)}>
      {sortOptions.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );

  const selectedAvailability = Number(inStock) + Number(outOfStock);

  return (
    <>
      <aside aria-labelledby="verticalTitle" className="facets-wrapper page-width" id="main-collection-filters">
        <div className="facets-container">
          <CustomElement tag="facet-filters-form" className="facets small-hide">
            <form id="FacetFiltersForm" className="facets__form" onSubmit={(e) => e.preventDefault()}>
              <div id="FacetsWrapperDesktop" className="facets__wrapper">
                <h2 className="facets__heading caption-large text-body" id="verticalTitle" tabIndex={-1}>
                  Filter:
                </h2>
                <FacetDisclosure label="Availability">
                  <div className="facets__header">
                    <span className="facets__selected no-js-hidden">{selectedAvailability} selected</span>
                    <a
                      href={withBase(resetHref)}
                      className="facets__reset link underlined-link"
                      onClick={(e) => {
                        e.preventDefault();
                        setInStock(false);
                        setOutOfStock(false);
                      }}
                    >
                      Reset
                    </a>
                  </div>
                  <fieldset className="facets-wrap parent-wrap">
                    <legend className="visually-hidden">Availability</legend>
                    {availabilityList("desktop", "list-menu__item facets__item")}
                  </fieldset>
                </FacetDisclosure>
                <FacetDisclosure label="Price">
                  <div className="facets__header">
                    <span className="facets__selected">
                      ${(gte ?? 0).toFixed(2)}-&nbsp;${(lte ?? max).toFixed(2)}
                    </span>
                    <a
                      href={withBase(resetHref)}
                      className="facets__reset link underlined-link"
                      onClick={(e) => {
                        e.preventDefault();
                        setGte(null);
                        setLte(null);
                      }}
                    >
                      Reset
                    </a>
                  </div>
                  {priceRange("")}
                </FacetDisclosure>
              </div>
              <ActiveFacets
                className="active-facets active-facets-desktop active-facets--desktop-horizontal"
                inStock={inStock}
                outOfStock={outOfStock}
                gte={gte}
                lte={lte}
                max={max}
                setInStock={setInStock}
                setOutOfStock={setOutOfStock}
                clearPrice={() => {
                  setGte(null);
                  setLte(null);
                }}
                resetAll={resetAll}
                resetHref={resetHref}
              />
              <div className="facet-filters sorting caption">
                <div className="facet-filters__field">
                  <h2 className="facet-filters__label caption-large text-body">
                    <label htmlFor="SortBy">Sort by:</label>
                  </h2>
                  <div className="select">
                    {sortSelect("SortBy", "facet-filters__sort select__select caption-large")}
                    <IconCaret />
                  </div>
                </div>
              </div>
              <div className="product-count light" role="status">
                <h2 className="product-count__text text-body">
                  <span id="ProductCountDesktop">{countText}</span>
                </h2>
                <div className="loading-overlay__spinner">
                  <Spinner />
                </div>
              </div>
            </form>
          </CustomElement>

          <div className={`mobile-facets__wrapper medium-hide large-up-hide ${drawerClass}`} data-breakpoint="mobile">
            <details
              className={`mobile-facets__disclosure disclosure-has-popup ${drawerOpen ? "menu-opening" : ""}`}
              open={drawerOpen}
              onToggle={(e) => setDrawerOpen((e.currentTarget as HTMLDetailsElement).open)}
            >
              <summary className="mobile-facets__open-wrapper focus-offset drawer__main-open">
                <span className="mobile-facets__open">
                  <IconFilter />
                  <span className="mobile-facets__open-label">Filter and sort</span>
                </span>
                <span tabIndex={0} className="mobile-facets__close mobile-facets__close--no-js">
                  <IconClose />
                </span>
              </summary>
              <CustomElement tag="facet-filters-form">
              <form id="FacetFiltersFormMobile" className="mobile-facets" onSubmit={(e) => e.preventDefault()}>
                <div className="mobile-facets__inner gradient">
                  <div className="mobile-facets__header">
                    <div className="mobile-facets__header-inner">
                      <h2 className="mobile-facets__heading">Filter and sort</h2>
                      <p className="mobile-facets__count">{countText}</p>
                    </div>
                  </div>
                  <div className="mobile-facets__main has-submenu gradient">
                    <MobileFacet label="Availability" index={1}>
                      <div className="mobile-facets__submenu gradient">{availabilityList("mobile", "mobile-facets__item list-menu__item", "mobile-facets__label")}</div>
                    </MobileFacet>
                    <MobileFacet label="Price" index={2}>
                      <div className="mobile-facets__submenu gradient">{priceRange("Mobile-")}</div>
                    </MobileFacet>
                    <div className="mobile-facets__details js-filter" data-index="mobile-sort">
                      <div className="mobile-facets__summary">
                        <div className="mobile-facets__sort">
                          <label htmlFor="SortBy-mobile">Sort by:</label>
                          <div className="select">
                            {sortSelect("SortBy-mobile", "select__select")}
                            <IconCaret />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mobile-facets__footer">
                      <div className="mobile-facets__clear-wrapper">
                        <a
                          href={withBase(resetHref)}
                          className="mobile-facets__clear underlined-link center flex-center"
                          onClick={(e) => {
                            e.preventDefault();
                            resetAll();
                          }}
                        >
                          Remove all
                        </a>
                      </div>
                      <button type="button" className="no-js-hidden button button--primary" onClick={() => setDrawerOpen(false)}>
                        Apply
                      </button>
                    </div>
                  </div>
                </div>
              </form>
              </CustomElement>
            </details>
          </div>
          <div className="product-count light medium-hide large-up-hide" role="status">
            <h2 className="product-count__text text-body">
              <span id="ProductCount">{countText}</span>
            </h2>
          </div>
        </div>
      </aside>

      <div className="product-grid-container" id="ProductGridContainer">
        {mode === "collection" ? (
          <div className="collection page-width">
            <div className="loading-overlay gradient"></div>
            <ul id="product-grid" className="grid product-grid grid--2-col-tablet-down grid--4-col-desktop">
              {visible.map((product, index) => (
                <li key={product.handle} className="grid__item animate-item animate-item--child" style={{ "--index": index } as React.CSSProperties}>
                  <ProductCard product={product} quickAdd secondaryImage />
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="template-search__results collection page-width" id="product-grid">
            <div className="loading-overlay gradient"></div>
            <ul className="grid product-grid grid--2-col-tablet-down grid--4-col-desktop" role="list">
              {visible.map((product) => (
                <li key={product.handle} className="grid__item">
                  <ProductCard product={product} />
                </li>
              ))}
              {shownPages.map((page) => (
                <li key={page.url} className="grid__item">
                  <div className="article-card-wrapper card-wrapper underline-links-hover">
                    <div className="card card--card card--text ratio color-background-1" style={{ "--ratio-percent": "100%" } as React.CSSProperties}>
                      <div className="card__content">
                        <div className="card__information">
                          <h3 className="card__heading">
                            <a href={withBase(page.url)} className="full-unstyled-link">
                              {page.title.length > 50 ? `${page.title.slice(0, 47)}...` : page.title}
                            </a>
                          </h3>
                        </div>
                        <div className="card__badge bottom left">
                          <span className="badge color-background-1">Page</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}

/** Desktop facet dropdown; closes when clicking elsewhere (like Dawn's facets.js). */
function FacetDisclosure({ label, children }: { label: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const onToggle = () => {
    const el = ref.current;
    if (!el?.open) return;
    const close = (event: MouseEvent) => {
      if (!el.contains(event.target as Node)) {
        el.open = false;
        document.removeEventListener("click", close);
      }
    };
    document.addEventListener("click", close);
  };
  return (
    <div className="js-filter">
      <details ref={ref} className="disclosure-has-popup facets__disclosure" onToggle={onToggle}>
        <summary className="facets__summary caption-large focus-offset">
          <div>
            <span>{label}</span>
            <IconCaret />
          </div>
        </summary>
        <div className="facets__display">{children}</div>
      </details>
    </div>
  );
}

function MobileFacet({ label, index, children }: { label: string; index: number; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mobile-facets__item-wrapper js-filter" data-index={`mobile-${index}`}>
      <details
        className={`mobile-facets__details ${open ? "menu-opening" : ""}`}
        open={open}
        onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
      >
        <summary className="mobile-facets__summary focus-inset">
          <div>
            <span>{label}</span>
            <IconCaret />
          </div>
        </summary>
        <div className="hidden"></div>
      </details>
      <div className="drawer__submenu-content-wrapper">{open ? children : null}</div>
      <div className="mobile-facets__item-divider">&nbsp;</div>
    </div>
  );
}

type ActiveFacetsProps = {
  className: string;
  inStock: boolean;
  outOfStock: boolean;
  gte: number | null;
  lte: number | null;
  max: number;
  setInStock: (v: boolean) => void;
  setOutOfStock: (v: boolean) => void;
  clearPrice: () => void;
  resetAll: () => void;
  resetHref: string;
};

function ActiveFacets(props: ActiveFacetsProps) {
  const pills: { label: string; clear: () => void }[] = [];
  if (props.inStock) pills.push({ label: "In stock", clear: () => props.setInStock(false) });
  if (props.outOfStock) pills.push({ label: "Out of stock", clear: () => props.setOutOfStock(false) });
  if (props.gte != null || props.lte != null)
    pills.push({
      label: `$${(props.gte ?? 0).toFixed(2)}-$${(props.lte ?? props.max).toFixed(2)}`,
      clear: props.clearPrice,
    });
  return (
    <div className={props.className}>
      {pills.map((pill) => (
        <div key={pill.label} className="active-facets__button-wrapper">
          <a
            href={withBase(props.resetHref)}
            className="active-facets__button active-facets__button--light"
            onClick={(e) => {
              e.preventDefault();
              pill.clear();
            }}
          >
            <span className="active-facets__button-inner button button--tertiary">
              {pill.label}
              <IconClose />
              <span className="visually-hidden">Remove filter</span>
            </span>
          </a>
        </div>
      ))}
    </div>
  );
}

type PriceRangeProps = {
  prefix: string;
  max: number;
  gte: number | null;
  lte: number | null;
  setGte: (v: number | null) => void;
  setLte: (v: number | null) => void;
};

function PriceRange({ prefix, max, gte, lte, setGte, setLte }: PriceRangeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const lo = gte ?? 0;
  const hi = lte ?? max;
  const pct = (v: number) => (max ? (v / max) * 100 : 0);

  const startDrag = (event: React.PointerEvent<HTMLButtonElement>, which: "min" | "max") => {
    event.preventDefault();
    const target = event.currentTarget;
    const track = trackRef.current;
    if (!track) return;
    target.setPointerCapture(event.pointerId);
    const move = (e: PointerEvent) => {
      const rect = track.getBoundingClientRect();
      const v = Math.round(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)) * max);
      if (which === "min") setGte(Math.min(v, hi) || null);
      else setLte(Math.max(v, lo) >= max ? null : Math.max(v, lo));
    };
    const up = () => {
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerup", up);
    };
    target.addEventListener("pointermove", move);
    target.addEventListener("pointerup", up);
  };

  const parse = (value: string) => (value === "" ? null : Math.min(max, Math.max(0, Number(value))));

  return (
    <div className="facets__price facets__price--top accent-color-accent-1" style={{ "--handle-border-width": "3px" } as React.CSSProperties}>
      <div className="price-range__fields">
        <span className="field-currency">$</span>
        <div className="field">
          <input
            className="field__input"
            name="filter.v.price.gte"
            id={`${prefix}Filter-Price-GTE`}
            type="number"
            inputMode="decimal"
            placeholder="0"
            min={0}
            max={hi}
            value={gte ?? ""}
            onChange={(e) => setGte(parse(e.target.value))}
          />
          <label className="field__label" htmlFor={`${prefix}Filter-Price-GTE`}>
            From
          </label>
        </div>
        <span className="field-currency">$</span>
        <div className="field">
          <input
            className="field__input"
            name="filter.v.price.lte"
            id={`${prefix}Filter-Price-LTE`}
            type="number"
            inputMode="decimal"
            min={lo}
            placeholder={max.toFixed(2)}
            max={max}
            value={lte ?? ""}
            onChange={(e) => setLte(parse(e.target.value))}
          />
          <label className="field__label" htmlFor={`${prefix}Filter-Price-LTE`}>
            To
          </label>
        </div>
      </div>
      <div className="price-slider no-js-hidden" role="group" aria-label="Price range slider">
        <div className="price-slider__track" aria-hidden="true" ref={trackRef}>
          &nbsp;
        </div>
        <div className="price-slider__range" aria-hidden="true" style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }}>
          &nbsp;
        </div>
        <button type="button" className="price-slider__handle price-slider__handle--min price-slider__handle--outline" aria-label="Minimum price" style={{ left: `${pct(lo)}%` }} onPointerDown={(e) => startDrag(e, "min")}>
          &nbsp;
        </button>
        <button type="button" className="price-slider__handle price-slider__handle--max price-slider__handle--outline" aria-label="Maximum price" style={{ left: `${pct(hi)}%` }} onPointerDown={(e) => startDrag(e, "max")}>
          &nbsp;
        </button>
      </div>
      <div className="price-slider__labels no-js-hidden">
        <span className="price-slider__label price-slider__label--min">
          $<span data-label="min">{lo}</span>
        </span>
        <span className="price-slider__label price-slider__label--max">
          $<span data-label="max">{hi === max ? max.toFixed(2) : hi}</span>
        </span>
      </div>
    </div>
  );
}
