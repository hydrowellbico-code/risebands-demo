"use client";

import { useState, type FormEvent } from "react";
import Link from "@/lib/BaseLink";
import { PaymentIconItems } from "./PaymentIcons";
import { withBase } from "@/lib/base";

const QUICK_LINKS = [
  { title: "Privacy Policy", url: "/pages/privacy-policy" },
  { title: "Refund Policy", url: "/pages/refund-policy" },
  { title: "Terms of Service", url: "/pages/terms-of-service" },
  { title: "Shipping Information", url: "/pages/shipping-information" },
];

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubscribed(true);
  };

  return (
    <div
      id="shopify-section-sections--32421932597580__footer"
      className="shopify-section shopify-section-group-footer-group"
    >
      <footer className="footer color-scheme-sections--32421932597580__footer color-custom gradient section-sections--32421932597580__footer-padding">
        <div className="footer__content-top page-width">
          <div className="footer__blocks-wrapper grid">
            <div
              className="footer-block grid__item footer-block--desktop-3 footer-block--mobile-2"
              style={{ "--index": 0 } as React.CSSProperties}
            >
              <h2 className="footer-block__heading footer-block__heading-email_signup_Pp7xa9">Subscribe to our emails</h2>
              <div>
                <div className="footer-block__details-content footer-block__details-content-mb rte">
                  <p>Join 50,267+ Deaf &amp; HoH customers. Tips, updates, and community stories, straight to your inbox.</p>
                </div>
                <form
                  method="post"
                  action={withBase("/contact#ContactFooter")}
                  id="ContactFooter"
                  acceptCharset="UTF-8"
                  className="footer__newsletter newsletter-form"
                  onSubmit={onSubmit}
                >
                  <div className="newsletter-form__field-wrapper">
                    <div className="field">
                      <input
                        id="NewsletterForm--sections--32421932597580__footer"
                        type="email"
                        name="contact[email]"
                        className="field__input"
                        aria-required="true"
                        autoCorrect="off"
                        autoCapitalize="off"
                        autoComplete="email"
                        placeholder="Email"
                        required
                      />
                      <label className="field__label" htmlFor="NewsletterForm--sections--32421932597580__footer">
                        Email
                      </label>
                    </div>
                  </div>
                  {subscribed && (
                    <h3 className="newsletter-form__message newsletter-form__message--success form__message" tabIndex={-1}>
                      Thanks for subscribing
                    </h3>
                  )}
                  <button
                    type="submit"
                    className="button newsletter__solid-btn button--full-width"
                    name="commit"
                    id="Subscribe"
                    aria-label="Subscribe"
                  >
                    Sign up
                  </button>
                </form>
              </div>
            </div>
            <div
              className="footer-block grid__item footer-block--menu footer-block--desktop-4 footer-block--mobile-2"
              style={{ "--index": 1 } as React.CSSProperties}
            >
              <h2 className="footer-block__heading footer-block__heading-1c647602-cc00-4009-a058-976435c8ee9e">Quick links</h2>
              <ul className="footer-block__details-content footer-block__details-content-1c647602-cc00-4009-a058-976435c8ee9e list-unstyled">
                {QUICK_LINKS.map((link) => (
                  <li key={link.url}>
                    <Link href={withBase(link.url)} className="link link--text list-menu__item list-menu__item--link">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="footer-block--newsletter" />
        </div>
        <div className="footer__content-bottom" style={{ "--index": 2 } as React.CSSProperties}>
          <div className="footer__content-bottom-wrapper page-width">
            <div className="footer__column footer__localization isolate" />
            <div className="footer__column footer__column--info">
              <div className="footer__payment">
                <span className="visually-hidden">Payment methods</span>
                <ul className="list list-payment" role="list">
                  <PaymentIconItems />
                </ul>
              </div>
            </div>
          </div>
          <div className="footer__content-bottom-wrapper page-width">
            <div className="footer__copyright caption">
              <small className="copyright__content">
                &copy; 2026,{" "}
                <Link href={withBase("/")} title="">
                  RISE
                </Link>
              </small>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
