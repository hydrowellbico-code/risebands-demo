import type { Metadata } from "next";
import { ContactForm } from "@/components/home/ContactForm";
import { FeaturedProduct } from "@/components/home/FeaturedProduct";
import { HomeSlideshow } from "@/components/home/HomeSlideshow";
import { SectionDivider } from "@/components/home/SectionDivider";
import "@/components/home/home.css";
import { CustomElement } from "@/components/listing/CustomElement";
import { FeaturedCollection } from "@/components/listing/FeaturedCollection";
import "@/components/listing/listing.css";
import { getCollection, getCollectionProducts, getProduct } from "@/lib/products";
import { withBase } from "@/lib/base";

export const metadata: Metadata = {
  title: { absolute: "RISE" },
};

const MATERIAL_SYMBOLS =
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200";

export default function Home() {
  const featured = getProduct("deaf-band")!;
  const frontpage = getCollection("frontpage")!;

  return (
    <>
      {/* Icon font used by the "text with icon" blocks (loaded from Google Fonts on the original too). */}
      <link rel="stylesheet" href={withBase(MATERIAL_SYMBOLS)} precedence="default" />

      {/* cfca4268-… : desktop hero (copy baked into the image) */}
      <HomeSlideshow
        visibility="mobile-hidden"
        desktopImage="/risebands-demo/cdn/shop/files/Home_page_desktop_9_27149640-e322-43e3-b809-ebb125bdf827.jpg"
        mobileImage="/risebands-demo/cdn/shop/files/Home_page_mobile_8_2b77e02c-9ce1-4aad-94bf-c6dfab7abc87.jpg"
      />
      {/* slideshow_ezjnXn : mobile hero with "Shop Now" */}
      <HomeSlideshow
        visibility="desktop-hidden"
        desktopImage="/risebands-demo/cdn/shop/files/Home_page_desktop_9.jpg"
        mobileImage="/risebands-demo/cdn/shop/files/Home_page_mobile_8.jpg"
        button={{ href: "/products/deaf-band", label: "Shop Now" }}
      />

      {/* rich_text_XMrtJw */}
      <section className="shopify-section section">
        <div className="isolate content-for-grouping animate-section animate--shown always-display">
          <div className="rich-text content-container color-background-1 home-rich-text-scheme gradient rich-text--full-width content-container--full-width home-rich-text-padding">
            <div className="rich-text__wrapper rich-text__wrapper--center page-width">
              <div className="rich-text__blocks center mobile-center animate-item block-margins">
                <h2
                  className="heading h1 title-with-highlight-1--color title-with-highlight-2--italic always-display"
                  style={
                    {
                      marginTop: "1.5rem",
                      marginBottom: "1.5rem",
                      "--hightlight-1--color": "#6d388b",
                      "--hightlight-1--underline-thickness": "2px",
                      "--hightlight-2--underline-thickness": "2px",
                    } as React.CSSProperties
                  }
                  role="region"
                  aria-label="Wake up on your own. Every morning."
                >
                  Wake up on your own. Every morning.
                </h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* featured_product_yxJUB3 */}
      <FeaturedProduct product={featured} rating={{ score: 4.72, count: 1628 }} />

      {/* featured_collection_WQAGtQ */}
      <section className="shopify-section section">
        <FeaturedCollection
          title="Everything you need"
          products={getCollectionProducts(frontpage)}
          columnsDesktop={3}
          headingSize="h1"
          paddingClass="home-featured-collection-padding"
        />
      </section>

      {/* slideshow_AAGzCC : empty placeholder slideshow (no slides configured) */}
      <section className="shopify-section section">
        <CustomElement tag="slideshow-component" className="slider-mobile-gutter always-display" role="region" aria-roledescription="Carousel" aria-label="Slideshow about our brand">
          <div className="slideshow banner banner--medium grid grid--1-col slider slider--everywhere slideshow--placeholder" aria-live="polite" aria-atomic="true"></div>
        </CustomElement>
      </section>

      {/* contact_form_WHP8G7 */}
      <ContactForm />

      {/* section_divider_QKetNK */}
      <SectionDivider />
    </>
  );
}
