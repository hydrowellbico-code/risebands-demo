import bracelet from "@/data/product-pages/bracelet.json";
import deafBand from "@/data/product-pages/deaf-band.json";
import riseBand from "@/data/product-pages/rise-band.json";
import riseBandCharger from "@/data/product-pages/rise-band-charger.json";
import riseBandWhite from "@/data/product-pages/rise-band-white.json";
import riseBraceletClasp from "@/data/product-pages/rise-bracelet-clasp.json";
import riseDigitalGiftCard from "@/data/product-pages/rise-digital-gift-card.json";
import riseDoorbell from "@/data/product-pages/rise-doorbell.json";
import shippingInsurance from "@/data/product-pages/shipping-insurance.json";

/**
 * Per-product template data extracted from reference/html/products__*.html by
 * scripts/extract_products.py — each product renders the sections of its own Shopify template.
 */

export type Props = Record<string, unknown> & { className?: string; style?: Record<string, string> };

/** A static node copied from the original markup: root tag + React props, inner HTML kept verbatim. */
export type HtmlNode = { tag: string; props: Props; html: string };

export type InfoBlock =
  | (HtmlNode & { slot?: undefined })
  | { slot: "badge"; rating: number; count: number }
  | { slot: "variants"; props: Props }
  | { slot: "kaching" }
  | { slot: "buy"; props: Props }
  | { slot: "price"; props: Props; style: string; priceClass: string; priceId: string }
  | { slot: "installments"; props: Props }
  | { slot: "truemed"; props: Props }
  | { slot: "product-videos"; props: Props };

export type GallerySlide = {
  id: string;
  alt: string;
  src: string;
  width: number;
  height: number;
  ratio: number;
  thumb?: string;
};

export type KachingBar = {
  id: string;
  title: string;
  subtitle: string;
  label: string;
  badgeText: string;
  quantity: number;
  discountType: "default" | "amount" | "percentage" | "fixed" | string;
  discountValue: number;
  image: string | null;
};

export type Kaching = {
  preselected: string | null;
  bars: KachingBar[];
  differentVariants: boolean;
  hideVariantPicker: boolean;
  showVariantsForSingleQuantity: boolean;
  noDecimals: boolean;
  cornerRadius: number;
  spacing: number;
  imageSize: number;
  colors: Record<string, string | null>;
  customCss: string;
};

export type Review = {
  id: string;
  verified: boolean;
  rating: number;
  date: string;
  author: string;
  anonymous: boolean;
  title: string;
  body: string;
  pics: string[];
  source: string;
};

export type Reviews = {
  average: number;
  count: number;
  histogram: { rating: number; frequency: number; percentage: number }[];
  reviews: Review[];
};

export type PageSection =
  | ({ type: "html"; id: string } & HtmlNode)
  | { type: "reviews"; id: string; props: Props }
  | { type: "related"; id: string; props: Props; style: string; paddingClass: string };

export type ProductPageData = {
  handle: string;
  sectionId: string;
  main: {
    outer: Props;
    section: Props;
    styles: string;
    trailingStyles: string;
    productClass: string;
    mediaWrapperClass: string;
    infoWrapperClass: string;
    infoProps: Props;
    gallery: { className: string; slides: GallerySlide[] };
    blocks: InfoBlock[];
  };
  sections: PageSection[];
  kaching: Kaching | null;
  reviews?: Reviews | null;
};

const pages = {
  bracelet,
  "deaf-band": deafBand,
  "rise-band": riseBand,
  "rise-band-charger": riseBandCharger,
  "rise-band-white": riseBandWhite,
  "rise-bracelet-clasp": riseBraceletClasp,
  "rise-digital-gift-card": riseDigitalGiftCard,
  "rise-doorbell": riseDoorbell,
  "shipping-insurance": shippingInsurance,
} as unknown as Record<string, ProductPageData>;

export const productPageHandles = Object.keys(pages);

export const getProductPage = (handle: string): ProductPageData | undefined => pages[handle];
