"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "@/lib/BaseLink";
import { useRouter } from "next/navigation";
import { useCart, type CartLine } from "@/components/CartProvider";
import { formatPrice, getProduct, productUrl, type Product } from "@/lib/products";
import { PaymentIconItems } from "./PaymentIcons";
import { useShell } from "./ShellProvider";
import { withBase } from "@/lib/base";

type TagProps = { className?: string; children?: ReactNode; [key: string]: unknown };
const CartDrawerTag = "cart-drawer" as unknown as (props: TagProps) => ReactNode;
const CartDrawerItems = "cart-drawer-items" as unknown as (props: TagProps) => ReactNode;
const CartDrawerUpsell = "cart-drawer-upsell" as unknown as (props: TagProps) => ReactNode;
const CartRemoveButton = "cart-remove-button" as unknown as (props: TagProps) => ReactNode;
const QuantityInput = "quantity-input" as unknown as (props: TagProps) => ReactNode;
const CountdownTimer = "countdown-timer" as unknown as (props: TagProps) => ReactNode;

const TIMER_SECONDS = 300; // countdown-timer data-duration="300"

function CloseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" className="icon icon-close" fill="none" viewBox="0 0 18 17">
      <path
        d="M.865 15.978a.5.5 0 00.707.707l7.433-7.431 7.579 7.282a.501.501 0 00.846-.37.5.5 0 00-.153-.351L9.712 8.546l7.417-7.416a.5.5 0 10-.707-.708L8.991 7.853 1.413.573a.5.5 0 10-.693.72l7.563 7.268-7.418 7.417z"
        fill="currentColor"
      />
    </svg>
  );
}

function CaretIcon() {
  return (
    <svg aria-hidden="true" focusable="false" className="icon icon-caret" viewBox="0 0 10 6">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M9.354.646a.5.5 0 00-.708 0L5 4.293 1.354.646a.5.5 0 00-.708.708l4 4a.5.5 0 00.708 0l4-4a.5.5 0 000-.708z"
        fill="currentColor"
      />
    </svg>
  );
}

function Countdown({ running }: { running: boolean }) {
  const [left, setLeft] = useState(TIMER_SECONDS);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setLeft((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(id);
  }, [running]);
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  return (
    <CountdownTimer data-duration="300">
      {mm}:{ss}
    </CountdownTimer>
  );
}

function LineItem({ line }: { line: CartLine }) {
  const { setQuantity } = useCart();
  const { product, variant, quantity, unitPrice, bundleLabel } = line;
  const image = variant.image ?? product.images[0]?.src;
  const compare = variant.compareAtPrice && variant.compareAtPrice > unitPrice ? variant.compareAtPrice : null;
  const showOption = variant.title !== "Default Title";

  return (
    <div className="cart-item cart-drawer-item" role="listitem">
      <div className="cart-item__media">
        {image && (
          <Link href={withBase(productUrl(product.handle))} tabIndex={-1} aria-hidden="true">
            <img className="cart-item__image" src={image} alt={product.title} loading="lazy" width={150} height={150} />
          </Link>
        )}
      </div>
      <div className="cart-drawer-item__right">
        <div className="cart-drawer-item__details-and-delete-btn">
          <div className="cart-item__details">
            <Link href={withBase(productUrl(product.handle))} className="cart-item__name h4 break">
              {product.title}
            </Link>
            <div className="cart-drawer-item__single-item-prices">
              {compare !== null && <s className="cart-item__old-price product-option">{formatPrice(compare)}</s>}
              <strong className="cart-item__final-price product-option">{formatPrice(unitPrice)}</strong>
              {bundleLabel && (
                <ul className="cart-drawer__discounts list-unstyled" role="list" aria-label="Discount">
                  <li className="badge">
                    <svg aria-hidden="true" focusable="false" viewBox="0 0 12 12" fill="currentColor">
                      <path d="M7 0h3.5A1.5 1.5 0 0112 1.5V5a1 1 0 01-.3.7l-6 6a1 1 0 01-1.4 0L.3 7.7a1 1 0 010-1.4l6-6A1 1 0 017 0zm2 4a1 1 0 100-2 1 1 0 000 2z" />
                    </svg>
                    {bundleLabel}
                  </li>
                </ul>
              )}
            </div>
            {showOption && (
              <dl>
                <div className="product-option">
                  <dd>{variant.title}</dd>
                </div>
              </dl>
            )}
          </div>
          <CartRemoveButton>
            <button
              type="button"
              className="button button--tertiary"
              aria-label={`Remove ${product.title}`}
              onClick={() => setQuantity(line.key, 0)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" aria-hidden="true" focusable="false" className="icon icon-remove">
                <path d="M14 3h-3.53a3.07 3.07 0 00-.6-1.65C9.44.82 8.8.5 8 .5s-1.44.32-1.87.85A3.06 3.06 0 005.53 3H2a.5.5 0 000 1h1.25v10c0 .28.22.5.5.5h8.5a.5.5 0 00.5-.5V4H14a.5.5 0 000-1zM6.91 1.98c.23-.29.58-.48 1.09-.48s.85.19 1.09.48c.2.24.3.6.36 1.02h-2.9c.05-.42.17-.78.36-1.02zm4.84 11.52h-7.5V4h7.5v9.5z" fill="currentColor" />
                <path d="M6.55 5.25a.5.5 0 00-.5.5v6a.5.5 0 001 0v-6a.5.5 0 00-.5-.5zM9.45 5.25a.5.5 0 00-.5.5v6a.5.5 0 001 0v-6a.5.5 0 00-.5-.5z" fill="currentColor" />
              </svg>
            </button>
          </CartRemoveButton>
        </div>
        <div className="cart-drawer-item__quantity-and-prices">
          <div className="cart-item__quantity">
            <div className="cart-item__quantity-wrapper">
              <QuantityInput className="quantity cart-quantity">
                <button
                  className="quantity__button quantity__button--minus no-js-hidden"
                  name="minus"
                  type="button"
                  aria-label={`Decrease quantity for ${product.title}`}
                  onClick={() => setQuantity(line.key, quantity - 1)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" className="icon icon-minus" fill="none" viewBox="0 0 10 2">
                    <path fillRule="evenodd" clipRule="evenodd" d="M.5 1C.5.7.7.5 1 .5h8a.5.5 0 110 1H1A.5.5 0 01.5 1z" fill="currentColor" />
                  </svg>
                </button>
                <input
                  className="quantity__input"
                  type="number"
                  name="updates[]"
                  value={quantity}
                  min={0}
                  aria-label={`Quantity for ${product.title}`}
                  onChange={(event) => {
                    const next = Number.parseInt(event.target.value, 10);
                    if (!Number.isNaN(next)) setQuantity(line.key, next);
                  }}
                />
                <button
                  className="quantity__button quantity__button--plus no-js-hidden"
                  name="plus"
                  type="button"
                  aria-label={`Increase quantity for ${product.title}`}
                  onClick={() => setQuantity(line.key, quantity + 1)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" className="icon icon-plus" fill="none" viewBox="0 0 10 10">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M1 4.51a.5.5 0 000 1h3.5l.01 3.5a.5.5 0 001-.01V5.5l3.5-.01a.5.5 0 00-.01-1H5.5L5.49.99a.5.5 0 00-1 .01v3.5l-3.5.01H1z"
                      fill="currentColor"
                    />
                  </svg>
                </button>
              </QuantityInput>
            </div>
          </div>
          <div className="cart-item__totals right">
            <div className="cart-item__price-wrapper">
              {compare !== null ? (
                <dl className="cart-item__discounted-prices">
                  <dt className="visually-hidden">Regular price</dt>
                  <dd>
                    <s className="cart-item__old-price price price--end">{formatPrice(compare * quantity)}</s>
                  </dd>
                  <dt className="visually-hidden">Sale price</dt>
                  <dd className="price price--end cart-item__final-price">{formatPrice(unitPrice * quantity)}</dd>
                </dl>
              ) : (
                <span className="price price--end cart-item__final-price">{formatPrice(unitPrice * quantity)}</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type UpsellConfig = {
  blockId: string;
  handle: string;
  title: string;
  optionName: string;
  className: string;
  style: React.CSSProperties;
};

const UPSELLS: UpsellConfig[] = [
  {
    blockId: "product_upsells_XcACHc",
    handle: "rise-band-charger",
    title: "Frequently Bought Together:",
    optionName: "Plug type",
    className:
      "upsell upsell--add_button cart-drawer-upsell-cart-drawer upsell--btn-right color-background-1 accent-color-accent-2 upsell--box-shadow upsell--border",
    style: { "--regular-bg-color": "#f2f2f2" } as React.CSSProperties,
  },
  {
    blockId: "product_upsells_nyN3TX",
    handle: "rise-band-white",
    title: "Limited Edition:",
    optionName: "Version",
    className:
      "upsell upsell--add_button cart-drawer-upsell-cart-drawer upsell--btn-right color-accent-1 accent-color-accent-1 upsell--custom-bg upsell--box-shadow upsell--border",
    style: { "--regular-bg-color": "#1d1d1d" } as React.CSSProperties,
  },
];

const upsellContainerStyle = (extra: Record<string, string>) =>
  ({
    "--item-count": 1,
    "--image-size": "6.5rem",
    "--image-size-number": 6.5,
    "--image-border-radius": "0.2rem",
    "--title-font-size": "1.8rem",
    "--desc-font-size": "1.35rem",
    "--price-font-size": "1.6rem",
    "--border-radius": "1.0rem",
    "--regular-border-color": "#e6e6e6",
    "--selected-border-color": "#dd1d1d",
    "--border-width": "0.2rem",
    "--selected-bg-color": "#f2f2f2",
    marginTop: "1.5rem",
    marginBottom: "1.5rem",
    ...extra,
  }) as React.CSSProperties;

function Upsell({ config, product }: { config: UpsellConfig; product: Product }) {
  const { add } = useCart();
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const image = variant.image ?? product.images[0]?.src;
  const bg = (config.style as Record<string, string>)["--regular-bg-color"];

  return (
    <div
      className="cart-drawer-upsells-container upsells-container"
      style={upsellContainerStyle({ "--regular-bg-color": bg })}
      id={`UpsellsBlock--${config.blockId}`}
      data-count="1"
    >
      <CartDrawerUpsell
        className={config.className}
        data-style="add_button"
        data-selected="false"
        data-handle={product.handle}
        data-toggle="false"
        data-id={String(variant.id)}
        data-product-id={String(product.id)}
      >
        <h3
          className="cart-drawer-gift__progress center custom-font-size"
          style={{ "--mobile-text-size": "2.0rem", "--desktop-text-size": "2.0rem" } as React.CSSProperties}
        >
          {config.title}
        </h3>
        <div className="upsell__container">
          <div className="upsell__image">
            {image && <img src={image} alt={product.title} className="upsell__image__img" loading="lazy" width="auto" height="auto" />}
          </div>
          <div className="upsell__content">
            <div className="upsell__title">
              <h3>{product.title}</h3>
              <div className="upsell__price">
                <span className="regular-price">{formatPrice(variant.price)}</span>{" "}
                {variant.compareAtPrice ? <span className="compare-price">{formatPrice(variant.compareAtPrice)}</span> : null}
              </div>
            </div>
            <div className="upsell__variant-picker">
              <div className="upsell__select select select--small no-background color-background-1 accent-color-accent-1 accent-2-color-text">
                <select
                  className="select__select variant-dropdown"
                  name={`options[${config.optionName}]`}
                  value={variant.id}
                  onChange={(event) => setVariantId(Number(event.target.value))}
                >
                  {product.variants.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.title}
                    </option>
                  ))}
                </select>
                <CaretIcon />
              </div>
            </div>
          </div>
          <button
            type="button"
            name="add"
            className="upsell__add-btn button button--has-spinner"
            onClick={() => add({ product, variant, quantity: 1 })}
          >
            <span>
              <strong>Add</strong>
            </span>
          </button>
        </div>
      </CartDrawerUpsell>
    </div>
  );
}

function InsuranceToggle() {
  const { insurance, setInsurance, insurancePrice } = useShell();
  return (
    <div
      className="cart-drawer-upsells-container upsells-container"
      style={{
        "--item-count": 1,
        "--image-size": "3.5rem",
        "--image-size-number": 3.5,
        "--image-border-radius": "0.2rem",
        "--title-font-size": "1.6rem",
        "--desc-font-size": "1.2rem",
        "--price-font-size": "1.4rem",
        "--border-radius": "1.0rem",
        "--regular-border-color": "#e6e6e6",
        "--selected-border-color": "#dd1d1d",
        "--border-width": "0.2rem",
        "--regular-bg-color": "#f2f2f2",
        "--selected-bg-color": "#f2f2f2",
        marginTop: "1.5rem",
        marginBottom: "1.5rem",
      } as React.CSSProperties}
      id="UpsellsBlock--product_upsells_rr6gz3"
      data-count="1"
    >
      <CartDrawerUpsell
        className="upsell upsell--toggle_switch cart-drawer-upsell-cart-drawer upsell--btn-right color-background-1 accent-color-accent-2"
        data-style="toggle_switch"
        data-selected={insurance ? "true" : "false"}
        data-handle="shipping-insurance"
        data-toggle="true"
      >
        <div className="upsell__container">
          <div className="upsell__image">
            <img src="/risebands-demo/cdn/shop/files/RISE_14.webp" alt="Shipping Insurance" className="upsell__image__img" loading="lazy" width="auto" height="auto" />
          </div>
          <div className="upsell__content">
            <div className="upsell__title">
              <h3>Shipping Insurance</h3>
              <div className="upsell__price">
                <span className="regular-price">{formatPrice(insurancePrice)}</span>
                <span className="compare-price hidden">{formatPrice(insurancePrice)}</span>
              </div>
            </div>
            <p className="upsell__desc">Full coverage on lost, stolen or damaged packages.</p>
          </div>
          <button
            type="button"
            className="upsell__toggle-switch toggle-switch upsell-toggle-btn"
            aria-label="Toggle shipping insurance"
            aria-pressed={insurance}
            onClick={() => setInsurance(!insurance)}
          >
            <span className="toggle-switch__slider">&nbsp;</span>
          </button>
        </div>
      </CartDrawerUpsell>
    </div>
  );
}

export function CartDrawer() {
  const router = useRouter();
  const { lines, total, isOpen, close } = useCart();
  const { insurance, insurancePrice, displayCount } = useShell();
  const isEmpty = lines.length === 0;
  const subtotal = total + (!isEmpty && insurance ? insurancePrice : 0);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", isOpen);
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keyup", onKey);
    return () => document.removeEventListener("keyup", onKey);
  }, [isOpen, close]);

  const upsells = UPSELLS.map((config) => ({ config, product: getProduct(config.handle) })).filter(
    (u): u is { config: UpsellConfig; product: Product } =>
      Boolean(u.product) && !lines.some((line) => line.product.handle === u.config.handle),
  );

  const checkout = () => {
    close();
    router.push("/cart");
  };

  return (
    <div id="shopify-section-cart-drawer" className="shopify-section">
      <CartDrawerTag
        className={`drawer${isEmpty ? " is-empty" : ""}${isOpen ? " animate active" : ""} cart-drawer--desktop-width-normal cart-drawer--mobile-width-full`}
        data-type="modal"
      >
        <div id="CartDrawer" className="cart-drawer">
          <div id="CartDrawer-Overlay" className="cart-drawer__overlay" onClick={close} />
          <div className="drawer__inner" role="dialog" aria-modal="true" aria-label="Your cart" tabIndex={-1}>
            {isEmpty && (
              <div className="drawer__inner-empty">
                <div className="cart-drawer__warnings center">
                  <div className="cart-drawer__empty-content">
                    <h2 className="cart__empty-text">Your cart is empty</h2>
                    <button className="drawer__close" type="button" onClick={close} aria-label="Close">
                      <CloseIcon />
                    </button>
                    <Link href={withBase("/")} className="button" onClick={close}>
                      Continue shopping
                    </Link>
                    <p className="cart__login-title h3">Have an account?</p>
                    <p className="cart__login-paragraph">
                      <Link href={withBase("/account/login")} className="link underlined-link" onClick={close}>
                        Log in
                      </Link>{" "}
                      to check out faster.
                    </p>
                  </div>
                </div>
              </div>
            )}
            <div className="drawer__header" style={{ "--alignment": "flex-start" } as React.CSSProperties}>
              <h2 className="drawer__heading">Cart • {displayCount} items</h2>
              <button className="drawer__close" type="button" onClick={close} aria-label="Close">
                <CloseIcon />
              </button>
            </div>
            <div className="cart-drawer__body">
              <div
                className="cart-timer color-accent-2"
                style={{ "--font-size": "1.4rem", "--margin-top": "0.0rem", "--margin-bottom": "1.5rem" } as React.CSSProperties}
              >
                <strong>
                  Cart reserved for <Countdown running={!isEmpty} />
                </strong>
              </div>
              <CartDrawerItems
                className={isEmpty ? " is-empty" : undefined}
                style={{ "--image-size": "20%", "--title-size": "1.5rem", "--margin-top": "2.1rem", "--margin-bottom": "2.1rem" } as React.CSSProperties}
              >
                <form action={withBase("/cart")} id="CartDrawer-Form" className="cart__contents cart-drawer__form" method="post" onSubmit={(event) => event.preventDefault()}>
                  <div id="CartDrawer-CartItems" className="drawer__contents js-contents">
                    {!isEmpty && (
                      <div className="drawer__cart-items-wrapper">
                        <div className="cart-items" role="list">
                          {lines.map((line) => (
                            <LineItem key={line.key} line={line} />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div id="CartDrawer-CartErrors" role="alert" />
                </form>
              </CartDrawerItems>
              {upsells.map(({ config, product }) => (
                <Upsell key={config.blockId} config={config} product={product} />
              ))}
            </div>
            <div className="drawer__footer">
              <InsuranceToggle />
              <div className="cart-drawer__footer" style={{ "--margin-top": "1.5rem", "--margin-bottom": "1.5rem" } as React.CSSProperties}>
                <div className="cart-drawer__totals" role="status" style={{ "--spacing": "1.0rem" } as React.CSSProperties}>
                  <p
                    className="cart-drawer__totals__row cart-drawer__totals__row--spaced text-color-text"
                    style={{ "--text-size": "2.0rem" } as React.CSSProperties}
                  >
                    <span>
                      <strong>Subtotal</strong>
                    </span>
                    <span>
                      <strong>
                        <span className="cart-drawer__totals__row__money">{formatPrice(subtotal)}</span>
                      </strong>
                    </span>
                  </p>
                </div>
                <p className="cart-drawer__total-savings spaced text-color-accent-1" />
              </div>
              <div className="cart__ctas" style={{ "--margin-top": "1.5rem", "--margin-bottom": "1.5rem" } as React.CSSProperties}>
                <button
                  type="button"
                  id="CartDrawer-Checkout"
                  className="cart__checkout-button button"
                  name="checkout"
                  disabled={isEmpty}
                  onClick={checkout}
                >
                  <span className="button__label">CHECKOUT</span>
                </button>
              </div>
              <div className="payment-badges-block" style={{ "--margin-top": "1.2rem", "--margin-bottom": "1.2rem" } as React.CSSProperties}>
                <ul className="payment-badges" role="list">
                  <PaymentIconItems />
                </ul>
              </div>
            </div>
          </div>
        </div>
      </CartDrawerTag>
    </div>
  );
}
