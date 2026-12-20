import { formatPrice, hasPriceRange, type Product } from "@/lib/products";

/** Cheapest variant — what Shopify uses for `product.price` / "From $x" on cards. */
export const cheapestVariant = (product: Product) =>
  product.variants.reduce((min, v) => (v.price < min.price ? v : min), product.variants[0]);

/** Lowest compare-at price across variants (`product.compare_at_price`). */
export const minCompareAt = (product: Product) => {
  const values = product.variants.map((v) => v.compareAtPrice).filter((v): v is number => v != null);
  return values.length ? Math.min(...values) : null;
};

/** Dawn `snippets/price.liquid`, card flavour (product-level price). */
export function Price({ product, className = "" }: { product: Product; className?: string }) {
  const variant = cheapestVariant(product);
  const compare = minCompareAt(product);
  const onSale = compare != null && compare > variant.price;
  const label = `${hasPriceRange(product) ? "From " : ""}${formatPrice(variant.price)}`;

  return (
    <div className={`price ${className} ${onSale ? "price--on-sale" : ""}`}>
      <div className="price__container">
        <div className="price__regular">
          <span className="visually-hidden visually-hidden--inline">Regular price</span>
          <span className="price-item price-item--regular">{label}</span>
        </div>
        <div className="price__sale ">
          <span className="visually-hidden visually-hidden--inline compare-price-label">Regular price</span>
          <span className="price-item price-item--sale price-item--last">{label}</span>{" "}
          <span className="visually-hidden visually-hidden--inline regular-price-label">Sale price</span>{" "}
          <span className="price__compare-price">
            <s className="price-item price-item--regular">{onSale ? formatPrice(compare) : null}</s>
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
    </div>
  );
}
