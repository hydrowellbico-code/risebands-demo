import { createElement } from "react";
import { ProductCard } from "@/components/listing/ProductCard";
import "@/components/listing/listing.css";
import { products, type Product } from "@/lib/products";
import type { Props } from "./data";
import { RawStyle } from "./RawNode";

/**
 * `related-products` section (Dawn `product-recommendations`, loaded by JS on the original):
 * four other products as cards.
 */
export function RelatedProducts({
  product,
  props,
  style,
  paddingClass,
}: {
  product: Product;
  props: Props;
  style: string;
  paddingClass: string;
}) {
  const items = products.filter((p) => p.handle !== product.handle && p.handle !== "shipping-insurance").slice(0, 4);
  return createElement(
    "section",
    props,
    <RawStyle css={style} />,
    <div className="color-background-1 gradient no-js-hidden content-for-grouping animate-section">
      {createElement(
        "product-recommendations",
        { className: `related-products page-width ${paddingClass} isolate product-recommendations--loaded` },
        <h2 className="related-products__heading inline-richtext h2">You may also like</h2>,
        <ul className="grid product-grid grid--4-col-desktop grid--2-col-tablet-down" role="list">
          {items.map((p) => (
            <li key={p.handle} className="grid__item">
              <ProductCard product={p} />
            </li>
          ))}
        </ul>,
      )}
    </div>,
  );
}
