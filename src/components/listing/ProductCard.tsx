import { productUrl, savePercent, type Product } from "@/lib/products";
import { IconDiscount } from "./icons";
import { Price, cheapestVariant } from "./Price";
import { QuickAdd } from "./QuickAdd";
import { withBase } from "@/lib/base";

type ProductCardProps = {
  product: Product;
  /** Show the "Choose options" / "Add to cart" button under the card (collection grids). */
  quickAdd?: boolean;
  /** Second image revealed on hover (collection grids). */
  secondaryImage?: boolean;
};

/** Shrine PRO `snippets/card-product.liquid` (card style "card", badge bottom-left, adapt ratio). */
export function ProductCard({ product, quickAdd = false, secondaryImage = false }: ProductCardProps) {
  const image = product.images[0];
  const hover = secondaryImage ? product.images[1] : undefined;
  const ratio = image ? (image.height / image.width) * 100 : 100;
  const save = savePercent(cheapestVariant(product));
  const href = productUrl(product.handle);

  return (
    <div className="card-wrapper product-card-wrapper underline-links-hover">
      <div
        className={`card card--card ${image ? "card--media" : "card--text"} color-background-1 gradient card--badge-sided`}
        style={{ "--ratio-percent": `${ratio}%` } as React.CSSProperties}
      >
        <div className="card__inner ratio" style={{ "--ratio-percent": `${ratio}%` } as React.CSSProperties}>
          {image ? (
            <div className="card__media">
              <div className="media media--transparent media--hover-effect">
                <img
                  src={image.src}
                  alt={product.title}
                  className="motion-reduce"
                  loading="lazy"
                  width={image.width}
                  height={image.height}
                />
                {hover ? (
                  <img src={hover.src} alt="" className="motion-reduce" loading="lazy" width={hover.width} height={hover.height} />
                ) : null}
              </div>
            </div>
          ) : null}
          <div className="card__content">
            <div className="card__information">
              <h3 className="card__heading">
                <a href={withBase(href)} className="full-unstyled-link">
                  {product.title}
                </a>
              </h3>
            </div>
            <div className="card__badge bottom left">
              {save > 0 ? (
                <span className="badge badge--bottom-left color-accent-2">
                  <IconDiscount />
                  <span className="nowrap">SAVE {save}%</span>
                </span>
              ) : null}
            </div>
          </div>
        </div>
        <div className="card__content">
          <div className="card__information">
            <h3 className="card__heading h5">
              <a href={withBase(href)} className="full-unstyled-link">
                {product.title}
              </a>
            </h3>
            <div className="card-information">
              <span className="caption-large light"></span>
              <Price product={product} />
            </div>
          </div>
          {quickAdd ? <QuickAdd product={product} /> : null}
          <div className="card__badge bottom left">
            {save > 0 ? <span className="badge badge--bottom-left color-accent-2">{save}%</span> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
