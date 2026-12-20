# RISE — Shopify store rebuild (Next.js + Liquid theme)

**Live demo: https://hydrowellbico-code.github.io/risebands-demo/**

![Home page](docs/home.jpg)

A faithful rebuild of the Shopify store of a vibrating alarm wristband (Shrine / Dawn theme), made for my portfolio, in two versions:

1. **Next.js front end** (`src/` folder) — the store and its sales pages (advertorials / listicles) rebuilt and exported as a static site (the demo above).
2. **Shopify Online Store 2.0 theme** (`shopify-theme/` folder) — the same site converted into an installable Liquid theme (`RISE-1.0.0.zip`), with no third-party app, plus the **email notifications** in Liquid (`shopify-notifications/`).

## What was built

**Next.js site**
- Home: slideshow, featured product with quick add, collection grid, contact form, wave dividers.
- Product pages: media gallery, variant selector, **Kaching-style quantity tiers** (Single / Double / 3-Pack / 4-Pack), Judge.me-style customer reviews loaded from JSON files, tabs, related products.
- Cart drawer with upsells, shipping insurance and a reservation timer; cart page; search (products + pages) with sorting; collections with filters.
- "Mystery Discount" popup, scrolling bar, order tracking, login page.
- **15 sales pages** (GemPages / Replo) rendered from the original HTML, with a React runtime that rewires add-to-cart, bundle offers and deferred media.

**Shopify Liquid theme (OS 2.0)**
- 70 sections: `header`, `ticker-bar`, `slideshow`, `featured-product`, `featured-collection`, `main-product`, `main-collection-product-grid`, `main-cart-items`, `cart-drawer`, `product-reviews`, `facebook-testimonials`, `collapsible-content`, `promo-popup`, `main-track-order`, a `presell-*` series (hero, offer, FAQ, proof, science tabs…) and 15 `adv-*` sections for the advertorials.
- 46 snippets: `card-product`, `price` (strikethrough price + "SAVE xx%" badge), `judgeme-stars`, `quick-add-modal`, `facets`, `pagination`, `section-divider`, `adv-*-pN` fragments (pages split to stay under the 256 KB-per-Liquid-file limit)…
- 46 templates: product (variants `deaf-band`, `doorbell`, `charger`, `gift-card`, `shipping-insurance`…), collection, cart, search, blog, 20 page templates (contact, instructions, order tracking, advertorials) and customer accounts; `builder-bare` layout without header/footer for the listicles.
- Build-free JavaScript (`theme.js` exposing `RiseTheme.addToCart` via the AJAX API + Section Rendering API, `builder-runtime.js`, `section-product.js`…), full `settings_schema.json` (colors, typography, cart, upsells, popup).
- Native quantity tiers (section blocks) + the list of automatic discounts to create, documented in `shopify-theme/README.md`.

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript · CSS · Shopify Liquid · Online Store 2.0 (sections, blocks, JSON templates, Section Rendering API)

## Run locally

```bash
npm ci
npm run dev
```

Media files (`public/cdn/`, `public/data/`) are not versioned on `main` to keep the repository light: they are published with the site on the `gh-pages` branch.

## Demo notes

- Checkout disabled: no purchase is possible and no form sends any data.
- Search runs entirely in the browser.

---

> Rebuilt for portfolio purposes only; the brand and its content belong to their respective owners.
