"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { CustomElement } from "@/components/listing/CustomElement";
import { IconArrow, IconCaret, IconClose, Spinner } from "@/components/listing/icons";
import { productUrl, type Product } from "@/lib/products";
import { withBase } from "@/lib/base";

const SECTION = "home-featured-product";

const IconZoom = () => (
  <svg aria-hidden="true" focusable="false" className="icon icon-plus" width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M4.66724 7.93978C4.66655 7.66364 4.88984 7.43922 5.16598 7.43853L10.6996 7.42464C10.9758 7.42395 11.2002 7.64724 11.2009 7.92339C11.2016 8.19953 10.9783 8.42395 10.7021 8.42464L5.16849 8.43852C4.89235 8.43922 4.66793 8.21592 4.66724 7.93978Z" fill="currentColor" />
    <path fillRule="evenodd" clipRule="evenodd" d="M7.92576 4.66463C8.2019 4.66394 8.42632 4.88723 8.42702 5.16337L8.4409 10.697C8.44159 10.9732 8.2183 11.1976 7.94215 11.1983C7.66601 11.199 7.44159 10.9757 7.4409 10.6995L7.42702 5.16588C7.42633 4.88974 7.64962 4.66532 7.92576 4.66463Z" fill="currentColor" />
    <path fillRule="evenodd" clipRule="evenodd" d="M12.8324 3.03011C10.1255 0.323296 5.73693 0.323296 3.03011 3.03011C0.323296 5.73693 0.323296 10.1256 3.03011 12.8324C5.73693 15.5392 10.1255 15.5392 12.8324 12.8324C15.5392 10.1256 15.5392 5.73693 12.8324 3.03011ZM2.32301 2.32301C5.42035 -0.774336 10.4421 -0.774336 13.5395 2.32301C16.6101 5.39361 16.6366 10.3556 13.619 13.4588L18.2473 18.0871C18.4426 18.2824 18.4426 18.599 18.2473 18.7943C18.0521 18.9895 17.7355 18.9895 17.5402 18.7943L12.8778 14.1318C9.76383 16.6223 5.20839 16.4249 2.32301 13.5395C-0.774335 10.4421 -0.774335 5.42035 2.32301 2.32301Z" fill="currentColor" />
  </svg>
);

const IconChevron = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40" focusable="false">
    <path d="m15.5 0.932-4.3 4.38 14.5 14.6-14.5 14.5 4.3 4.4 14.6-14.6 4.4-4.3-4.4-4.4-14.6-14.6z" />
  </svg>
);

type Feature = { icon: string; text: string };

const FEATURES: Feature[] = [
  { icon: "alarm", text: "Wakes up every deaf sleeper" },
  { icon: "favorite", text: "Only you feel it" },
  { icon: "light_mode", text: "100% Guaranteed Reliabe Mornings" },
];

const textContainerStyle = (count: number) =>
  ({
    "--item-count": count,
    "--mobile-text-size": "1.4rem",
    "--desktop-text-size": "1.6rem",
    "--icon-scale": 1.2,
    "--column-gap": "1.5em",
    "--row-gap": "0.6em",
    background: "none",
    "--shadow-color": "transparent",
    "--shadow-offset-x": "0px",
    "--shadow-offset-y": "0px",
    "--shadow-blur": "0px",
    "--shadow-spread": "0px",
    boxShadow: "none",
    "--border-radius": 0,
    "--border-width": "0px",
    "--border-style": "solid",
    "--border-color": "rgba(183, 183, 183, 1.0)",
    border: "var(--border-width) var(--border-style) var(--border-color)",
    "--padding-y--mobile": 0,
    "--padding-x--mobile": 0,
    "--padding-y--desktop": 0,
    "--padding-x--desktop": 0,
  }) as React.CSSProperties;

const textStyle = { "--text-color": "#121212", "--icon-color": "#121212" } as React.CSSProperties;

/** Shrine PRO `sections/featured-product.liquid` — "thumbnail_slider" gallery, Judge.me badge, icon texts, ATC. */
export function FeaturedProduct({ product, rating }: { product: Product; rating: { score: number; count: number } }) {
  const { add } = useCart();
  const [active, setActive] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [adding, setAdding] = useState(false);
  const [thumbEdges, setThumbEdges] = useState({ atStart: true, atEnd: false });
  const viewerRef = useRef<HTMLUListElement>(null);
  const thumbsRef = useRef<HTMLUListElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const variant = product.variants[0];
  const images = product.images;

  const updateThumbEdges = useCallback(() => {
    const list = thumbsRef.current;
    if (!list) return;
    setThumbEdges({ atStart: list.scrollLeft <= 1, atEnd: list.scrollLeft + list.clientWidth >= list.scrollWidth - 1 });
  }, []);

  useEffect(() => {
    updateThumbEdges();
    window.addEventListener("resize", updateThumbEdges);
    return () => window.removeEventListener("resize", updateThumbEdges);
  }, [updateThumbEdges]);

  const showMedia = (index: number) => {
    setActive(index);
    const viewer = viewerRef.current;
    const slide = viewer?.children[index] as HTMLElement | undefined;
    if (viewer && slide) viewer.scrollTo({ left: slide.offsetLeft - (viewer.firstElementChild as HTMLElement).offsetLeft });
    const thumbs = thumbsRef.current;
    const thumb = thumbs?.children[index] as HTMLElement | undefined;
    if (thumbs && thumb) {
      const visible = thumb.offsetLeft >= thumbs.scrollLeft && thumb.offsetLeft + thumb.offsetWidth <= thumbs.scrollLeft + thumbs.clientWidth + 10;
      if (!visible) thumbs.scrollTo({ left: thumb.offsetLeft });
    }
  };

  // Swiping the main slider (mobile) updates the active thumbnail, like the theme's slideChanged event.
  const onViewerScroll = () => {
    const viewer = viewerRef.current;
    if (!viewer || !viewer.clientWidth) return;
    const index = Math.round(viewer.scrollLeft / viewer.clientWidth);
    if (index !== active && index >= 0 && index < images.length) setActive(index);
  };

  const stepThumbs = (direction: 1 | -1) => {
    const thumbs = thumbsRef.current;
    const first = thumbs?.firstElementChild as HTMLElement | null;
    if (!thumbs || !first) return;
    const gap = parseFloat(getComputedStyle(thumbs).columnGap) || 0;
    thumbs.scrollBy({ left: direction * 3 * (first.offsetWidth + gap) });
  };

  useEffect(() => {
    if (!modalOpen) return;
    document.body.classList.add("overflow-hidden");
    const modal = modalRef.current;
    const target = modal?.querySelector(`[data-media-index="${active}"]`) as HTMLElement | null;
    target?.scrollIntoView();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setModalOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("overflow-hidden");
      document.removeEventListener("keydown", onKey);
    };
  }, [modalOpen, active]);

  const addToCart = () => {
    setAdding(true);
    window.setTimeout(() => {
      add({ product, variant });
      setAdding(false);
    }, 350);
  };

  const fullStars = Math.floor(rating.score);
  const half = rating.score - fullStars >= 0.25 && rating.score - fullStars < 0.75;

  return (
    <section className="shopify-section section section-featured-product">
      <section className="color-background-1 gradient content-for-grouping always-display home-featured-product">
        <div className="page-width home-featured-product-padding">
          <div className="featured-product product--product-images-all product product--medium grid grid--1-col gradient color-background-1 product--left product--thumbnail_slider isolate grid--2-col-tablet isolate">
            <div className="grid__item product__media-wrapper product__column-sticky">
              <CustomElement
                tag="media-gallery"
                id={`MediaGallery-${SECTION}`}
                className="media-gallery--desktop-thumbnails-bottom media-gallery--mobile-thumbnails-bottom"
                role="region"
                aria-label="Gallery Viewer"
                data-desktop-layout="thumbnail_slider"
              >
                <div className="visually-hidden" role="status"></div>
                <CustomElement tag="slider-component" id={`GalleryViewer-${SECTION}`} className="product-media-slider slider-mobile-gutter">
                  <a className="skip-to-content-link button visually-hidden quick-add-hidden" href={`#ProductInfo-${SECTION}`}>
                    Skip to product information
                  </a>
                  <ul
                    ref={viewerRef}
                    className="product__media-list contains-media grid grid--peek list-unstyled slider slider--mobile gallery-slider--desktop product__media-list--no-outer-spacing"
                    role="list"
                    onScroll={onViewerScroll}
                  >
                    {images.map((image, index) => (
                      <li key={image.src} className={`product__media-item grid__item slider__slide ${index === active ? "is-active" : ""}`} data-alt={product.title}>
                        <div
                          className="product-media-container media-type-image media-fit-contain global-media-settings gradient constrain-height"
                          style={{ "--ratio": image.width / image.height, "--preview-ratio": image.width / image.height } as React.CSSProperties}
                        >
                          <CustomElement tag="modal-opener" className="product__modal-opener product__modal-opener--image no-js-hidden">
                            <span className="product__media-icon motion-reduce quick-add-hidden product__media-icon--none" aria-hidden="true">
                              <IconZoom />
                            </span>
                            <div className="product__media media media--transparent">
                              <img
                                src={image.src}
                                alt=""
                                width={image.width}
                                height={image.height}
                                loading={index === 0 ? "eager" : "lazy"}
                                className="image-magnify-none"
                                fetchPriority={index === 0 ? "high" : "auto"}
                                sizes="(min-width: 1400px) 715px, (min-width: 990px) calc(55.0vw - 10rem), (min-width: 750px) calc((100vw - 11.5rem) / 2), calc(100vw / 1 - 4rem)"
                              />
                            </div>
                            <button
                              className="product__media-toggle quick-add-hidden product__media-zoom-none"
                              type="button"
                              aria-haspopup="dialog"
                              onClick={() => {
                                setActive(index);
                                setModalOpen(true);
                              }}
                            >
                              <span className="visually-hidden">Open media {index + 1} in modal</span>
                            </button>
                          </CustomElement>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="slider-buttons slider-buttons--dots slider--mobile-arrows-hidden slider-buttons--no-pagination no-js-hidden">
                    <button type="button" className="slider-button--prev splide__arrow splide__arrow--prev color-inverse desktop-hidden mobile-hidden" name="previous" aria-label="Slide left">
                      <IconChevron />
                    </button>
                    <button type="button" className="slider-button--next splide__arrow splide__arrow--next color-inverse desktop-hidden mobile-hidden" name="next" aria-label="Slide right">
                      <IconChevron />
                    </button>
                  </div>
                </CustomElement>
                <CustomElement tag="slider-component" id={`GalleryThumbnails-${SECTION}`} className="thumbnail-slider slider-mobile-gutter" data-desktop-vertical="false" data-mobile-vertical="false">
                  <button type="button" className="slider-button slider-button--prev" name="previous" aria-label="Slide left" disabled={thumbEdges.atStart} onClick={() => stepThumbs(-1)}>
                    <IconCaret />
                  </button>
                  <ul ref={thumbsRef} className="thumbnail-list thumbnail-list--ratio- list-unstyled slider slider--mobile slider--tablet-up" onScroll={updateThumbEdges}>
                    {images.map((image, index) => (
                      <li key={image.src} className="thumbnail-list__item slider__slide" data-media-position={index + 1} style={{ "--ratio": "100.0%" } as React.CSSProperties}>
                        <button
                          type="button"
                          className="thumbnail global-media-settings global-media-settings--no-shadow"
                          aria-label={`Load image ${index + 1} in gallery view`}
                          aria-current={index === active ? true : undefined}
                          onClick={() => showMedia(index)}
                        >
                          <img src={image.src} alt={image.alt} width={416} height={416} loading="lazy" />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <button type="button" className="slider-button slider-button--next" name="next" aria-label="Slide right" disabled={thumbEdges.atEnd} onClick={() => stepThumbs(1)}>
                    <IconCaret />
                  </button>
                </CustomElement>
              </CustomElement>
            </div>
            <div className="product__info-wrapper grid__item product__column-sticky">
              <CustomElement tag="product-info" id={`ProductInfo-${SECTION}`} className="product__info-container block-margins">
                <div className="shopify-block shopify-app-block">
                  <div className="jdgm-widget jdgm-preview-badge" data-template="manual-installation">
                    <div className="jdgm-prev-badge" data-average-rating={rating.score.toFixed(2)} data-number-of-reviews={rating.count}>
                      <span className="jdgm-prev-badge__stars" data-score={rating.score.toFixed(2)} tabIndex={0} aria-label={`${rating.score.toFixed(2)} stars`} role="button">
                        {Array.from({ length: 5 }, (_, i) => (
                          <span key={i} className={`jdgm-star ${i < fullStars ? "jdgm--on" : i === fullStars && half ? "jdgm--half" : "jdgm--off"}`}></span>
                        ))}
                      </span>{" "}
                      <span className="jdgm-prev-badge__text"> {rating.count} reviews </span>
                    </div>
                  </div>
                </div>
                <div className="product__title product__title-home" style={{ marginTop: "0.9rem", marginBottom: "0.6rem" }}>
                  <h1 className=" left mobile-left">{product.title}</h1>
                  <a href={withBase(productUrl(product.handle))} className="product__title">
                    <h2 className="h1">{product.title}</h2>
                  </a>
                </div>
                <div
                  className="product__text-container always-display product__text-container--left product__text-container--vertical product__text-container--100% product__text-container--styling-container product__text-container--mobile-left text-with-icon-block product__text-container--multiple"
                  style={{ marginTop: "1.5rem", marginBottom: "1.5rem", ...textContainerStyle(FEATURES.length) }}
                >
                  {FEATURES.map((feature) => (
                    <p key={feature.icon} className="product__text product__text-left product__text-mobile-left product__text--solid product__text-icon--solid" style={textStyle}>
                      <span className="material-icon material-symbols-outlined">{feature.icon}</span>
                      <span className="text">{feature.text}</span>
                    </p>
                  ))}
                </div>
                <div style={{ marginTop: "1.2rem", marginBottom: "0.9rem" }}>
                  <CustomElement tag="product-form" className="product-form main-product-form">
                    <form
                      method="post"
                      action={withBase("/cart/add")}
                      className="form"
                      noValidate
                      data-type="add-to-cart-form"
                      onSubmit={(e) => {
                        e.preventDefault();
                        addToCart();
                      }}
                    >
                      <input type="hidden" name="id" value={variant.id} className="product-variant-id" />
                      <div className="product-form__buttons product-form__buttons--uppercase">
                        <div className="product-form__quantity-and-btn product-form__quantity-and-btn--none product-form__quantity-and-btn--">
                          <button
                            id={`ProductSubmitButton-${SECTION}`}
                            type="submit"
                            name="add"
                            className={`atc-button product-form__submit button button--full-width button--margin-x ${adding ? "loading" : ""}`}
                            aria-disabled={adding}
                          >
                            <span className="main-atc__label button__label">
                              <span className="main-atc__label__text">Add to cart</span>
                            </span>
                            <div className={`loading-overlay__spinner ${adding ? "" : "hidden"}`}>
                              <Spinner />
                            </div>
                          </button>
                        </div>
                      </div>
                    </form>
                  </CustomElement>
                </div>
                <div
                  className="product__text-container always-display product__text-container--center product__text-container--horizontal product__text-container--100% product__text-container--styling-container product__text-container--mobile-left text-with-icon-block"
                  style={{ marginTop: "0.6rem", marginBottom: "1.5rem", ...textContainerStyle(1) }}
                >
                  <p className="product__text product__text-center product__text-mobile-left product__text--solid product__text-icon--solid" style={textStyle}>
                    <span className="material-icon material-symbols-outlined">verified_user</span>
                    <span className="text">100 Nights Risk-Free Trial</span>
                  </p>
                </div>
                <a href={withBase(productUrl(product.handle))} className=" link product__view-details animate-arrow">
                  View full details
                  <IconArrow />
                </a>
              </CustomElement>
            </div>
          </div>

          <CustomElement tag="product-modal" className="product-media-modal media-modal" {...(modalOpen ? { open: "" } : {})}>
            <div
              className="product-media-modal__dialog"
              role="dialog"
              aria-label="Media gallery"
              aria-modal="true"
              tabIndex={-1}
              ref={modalRef}
            >
              <button type="button" className="product-media-modal__toggle" aria-label="Close" onClick={() => setModalOpen(false)}>
                <IconClose />
              </button>
              <div className="product-media-modal__content color-background-1 gradient" role="document" aria-label="Media gallery" tabIndex={0} onClick={() => setModalOpen(false)}>
                {images.map((image, index) => (
                  <img
                    key={image.src}
                    className={`global-media-settings global-media-settings--no-shadow ${index === active ? "active" : ""}`}
                    sizes="(min-width: 750px) calc(100vw - 22rem), 1100px"
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    width={1100}
                    height={1100}
                    data-media-index={index}
                  />
                ))}
              </div>
            </div>
          </CustomElement>
        </div>
      </section>
    </section>
  );
}
