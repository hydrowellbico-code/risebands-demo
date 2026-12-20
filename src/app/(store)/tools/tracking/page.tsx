import type { Metadata } from "next";
import { TrackingForm } from "@/components/tracking/TrackingForm";
import { getProduct, productUrl, type Product } from "@/lib/products";
import "@/components/tracking/tracking.css";
import { withBase } from "@/lib/base";

export const metadata: Metadata = { title: "Track order status" };

// Track123 recommends from "track-my-order-collection", in this order on the live page.
const RECOMMENDED = ["rise-band-white", "bracelet", "rise-band-charger", "rise-bracelet-clasp"];

// Track123 syncs its own prices: it shows no compare-at price for the charger.
const NO_COMPARE = new Set(["rise-band-charger"]);

const trackPrice = (amount: number) => `$ ${amount.toFixed(2)}`;

export default function TrackingPage() {
  const recommended = RECOMMENDED.map(getProduct).filter((p): p is Product => Boolean(p));

  return (
    <>
      <div className="track123_page">
        <TrackingForm />
      </div>
      <div className="track123_recommend page-width">
        <h2>You may also like...</h2>
        <div className="track123_recommend_grid">
          {recommended.map((product) => {
            const variant = product.variants[0];
            return (
              <a key={product.handle} href={withBase(productUrl(product.handle))} className="track123_recommend_card">
                <img src={product.images[0]?.src} alt={product.title} loading="lazy" />
                <p>{product.title}</p>
                <p>
                  {variant.compareAtPrice && !NO_COMPARE.has(product.handle) ? <s>{trackPrice(variant.compareAtPrice)}</s> : null}
                  {trackPrice(variant.price)}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
}
