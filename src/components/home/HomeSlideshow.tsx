import { CustomElement } from "@/components/listing/CustomElement";
import { withBase } from "@/lib/base";

type HomeSlideshowProps = {
  /** Visibility class on the slideshow-component ("mobile-hidden" / "desktop-hidden"). */
  visibility: "mobile-hidden" | "desktop-hidden";
  desktopImage: string;
  mobileImage: string;
  button?: { href: string; label: string };
};

/** Shrine PRO `sections/slideshow.liquid` with a single slide (no arrows/dots). */
export function HomeSlideshow({ visibility, desktopImage, mobileImage, button }: HomeSlideshowProps) {
  return (
    <section className={`shopify-section section home-slideshow ${visibility === "desktop-hidden" ? "home-slideshow--mobile" : ""}`}>
      <CustomElement tag="slideshow-component" className={`slider-mobile-gutter ${visibility}`} role="region" aria-roledescription="Carousel" aria-label="Slideshow about our brand">
        <div className="slideshow banner banner--adapt_image grid grid--1-col slider slider--everywhere" aria-live="polite" aria-atomic="true">
          <div className="slideshow__slide grid__item grid--1-col slider__slide" role="group" aria-roledescription="Slide" aria-label="1 of 1" tabIndex={-1}>
            <div className="slideshow__media banner__media media">
              <img src={desktopImage} alt="" height={630} loading="eager" sizes="100vw" className="mobile-hidden" />
              <img src={mobileImage} alt="" height={1600} loading="eager" sizes="100vw" className="desktop-hidden" />
            </div>
            <div
              className={`slideshow__text-wrapper banner__content banner__content--bottom-left page-width banner--desktop-transparent ${button ? "" : "hidden"}`}
            >
              <div className="slideshow__text banner__box banner--transparent-white content-container content-container--full-width-mobile color-background-1 home-slide-scheme gradient slideshow__text--center slideshow__text-mobile--left">
                {button ? (
                  <div className="banner__buttons">
                    <a href={withBase(button.href)} className="button button--primary">
                      {button.label}
                    </a>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </CustomElement>
    </section>
  );
}
