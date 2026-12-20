"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { GallerySlide } from "./data";
import { useProduct } from "./ProductContext";

// theme custom elements (inert here: behaviour is implemented in React)
const MediaGalleryEl = "media-gallery" as unknown as React.ElementType;
const SliderComponent = "slider-component" as unknown as React.ElementType;
const ModalOpener = "modal-opener" as unknown as React.ElementType;

const Caret = () => (
  <svg aria-hidden="true" focusable="false" className="icon icon-caret" viewBox="0 0 10 6">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9.354.646a.5.5 0 00-.708 0L5 4.293 1.354.646a.5.5 0 00-.708.708l4 4a.5.5 0 00.708 0l4-4a.5.5 0 000-.708z"
      fill="currentColor"
    />
  </svg>
);

const Arrow = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40" focusable="false">
    <path d="m15.5 0.932-4.3 4.38 14.5 14.6-14.5 14.5 4.3 4.4 14.6-14.6 4.4-4.3-4.4-4.4-14.6-14.6z" />
  </svg>
);

/** Shrine `media-gallery` (thumbnail_slider layout): scroll-snap slider + thumbnail strip, swipe on mobile. */
export function MediaGallery({
  sectionId,
  className,
  slides,
  title,
}: {
  sectionId: string;
  className: string;
  slides: GallerySlide[];
  title: string;
}) {
  const { variant } = useProduct();
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const thumbsRef = useRef<HTMLUListElement>(null);
  const single = slides.length < 2;

  const goTo = useCallback((index: number, smooth = true) => {
    const list = listRef.current;
    const slide = list?.children[index] as HTMLElement | undefined;
    if (!list || !slide) return;
    setActive(index);
    list.scrollTo({ left: slide.offsetLeft - (list.children[0] as HTMLElement).offsetLeft, behavior: smooth ? "smooth" : "auto" });
    const thumbs = thumbsRef.current;
    const thumb = thumbs?.children[index] as HTMLElement | undefined;
    if (thumbs && thumb) {
      const left = thumb.offsetLeft - thumbs.offsetLeft;
      if (left < thumbs.scrollLeft || left + thumb.offsetWidth > thumbs.scrollLeft + thumbs.clientWidth) {
        thumbs.scrollTo({ left, behavior: "smooth" });
      }
    }
  }, []);

  // swipe / scroll -> active slide
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const width = list.clientWidth || 1;
        const index = Math.round(list.scrollLeft / width);
        setActive((cur) => (cur === index ? cur : Math.min(index, slides.length - 1)));
      });
    };
    list.addEventListener("scroll", onScroll, { passive: true });
    return () => list.removeEventListener("scroll", onScroll);
  }, [slides.length]);

  // variant with its own image -> show it (bracelet colours)
  useEffect(() => {
    if (!variant.image) return;
    const index = slides.findIndex((s) => s.src === variant.image);
    if (index >= 0) goTo(index);
  }, [variant, slides, goTo]);

  const stepThumbs = (dir: 1 | -1) => {
    const thumbs = thumbsRef.current;
    const first = thumbs?.children[0] as HTMLElement | undefined;
    if (!thumbs || !first) return;
    thumbs.scrollBy({ left: dir * 3 * (first.offsetWidth + 8), behavior: "smooth" });
  };

  return (
    <MediaGalleryEl
      id={`MediaGallery-${sectionId}`}
      className={className}
      data-section={sectionId}
      role="region"
      aria-label="Gallery Viewer"
      data-desktop-layout="thumbnail_slider"
      data-disable-prepend="true"
    >
      <div id={`GalleryStatus-${sectionId}`} className="visually-hidden" role="status"></div>
      <SliderComponent
        id={`GalleryViewer-${sectionId}`}
        className="product-media-slider slider-mobile-gutter"
        data-pause-videos="true"
        data-update-active="true"
      >
        <a className="skip-to-content-link button visually-hidden quick-add-hidden" href={`#ProductInfo-${sectionId}`}>
          Skip to product information
        </a>
        <ul
          id={`Slider-Gallery-${sectionId}`}
          className="product__media-list contains-media grid grid--peek list-unstyled slider slider--mobile gallery-slider--desktop product__media-list--no-outer-spacing"
          role="list"
          ref={listRef}
        >
          {slides.map((slide, i) => (
            <li
              key={slide.id}
              id={`Slide-${sectionId}-${slide.id}`}
              className={`product__media-item grid__item slider__slide${i === active ? " is-active" : ""}`}
              data-media-id={`${sectionId}-${slide.id}`}
              data-alt={slide.alt}
            >
              <div
                className="product-media-container media-type-image media-fit-contain global-media-settings gradient constrain-height"
                style={{ "--ratio": slide.ratio, "--preview-ratio": slide.ratio } as React.CSSProperties}
              >
                <ModalOpener
                  className="product__modal-opener product__modal-opener--image no-js-hidden"
                  data-modal={`#ProductModal-${sectionId}`}
                >
                  <div className="product__media media media--transparent">
                    <img
                      src={slide.src}
                      alt=""
                      width={slide.width}
                      height={slide.height}
                      loading={i === 0 ? "eager" : "lazy"}
                      className="image-magnify-none"
                      fetchPriority={i === 0 ? "high" : "auto"}
                    />
                  </div>
                  <button
                    className="product__media-toggle quick-add-hidden product__media-zoom-none"
                    type="button"
                    aria-haspopup="dialog"
                    data-media-id={slide.id}
                  >
                    <span className="visually-hidden">Open media {i + 1} in modal</span>
                  </button>
                </ModalOpener>
              </div>
            </li>
          ))}
        </ul>
        <div
          className={`slider-buttons slider-buttons--dots slider--mobile-arrows-hidden slider-buttons--no-pagination no-js-hidden${single ? " small-hide" : ""}`}
        >
          <button
            type="button"
            className="slider-button--prev splide__arrow splide__arrow--prev color-inverse desktop-hidden mobile-hidden"
            name="previous"
            aria-label="Slide left"
            onClick={() => goTo(Math.max(0, active - 1))}
          >
            <Arrow />
          </button>
          <button
            type="button"
            className="slider-button--next splide__arrow splide__arrow--next color-inverse desktop-hidden mobile-hidden"
            name="next"
            aria-label="Slide right"
            onClick={() => goTo(Math.min(slides.length - 1, active + 1))}
          >
            <Arrow />
          </button>
        </div>
      </SliderComponent>
      {single ? null : (
        <SliderComponent
          id={`GalleryThumbnails-${sectionId}`}
          className="thumbnail-slider slider-mobile-gutter"
          data-desktop-vertical="false"
          data-mobile-vertical="false"
        >
          <button
            type="button"
            className="slider-button slider-button--prev"
            name="previous"
            aria-label="Slide left"
            aria-controls={`GalleryThumbnails-${sectionId}`}
            data-step="3"
            onClick={() => stepThumbs(-1)}
          >
            <Caret />
          </button>
          <ul
            id={`Slider-Thumbnails-${sectionId}`}
            className="thumbnail-list thumbnail-list--ratio-square list-unstyled slider slider--mobile slider--tablet-up"
            ref={thumbsRef}
          >
            {slides.map((slide, i) => (
              <li
                key={slide.id}
                id={`Slide-Thumbnails-${sectionId}-${i + 1}`}
                className="thumbnail-list__item slider__slide"
                data-target={`${sectionId}-${slide.id}`}
                data-media-position={i + 1}
                data-alt={slide.alt}
                style={{ "--ratio": `${100 / slide.ratio}%` } as React.CSSProperties}
              >
                <button
                  className="thumbnail global-media-settings global-media-settings--no-shadow"
                  aria-label={`Load image ${i + 1} in gallery view`}
                  aria-current={i === active ? "true" : undefined}
                  aria-controls={`GalleryViewer-${sectionId}`}
                  type="button"
                  onClick={() => goTo(i)}
                >
                  <img
                    src={slide.thumb ?? slide.src}
                    alt={slide.alt || title}
                    width={416}
                    height={Math.round(416 / slide.ratio)}
                    loading="lazy"
                  />
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="slider-button slider-button--next"
            name="next"
            aria-label="Slide right"
            aria-controls={`GalleryThumbnails-${sectionId}`}
            data-step="3"
            onClick={() => stepThumbs(1)}
          >
            <Caret />
          </button>
        </SliderComponent>
      )}
    </MediaGalleryEl>
  );
}
