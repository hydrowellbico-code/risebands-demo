"use client";

import { useId, useState } from "react";
import { IconError, IconSuccess } from "./icons";

/** Dawn `sections/newsletter.liquid` as used on the search and cart templates (local submit). */
export function Newsletter() {
  const id = useId();
  const [state, setState] = useState<"idle" | "success" | "error">("idle");

  return (
    <section className="shopify-section section">
      <div className="newsletter center content-for-grouping animate-section animate--shown always-display">
        <div className="newsletter__wrapper listing-newsletter color-background-2 gradient content-container isolate content-container--full-width">
          <h2 className="h1 title-with-highlight animate-item animate-item--child" style={{ "--hightlight-color": "#6D388B", "--index": 1 } as React.CSSProperties}>
            Subscribe to our emails
          </h2>
          <div className="newsletter__subheading rte animate-item animate-item--child" style={{ "--index": 2 } as React.CSSProperties}>
            <p>Join our email list for exclusive offers and the latest news. </p>
          </div>
          <div className="animate-item animate-item--child" style={{ "--index": 3 } as React.CSSProperties}>
            <form
              className="newsletter-form"
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                const email = new FormData(e.currentTarget).get("contact[email]")?.toString() ?? "";
                setState(/^\S+@\S+\.\S+$/.test(email) ? "success" : "error");
              }}
            >
              <div className="newsletter-form__field-wrapper">
                <div className="field">
                  <input
                    id={`NewsletterForm-${id}`}
                    type="email"
                    name="contact[email]"
                    className="field__input"
                    aria-required="true"
                    autoCorrect="off"
                    autoCapitalize="off"
                    autoComplete="email"
                    placeholder="Email"
                    aria-invalid={state === "error"}
                    required
                  />
                  <label className="field__label" htmlFor={`NewsletterForm-${id}`}>
                    Email
                  </label>
                </div>
                <button type="submit" className="button newsletter__solid-btn button--full-width" name="commit" aria-label="Subscribe">
                  Sign up
                </button>
              </div>
              {state === "error" ? (
                <small className="newsletter-form__message form__message">
                  <IconError />
                  Email is invalid.
                </small>
              ) : null}
              {state === "success" ? (
                <h3 className="newsletter-form__message newsletter-form__message--success form__message" tabIndex={-1}>
                  <IconSuccess />
                  Thanks for subscribing
                </h3>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
