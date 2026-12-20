import type { Product } from "@/lib/products";
import { MobileSliderArrows } from "./MobileSliderArrows";
import { ProductCard } from "./ProductCard";
import { withBase } from "@/lib/base";

type FeaturedCollectionProps = {
  title: string;
  products: Product[];
  columnsDesktop: number;
  /** Heading size class used by the section ("h1" on home, "h2" on cart). */
  headingSize: "h1" | "h2";
  /** Class carrying the section padding (defined in the caller's CSS). */
  paddingClass: string;
  viewAll?: { href: string; label: string };
  mobileFullPage?: boolean;
  /** Mobile: horizontal slider (2 per view + arrows) instead of a grid — cart "You may also like". */
  mobileSlider?: boolean;
};

/** Shrine PRO `sections/featured-collection.liquid` with the splide destroyed (static grid) on desktop and mobile. */
export function FeaturedCollection({
  title,
  products,
  columnsDesktop,
  headingSize,
  paddingClass,
  viewAll,
  mobileFullPage = false,
  mobileSlider = false,
}: FeaturedCollectionProps) {
  return (
    <div className="color-background-1 isolate gradient content-for-grouping animate-section animate--shown always-display">
      <div className={`collection ${paddingClass}`}>
        <div className="collection__title animate-item animate-item--child index-0 title-wrapper title-wrapper--no-top-margin page-width">
          <h2
            className={`title heading center ${headingSize} title-with-highlight-1--color title-with-highlight-2--italic`}
            style={
              {
                "--hightlight-1--color": "#6d388b",
                "--hightlight-1--underline-thickness": "2px",
                "--hightlight-2--underline-thickness": "2px",
              } as React.CSSProperties
            }
            role="region"
            aria-label={title}
          >
            {title}
          </h2>
        </div>
        <div className={`featured-collection-wrapper page-width ${mobileFullPage ? "mobile-full-page" : ""}`}>
          <div
            className="product-grid contains-card contains-card--product"
            style={
              {
                "--columns-desktop": columnsDesktop,
                "--columns-mobile": 2,
                "--gap-desktop": "40px",
                "--gap-mobile": "1.5rem",
                "--right-padding-desktop": "0px",
                "--left-padding-desktop": "0px",
                "--side-padding-mobile": "15px",
              } as React.CSSProperties
            }
          >
            <div className={`splide splide--desktop-dots-under splide--mobile-dots-under splide--desktop-arrows-sides splide--desktop-arrows-outside splide--mobile-arrows-under splide--transparent-arrows splide--destroy-desktop ${mobileSlider ? "listing-mobile-slider" : "splide--destroy-mobile"}`}>
              <div className="splide__track">
                <ul className="splide__list">
                  {products.map((product, index) => (
                    <li key={product.handle} className="splide__slide">
                      <div
                        className="splide__slide__container splide__slide__container--card slider__slide collection-list__item collection-list__item--no-media animate-item animate-item--child"
                        style={{ "--index": index + 1 } as React.CSSProperties}
                        data-mobile-columns="2"
                      >
                        <ProductCard product={product} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="splide__dots-and-arrows">
                <ul className="splide__pagination"></ul>
                <div className="splide__arrows">{mobileSlider ? <MobileSliderArrows /> : null}</div>
              </div>
            </div>
          </div>
        </div>
        {viewAll ? (
          <div className="center collection__view-all animate-item animate-item--child index-2">
            <a href={withBase(viewAll.href)} className="button" aria-label={viewAll.label}>
              View all
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
