"use client";

import Link from "@/lib/BaseLink";
import { useState } from "react";
import { useCart, type CartLine } from "@/components/CartProvider";
import { formatPrice, productUrl } from "@/lib/products";
import { CustomElement } from "./CustomElement";
import { IconDiscount, IconMinus, IconPlusSmall, IconRemove, Spinner } from "./icons";
import { withBase } from "@/lib/base";
import { paymentDisabled } from "@/components/PortfolioBanner";


/** Dawn `main-cart-items` + `main-cart-footer`, driven by the local cart. */
export function CartPage() {
  const { lines, total, setQuantity } = useCart();
  const empty = lines.length === 0;

  return (
    <>
      <div className="shopify-section">
        <CustomElement tag="cart-items" className={`page-width listing-cart-section ${empty ? "is-empty" : ""}`}>
          <div className="title-wrapper-with-link title-wrapper-with-link--spacing">
            <h1 className="title title--primary">Your cart</h1>
            <Link href={withBase("/collections/all")} className="underlined-link">
              Continue shopping
            </Link>
          </div>
          <div className="cart__warnings">
            <h1 className="cart__empty-text">Your cart is empty</h1>
            <Link href={withBase("/collections/all")} className="button">
              Continue shopping
            </Link>
            <h2 className="cart__login-title">Have an account?</h2>
            <p className="cart__login-paragraph">
              <Link href={withBase("/account/login")} className="link underlined-link">
                Log in
              </Link>{" "}
              to check out faster.
            </p>
          </div>
          <form action={withBase("/cart")} className="cart__contents critical-hidden" method="post" id="cart" onSubmit={(e) => e.preventDefault()}>
            <div className="cart__items" id="main-cart-items">
              <div className="js-contents">
                {empty ? null : (
                  <table className="cart-items">
                    <caption className="visually-hidden">Your cart</caption>
                    <thead>
                      <tr>
                        <th className="caption-with-letter-spacing" colSpan={2} scope="col">
                          Product
                        </th>
                        <th className="medium-hide large-up-hide right caption-with-letter-spacing" colSpan={1} scope="col">
                          Total
                        </th>
                        <th className="cart-items__heading--wide cart-items__heading--quantity small-hide caption-with-letter-spacing" colSpan={1} scope="col">
                          Quantity
                        </th>
                        <th className="small-hide right caption-with-letter-spacing" colSpan={1} scope="col">
                          Total
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {lines.map((line, index) => (
                        <CartRow key={line.key} line={line} index={index + 1} setQuantity={setQuantity} />
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </form>
        </CustomElement>
      </div>

      <div className="shopify-section cart__footer-wrapper">
        <div className={`page-width ${empty ? "is-empty" : ""}`} id="main-cart-footer">
          <div>
            <div className="cart__footer">
              <div className="cart__blocks">
                <div className="js-contents">
                  <div className="totals">
                    <h2 className="totals__subtotal">Subtotal</h2>
                    <p className="totals__subtotal-value">{formatPrice(total)} USD</p>
                  </div>
                  <div></div>
                </div>
                <div className="cart__ctas">
                  <button type="button" id="checkout" className="cart__checkout-button button" name="checkout" disabled={empty} onClick={paymentDisabled}>
                    CHECKOUT
                  </button>
                </div>
                <div className="cart__dynamic-checkout-buttons additional-checkout-buttons">
                  <div className="dynamic-checkout__content listing-wallets" id="dynamic-checkout-cart">
                    <button type="button" className="listing-wallet listing-wallet--shop" onClick={paymentDisabled} aria-label="Buy with Shop Pay">
                      <span>shop</span>
                    </button>
                    <button type="button" className="listing-wallet listing-wallet--paypal" onClick={paymentDisabled} aria-label="Buy with PayPal">
                      <span className="listing-wallet__pay">Pay</span>
                      <span className="listing-wallet__pal">Pal</span>
                    </button>
                    <button type="button" className="listing-wallet listing-wallet--gpay" onClick={paymentDisabled} aria-label="Buy with Google Pay">
                      <GoogleG />
                      <span>Pay</span>
                    </button>
                  </div>
                </div>
                <div id="cart-errors"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function CartRow({ line, index, setQuantity }: { line: CartLine; index: number; setQuantity: (key: string, qty: number) => void }) {
  const { product, variant, quantity, unitPrice, bundleLabel } = line;
  const image = product.images.find((img) => img.src === variant.image) ?? product.images[0];
  const discounted = unitPrice < variant.price;
  const lineTotal = unitPrice * quantity;
  const lineOriginal = variant.price * quantity;
  const showOptions = !(product.options.length === 1 && product.options[0].values[0] === "Default Title");
  const [draft, setDraft] = useState<string | null>(null);

  const totals = (
    <div className="cart-item__price-wrapper">
      {discounted ? (
        <dl className="cart-item__discounted-prices">
          <dt className="visually-hidden">Regular price</dt>
          <dd>
            <s className="cart-item__old-price price price--end">{formatPrice(lineOriginal)}</s>
          </dd>
          <dt className="visually-hidden">Sale price</dt>
          <dd className="price price--end">{formatPrice(lineTotal)}</dd>
        </dl>
      ) : (
        <span className="price price--end">{formatPrice(lineTotal)}</span>
      )}
    </div>
  );

  return (
    <tr className="cart-item" id={`CartItem-${index}`}>
      <td className="cart-item__media">
        {image ? (
          <>
            <a href={withBase(productUrl(product.handle))} className="cart-item__link" aria-hidden="true" tabIndex={-1}>
              {" "}
            </a>
            <img src={image.src} className="cart-item__image" alt={image.alt} loading="lazy" width={150} height={Math.round((150 * image.height) / image.width)} />
          </>
        ) : null}
      </td>
      <td className="cart-item__details">
        <a href={withBase(productUrl(product.handle))} className="cart-item__name h4 break">
          {product.title}
        </a>
        <div className="product-option">
          {discounted ? (
            <div className="cart-item__discounted-prices">
              <s className="cart-item__old-price product-option">{formatPrice(variant.price)}</s>{" "}
              <strong className="cart-item__final-price product-option">{formatPrice(unitPrice)}</strong>
            </div>
          ) : (
            formatPrice(unitPrice)
          )}
        </div>
        {showOptions ? (
          <dl>
            {product.options.map((option, i) => (
              <div className="product-option" key={option.name}>
                <dt>{option.name}: </dt>
                <dd>{variant.options[i]}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <ul className="discounts list-unstyled" role="list" aria-label="Discount">
          {bundleLabel ? (
            <li className="discounts__discount">
              <IconDiscount />
              {bundleLabel}
            </li>
          ) : null}
        </ul>
      </td>
      <td className="cart-item__totals right medium-hide large-up-hide">
        <div className="loading-overlay hidden">
          <div className="loading-overlay__spinner">
            <Spinner />
          </div>
        </div>
        {totals}
      </td>
      <td className="cart-item__quantity">
        <div className="cart-item__quantity-wrapper">
          <label className="visually-hidden" htmlFor={`Quantity-${index}`}>
            Quantity
          </label>
          <CustomElement tag="quantity-input" className="quantity cart-quantity">
            <button className="quantity__button" name="minus" type="button" disabled={quantity <= 1} onClick={() => setQuantity(line.key, quantity - 1)}>
              <span className="visually-hidden">Decrease quantity for {product.title}</span>
              <IconMinus />
            </button>
            <input
              className="quantity__input"
              type="number"
              name="updates[]"
              value={draft ?? String(quantity)}
              min={0}
              aria-label={`Quantity for ${product.title}`}
              id={`Quantity-${index}`}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={() => {
                if (draft != null) setQuantity(line.key, Math.max(0, Math.floor(Number(draft) || 0)));
                setDraft(null);
              }}
              onKeyDown={(e) => e.key === "Enter" && (e.currentTarget as HTMLInputElement).blur()}
            />
            <button className="quantity__button" name="plus" type="button" onClick={() => setQuantity(line.key, quantity + 1)}>
              <span className="visually-hidden">Increase quantity for {product.title}</span>
              <IconPlusSmall />
            </button>
          </CustomElement>
          <CustomElement tag="cart-remove-button" id={`Remove-${index}`}>
            <button
              type="button"
              className="button button--tertiary"
              aria-label={`Remove ${product.title} - ${variant.title}`}
              onClick={(e) => {
                e.preventDefault();
                setQuantity(line.key, 0);
              }}
            >
              <IconRemove />
            </button>
          </CustomElement>
        </div>
      </td>
      <td className="cart-item__totals right small-hide">
        <div className="loading-overlay hidden">
          <div className="loading-overlay__spinner">
            <Spinner />
          </div>
        </div>
        {totals}
      </td>
    </tr>
  );
}

const GoogleG = () => (
  <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);
