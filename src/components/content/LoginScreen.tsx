"use client";

import Link from "@/lib/BaseLink";
import { useState } from "react";
import "./login.css";
import { withBase } from "@/lib/base";

/** Visual rebuild of the Shopify customer-accounts sign-in screen /account/login redirects to. */
export function LoginScreen() {
  const [sent, setSent] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  return (
    <div className="ca-login">
      <Link className="ca-login__logo" href={withBase("/")} aria-label="RISE">
        {/* eslint-disable-next-line @next/next/no-img-element -- original markup, local asset */}
        <img src="/risebands-demo/cdn/shop/files/Checkout_trust_8_200x60@2x.jpg" alt="RISE" width={190} height={48} />
      </Link>
      <div className="ca-login__card">
        <h1 className="ca-login__title">Sign in</h1>
        <p className="ca-login__subtitle">Sign in or create an account</p>
        <button type="button" className="ca-login__shop" onClick={() => setSent("shop")}>
          Continue with <span style={{ fontWeight: 800, letterSpacing: "-0.5px" }}>shop</span>
        </button>
        <div className="ca-login__or">or</div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) setSent(email.trim());
          }}
        >
          <div className="ca-login__field">
            <input
              id="account_email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label htmlFor="account_email">Email</label>
            <button type="submit" className="ca-login__submit" aria-label="Continue">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M1 7h11.5M7.5 2 12.5 7l-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <label className="ca-login__check">
            <input type="checkbox" defaultChecked />
            <span className="ca-login__box" aria-hidden="true">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M1.5 5.2 4 7.5l4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            Send me live tracking and order updates
          </label>
        </form>
        {sent && (
          <p className="ca-login__message" role="status">
            {sent === "shop"
              ? "Shop sign-in isn't available in this preview."
              : `We'd send a 6-digit code to ${sent} — sign-in is disabled in this preview.`}
          </p>
        )}
        <p className="ca-login__terms">
          By continuing, you agree to our <Link href={withBase("/pages/terms-of-service")}>Terms of service</Link>
        </p>
      </div>
      <div className="ca-login__footer">
        <Link href={withBase("/pages/privacy-policy")}>Privacy policy</Link>
      </div>
    </div>
  );
}
