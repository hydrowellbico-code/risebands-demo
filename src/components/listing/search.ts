import { products, type Product } from "@/lib/products";
import type { PageResult } from "./ListingGrid";

/**
 * Shopify's relevance order for the captured "band" query (search__q_band.html); used as the
 * tie-breaker after title matches.
 */
const RELEVANCE_ORDER = [
  "deaf-band",
  "rise-band",
  "rise-band-white",
  "rise-band-charger",
  "bracelet",
  "rise-bracelet-clasp",
  "rise-doorbell",
  "shipping-insurance",
  "rise-digital-gift-card",
];

/**
 * Product descriptions aren't in the local catalog; Shopify matched them on body text, so each product
 * carries the words its original description mentions.
 */
const DESCRIPTION_KEYWORDS: Record<string, string> = {
  "deaf-band": "rise band silent vibrating alarm deaf hard of hearing wristband sleep wake",
  "rise-band": "rise band original alarm vibrating wristband deaf",
  "rise-band-white": "rise band white alarm vibrating wristband deaf",
  "rise-band-charger": "rise band charger usb cable power adapter",
  bracelet: "rise band bracelet strap replacement wristband",
  "rise-bracelet-clasp": "rise band bracelet clasp strap replacement",
  "rise-doorbell": "rise band doorbell flashing light visitor deaf",
  "shipping-insurance": "rise band order shipping insurance protection",
  "rise-digital-gift-card": "rise band digital gift card",
};

/** Pages visible to Shopify search (the others are hidden from search on the original store). */
const SEARCHABLE_PAGES: (PageResult & { text: string })[] = [
  { title: "The Deaf-Backed Alarm Band", url: "/pages/podc", text: "the deaf-backed alarm band rise" },
  {
    title: "7 Reasons Why Parents and Partners of Deaf Sleepers Are Switching to Rise Band — And Sleeping Better Too",
    url: "/pages/7-reasons-why-parents-and-partners-of-deaf-sleepers-are-switching-to-rise-band-and-sleeping-better-too",
    text: "7 reasons why parents and partners of deaf sleepers are switching to rise band and sleeping better too",
  },
];

const words = (query: string) =>
  query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

/** Prefix match on every term (Shopify uses `options[prefix]=last`). */
const matches = (haystack: string, terms: string[]) => {
  const tokens = words(haystack);
  return terms.every((term) => tokens.some((token) => token.startsWith(term)));
};

const productText = (p: Product) =>
  [p.title, p.type, (p as Product & { vendor?: string }).vendor ?? "", p.handle, ...p.tags, ...p.variants.map((v) => v.title), DESCRIPTION_KEYWORDS[p.handle] ?? ""].join(" ");

export function searchCatalog(query: string) {
  const terms = words(query);
  if (!terms.length) return { products: [] as Product[], pages: [] as PageResult[] };

  const rank = (p: Product) => {
    const order = RELEVANCE_ORDER.indexOf(p.handle);
    return (matches(p.title, terms) ? 0 : 100) + (order === -1 ? 50 : order);
  };

  const found = products.filter((p) => matches(productText(p), terms)).sort((a, b) => rank(a) - rank(b));
  const pages = SEARCHABLE_PAGES.filter((page) => matches(page.text, terms)).map(({ title, url }) => ({ title, url }));
  return { products: found, pages };
}
