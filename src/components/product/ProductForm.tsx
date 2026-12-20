"use client";

import { Fragment, useState } from "react";
import { formatPrice } from "@/lib/products";
import { IconDiscount } from "@/components/listing/icons";
import type { Props } from "./data";
import { useProduct } from "./ProductContext";
import { withBase } from "@/lib/base";

const VariantSelects = "variant-selects" as unknown as React.ElementType;
const ProductFormEl = "product-form" as unknown as React.ElementType;
const PaymentTerms = "shopify-payment-terms" as unknown as React.ElementType;

/** Theme variant picker (`product-variant-picker.liquid`, pills). */
export function VariantPicker({ sectionId, props, hidden }: { sectionId: string; props: Props; hidden?: boolean }) {
  const { product, options, setOption } = useProduct();
  if (product.options.length === 1 && product.variants.length === 1 && product.options[0].name === "Title") {
    return null;
  }
  const single = product.options.length === 1;
  const { style, ...rest } = props;
  return (
    <VariantSelects
      {...rest}
      style={{ ...(style as React.CSSProperties), ...(hidden ? { display: "none" } : null) }}
      data-section={sectionId}
    >
      {product.options.map((option, i) => (
        <div key={option.name} className="product-form__input product-form__input--pills">
          <div className="visually-hidden product-form__input__type" data-type="pills">
            &nbsp;
          </div>
          <div className="product-form__label-container" id={`SizeChartAppend-${sectionId}-option_${i + 1}_label_container`}>
            <label className="form__label" htmlFor={`Option-${sectionId}-${i}`}>
              {single ? (
                <span id={`custom-label-${sectionId}-${i + 1}`}>
                  {option.name} - {options[i]}
                </span>
              ) : (
                option.name
              )}
            </label>
          </div>
          {option.values.map((value, j) => {
            const id = `${sectionId}-${i + 1}-${j}`;
            return (
              <Fragment key={value}>
                <input
                  type="radio"
                  id={id}
                  name={option.name}
                  value={value}
                  form={`product-form-${sectionId}`}
                  checked={options[i] === value}
                  onChange={() => setOption(i, value)}
                  className=""
                />
                <label className="accent-color-text" htmlFor={id}>
                  {value}
                  <span className="visually-hidden">Variant sold out or unavailable</span>
                </label>
              </Fragment>
            );
          })}
          <div className="product-form__under-container"></div>
        </div>
      ))}
    </VariantSelects>
  );
}

/** Theme price block (`price.liquid`, main product flavour) for the selected variant. */
export function PriceBlock({
  sectionId,
  props,
  priceClass,
  priceId,
  css,
}: {
  sectionId: string;
  props: Props;
  priceClass: string;
  priceId: string;
  css: string;
}) {
  const { variant } = useProduct();
  const compare = variant.compareAtPrice;
  const onSale = compare != null && compare > variant.price;
  const save = onSale ? Math.round((1 - variant.price / compare) * 100) : 0;
  const cls = priceClass.replace(/\s*price--on-sale/, "").replace(/\s*price--show-badge/, "");
  return (
    <div {...(props as object)} id={`price-${sectionId}`}>
      <style dangerouslySetInnerHTML={{ __html: css.replace(/^<style[^>]*>|<\/style>$/g, "") }} />
      <div className={`${cls}${onSale ? "  price--on-sale" : ""}  price--show-badge`} id={priceId}>
        <div className="price__container">
          <div className="price__regular">
            <span className="visually-hidden visually-hidden--inline">Regular price</span>
            <span className="price-item price-item--regular main-price accent-color-accent-1">{formatPrice(variant.price)}</span>
          </div>
          <div className="price__sale ">
            <span className="visually-hidden visually-hidden--inline compare-price-label">Regular price</span>
            <span className="price-item price-item--sale price-item--last main-price accent-color-accent-1">
              {formatPrice(variant.price)}
            </span>
            <span className="visually-hidden visually-hidden--inline regular-price-label">Sale price</span>
            <span className="price__compare-price">
              <s className="price-item price-item--regular main-comapre-price accent-color-text">
                {onSale ? formatPrice(compare) : null}
              </s>
            </span>
          </div>
          <small className="unit-price caption hidden">
            <span className="visually-hidden">Unit price</span>
            <span className="price-item price-item--last">
              <span></span>
              <span aria-hidden="true">/</span>
              <span className="visually-hidden">&nbsp;per&nbsp;</span>
              <span></span>
            </span>
          </small>
        </div>
        {onSale ? (
          <span className="badge price__badge-sale color-accent-2">
            <IconDiscount />
            <span className="nowrap">
              SAVE <span className="badge__percentage-saved">{save}</span>%
            </span>
          </span>
        ) : null}
        <span className="badge price__badge-sold-out color-inverse">Sold out</span>
      </div>
    </div>
  );
}

/** Shop Pay Installments banner (`shopify-payment-terms`, rendered by Shopify's JS in a shadow root). */
export function Installments({ props }: { props: Props }) {
  return (
    <div {...(props as object)}>
      <div className="installment caption-large">
        <PaymentTerms class="pdp-payment-terms">
          Pay over time for orders over <b>35,00 $</b> with{" "}
          <span className="pdp-payment-terms__shop">shop</span>{" "}
          <svg className="pdp-payment-terms__info" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="6.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M6.3 6.2a1.75 1.75 0 1 1 2.4 1.6c-.45.2-.7.55-.7 1v.45M8 11.1v.2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </PaymentTerms>
      </div>
    </div>
  );
}

/** Truemed "HSA/FSA eligible" line (app block, filled in by the Truemed widget script). */
export function Truemed({ props }: { props: Props }) {
  return (
    <div {...(props as object)}>
      <div className="pdp-truemed">
        <span className="pdp-truemed__eligible">HSA/FSA eligible</span>
        <svg className="pdp-truemed__icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="none" stroke="#1aa29a" strokeWidth="2" />
          <path d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3 6.3 17.7" stroke="#1aa29a" strokeWidth="1.6" />
        </svg>
        <span>Save an average of 30%</span>
        <a className="pdp-truemed__link" href="#" onClick={(e) => e.preventDefault()}>
          Learn more
        </a>
      </div>
    </div>
  );
}

const Spinner = () => (
  <svg aria-hidden="true" focusable="false" className="spinner" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg">
    <circle className="path" fill="none" strokeWidth="6" cx="33" cy="33" r="30"></circle>
  </svg>
);

/** `buy_buttons` block: product-form + add to cart (adds the selected Kaching bundle when present). */
export function BuyButtons({ sectionId, props, productId }: { sectionId: string; props: Props; productId: number }) {
  const { variant, addToCart, product } = useProduct();
  const [loading, setLoading] = useState(false);
  const optionNames = product.options.map((o) => o.name).join(",");
  return (
    <div {...(props as object)}>
      <ProductFormEl
        id={`ProductForm-${sectionId}`}
        className="product-form main-product-form"
        data-section={sectionId}
        data-options={optionNames}
        data-main="true"
      >
        <div className="product-form__error-message-wrapper" role="alert" hidden>
          <span className="product-form__error-message"></span>
        </div>
        <form
          method="post"
          action={withBase("/cart/add")}
          id={`product-form-${sectionId}`}
          acceptCharset="UTF-8"
          className="form"
          encType="multipart/form-data"
          noValidate
          data-type="add-to-cart-form"
          onSubmit={(e) => {
            e.preventDefault();
            setLoading(true);
            window.setTimeout(() => {
              addToCart();
              setLoading(false);
            }, 350);
          }}
        >
          <input type="hidden" name="form_type" value="product" />
          <input type="hidden" name="id" value={variant.id} className="product-variant-id" />
          <div className="product-form__buttons product-form__buttons--uppercase">
            <div className="product-form__quantity-and-btn product-form__quantity-and-btn--none product-form__quantity-and-btn--">
              <button
                id={`ProductSubmitButton-${sectionId}`}
                type="submit"
                name="add"
                className={`atc-button product-form__submit button button--full-width button--margin-x main-product-atc${loading ? " loading" : ""}`}
                data-required-fields="0"
                data-valid-fields="0"
                disabled={!variant.available}
                aria-disabled={loading || undefined}
              >
                <span className="main-atc__error" style={{ display: "none" }}></span>
                <span className="main-atc__label button__label">
                  <span className="main-atc__label__text">{variant.available ? "Add to cart" : "Sold out"}</span>
                </span>
                <div className={`loading-overlay__spinner${loading ? "" : " hidden"}`}>
                  <Spinner />
                </div>
              </button>
            </div>
          </div>
          <input type="hidden" name="product-id" value={productId} />
          <input type="hidden" name="section-id" value={sectionId} />
        </form>
      </ProductFormEl>
    </div>
  );
}

/** Judge.me preview badge (stars + "1628 reviews"), scrolls to the review widget. */
export function ReviewBadge({ rating, count, productId }: { rating: number; count: number; productId: number }) {
  const stars = Array.from({ length: 5 }, (_, i) => {
    const v = rating - i;
    return v >= 0.75 ? "jdgm--on" : v >= 0.25 ? "jdgm--half" : "jdgm--off";
  });
  return (
    <div className="shopify-block shopify-app-block">
      <div className="jdgm-widget jdgm-preview-badge jdgm--done-setup" data-id={productId} data-template="manual-installation">
        <div className="jdgm-prev-badge" data-average-rating={rating} data-number-of-reviews={count} data-number-of-questions="0">
          <span
            className="jdgm-prev-badge__stars"
            data-score={rating}
            tabIndex={0}
            aria-label={`${rating} stars`}
            role="button"
            onClick={() => document.getElementById("judgeme_product_reviews")?.scrollIntoView({ behavior: "smooth" })}
          >
            {stars.map((cls, i) => (
              <span key={i} className={`jdgm-star ${cls}`}></span>
            ))}
          </span>{" "}
          <span className="jdgm-prev-badge__text"> {count} reviews </span>
        </div>
      </div>
    </div>
  );
}
