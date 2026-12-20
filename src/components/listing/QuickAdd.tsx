"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useCart } from "@/components/CartProvider";
import { formatPrice, productUrl, type Product, type Variant } from "@/lib/products";
import { IconArrow, IconClose, Spinner } from "./icons";
import { withBase } from "@/lib/base";

/** Card "Choose options" (multi-variant → quick-add modal) or "Add to cart" (single variant). */
export function QuickAdd({ product }: { product: Product }) {
  const { add } = useCart();
  const [open, setOpen] = useState(false);
  const single = product.variants.length === 1;

  if (single) {
    const variant = product.variants[0];
    return (
      <div className="quick-add no-js-hidden">
        <button
          type="button"
          name="add"
          className="quick-add__submit button button--full-width button--primary"
          disabled={!variant.available}
          onClick={() => add({ product, variant })}
        >
          <span>{variant.available ? "Add to cart" : "Sold out"}</span>
          <div className="loading-overlay__spinner hidden">
            <Spinner />
          </div>
        </button>
      </div>
    );
  }

  return (
    <div className="quick-add no-js-hidden">
      <button
        type="button"
        name="add"
        className="quick-add__submit button button--full-width button--primary"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        Choose options
        <div className="loading-overlay__spinner hidden">
          <Spinner />
        </div>
      </button>
      {open ? <QuickAddModal product={product} onClose={() => setOpen(false)} /> : null}
    </div>
  );
}

function QuickAddModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const { add } = useCart();
  const [variant, setVariant] = useState<Variant>(product.variants.find((v) => v.available) ?? product.variants[0]);
  const image = product.images.find((img) => img.src === variant.image) ?? product.images[0];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.classList.add("overflow-hidden");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("overflow-hidden");
    };
  }, [onClose]);

  const choose = (optionIndex: number, value: string) => {
    const wanted = variant.options.map((v, i) => (i === optionIndex ? value : v));
    const next =
      product.variants.find((v) => v.options.every((o, i) => o === wanted[i])) ??
      product.variants.find((v) => v.options[optionIndex] === value);
    if (next) setVariant(next);
  };

  const onSale = variant.compareAtPrice != null && variant.compareAtPrice > variant.price;

  return createPortal(
    <div className="quick-add-modal listing-quick-add-modal" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-label={`Choose options for ${product.title}`} aria-modal="true" className="quick-add-modal__content global-settings-popup" tabIndex={-1}>
        <button type="button" className="quick-add-modal__toggle" aria-label="Close" onClick={onClose}>
          <IconClose />
        </button>
        <div className="quick-add-modal__content-info">
          <section className="page-width">
            <div className="product product--medium grid grid--1-col grid--2-col-tablet product--left">
              <div className="grid__item product__media-wrapper">
                <div className="product-media-container media-type-image media-fit-contain global-media-settings gradient" style={{ "--ratio": 1, "--preview-ratio": 1 } as React.CSSProperties}>
                  <div className="product__media media media--transparent">
                    <img src={image.src} alt={image.alt} width={image.width} height={image.height} />
                  </div>
                </div>
              </div>
              <div className="product__info-wrapper grid__item">
                <div className="product__info-container block-margins">
                  <div className="product__title">
                    <a href={withBase(productUrl(product.handle))} className="product__title">
                      <h2 className="h1">{product.title}</h2>
                    </a>
                  </div>
                  <div className="no-js-hidden" role="status">
                    <div className={`price price--large ${onSale ? "price--on-sale" : ""} price--show-badge`}>
                      <div className="price__container">
                        <div className="price__regular">
                          <span className="price-item price-item--regular">{formatPrice(variant.price)}</span>
                        </div>
                        <div className="price__sale">
                          <span className="price-item price-item--sale price-item--last">{formatPrice(variant.price)}</span>
                          <span className="price__compare-price">
                            <s className="price-item price-item--regular">{onSale ? formatPrice(variant.compareAtPrice!) : null}</s>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {product.options.map((option, optionIndex) =>
                    option.name === "Title" ? null : (
                      <fieldset key={option.name} className="js product-form__input product-form__input--pill">
                        <legend className="form__label">{option.name}</legend>
                        {option.values.map((value) => {
                          const id = `QuickAdd-${product.id}-${optionIndex}-${value}`;
                          return (
                            <span key={value}>
                              <input
                                type="radio"
                                id={id}
                                name={`${product.id}-${option.name}`}
                                value={value}
                                checked={variant.options[optionIndex] === value}
                                onChange={() => choose(optionIndex, value)}
                              />
                              <label htmlFor={id}>{value}</label>
                            </span>
                          );
                        })}
                      </fieldset>
                    ),
                  )}
                  <div className="product-form__buttons" style={{ marginTop: "1.5rem" }}>
                    <button
                      type="button"
                      className="product-form__submit button button--full-width button--primary"
                      disabled={!variant.available}
                      onClick={() => {
                        add({ product, variant });
                        onClose();
                      }}
                    >
                      <span>{variant.available ? "Add to cart" : "Sold out"}</span>
                    </button>
                  </div>
                  <a href={withBase(productUrl(product.handle))} className="link product__view-details animate-arrow">
                    View full details
                    <IconArrow />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>,
    document.body,
  );
}
