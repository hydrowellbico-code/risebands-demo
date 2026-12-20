# RISE — Shopify Online Store 2.0 theme

Liquid port of the risebands.com clone (Shrine PRO / Dawn markup and CSS). No build step, no app required:
the cart drawer upsells, shipping insurance toggle, reservation timer, Judge.me star badges, Kaching-style quantity
breaks and the Alia "Mystery Discount" popup are native theme features.

## Theme core (layout, header, footer, cart, home, listings, accounts)

### Install

1. Use the packaged `RISE-1.0.0.zip` (theme folders at the root of the zip) or zip the folder contents yourself
   (`assets/`, `config/`, `layout/`, `locales/`, `sections/`, `snippets/`, `templates/` — not this README).
2. Shopify admin > **Online Store > Themes > Add theme > Upload zip file**, then **Customize**.
3. Create the products, collections and menus below, then fill the image slots listed in *Images to add*
   (content images are blank on purpose to keep the theme small; placeholders show until you pick them).
4. Fonts: Muli (body) and Inter (headings) come from Shopify's font library (**Theme settings > Typography**).
   The icon rows use Google *Material Symbols* (toggle in Typography); the popup loads *DM Sans* from Google Fonts.

### Products and collections

Product handles used by default settings (create them with these handles, or re-pick in the editor):

| Handle | Used by |
| --- | --- |
| `deaf-band` | Home > Featured product (Rise Band, $55, compare-at $75) |
| `rise-band-charger` | Cart drawer upsell "Frequently Bought Together:" (option *Plug type*) |
| `rise-band-white` | Cart drawer upsell "Limited Edition:" (option *Version*, dark style) |
| `shipping-insurance` | Cart drawer > Shipping insurance product ($2.95, not physical, no shipping). Hide it from the online store search/collections if you like. |

| Collection handle | Type | Used by |
| --- | --- | --- |
| `frontpage` (title "Home page") | Manual: deaf-band, rise-doorbell, rise-band-white, rise-band-charger, bracelet, rise-bracelet-clasp | Home "Everything you need" (6 cards, 3 columns) |
| `all` (title "Products") | Automated: all products, sorted A-Z | Cart page "You may also like" (first 4, shipping-insurance hidden) + "View all" |
| `accessories` | Manual: rise-band-charger, bracelet, rise-bracelet-clasp | Optional, listed on /collections |

Filters on collection/search pages come from the **Search & Discovery** app (live store: Availability + Price).

### Menus (Online Store > Navigation)

| Handle | Used by | Links (live store) |
| --- | --- | --- |
| `main-menu` | Header bar + mobile drawer (one dropdown level supported) | Home `/`, Contact Us `/pages/contact`, Track my order `/pages/track-order` (or `/tools/tracking`), Instructions `/pages/instructions`, Best Seller `/products/deaf-band` |
| `footer` | Footer "Quick links" | Privacy Policy, Refund Policy, Terms of Service, Shipping Information (`/policies/...` or the matching pages) |

### Header group / footer group

- **Ticker bar** — scrolling announcement, one *Message* block per text (Proudly Supporting Deaf Charities,
  100-Night Risk-Free Trial, 50,267+ Deaf & HoH Customers), gradient background, speed, size, pause on hover.
- **Header** — logo (Theme settings > Logo, defaults to the bundled `rise-logo.png`), menu, sticky on scroll up,
  search modal, account icon (hidden on mobile like the original), cart icon + count bubble (opens the drawer).
- **Wave divider** (footer group) — the animated navy waves above the footer. *Only show on these templates* = `index`
  (product templates carry their own divider section). Empty = every page.
- **Footer** — Email signup block (Shopify customer form, tag `newsletter`), Menu block (`footer`), optional Text
  block, social icons (Theme settings > Social media), payment icons from **Settings > Payments**
  (`shop.enabled_payment_types`), `© year, RISE`.

### Cart drawer (Theme settings > Cart = Drawer)

Section *Cart drawer* (edit it from any page in the editor):

- Heading `Cart • [count] items`, "Cart reserved for 05:00" timer (duration setting; the end time is kept for the
  browser session so it does not restart on every update), line items with quantity / remove / per-line savings and
  the bundle label (`_bundle` line property or the automatic discount title).
- **Upsell product** blocks (max 4): product, title, style (light / dark), button label. Hidden when the product is
  already in the cart. Variant dropdown updates price and image.
- **Shipping insurance**: pick the product; "Selected by default" adds it as soon as the cart holds another product,
  the toggle adds/removes it (choice remembered for the session), it is removed when the cart is otherwise empty and
  is never shown as a drawer line (it is shown on the cart page). Counted in the bubble like on the live store.
- Subtotal, CHECKOUT (goes straight to checkout), payment icons.

### Mystery Discount popup (Theme settings > Popup + section "Mystery Discount popup")

Full-screen quiz popup (rebuilt from the Alia widget): logo → "You've Got A / Mystery Discount" → *Which sounds like
you?* answer blocks → email step → "Check your inbox!". The email is posted to the **Shopify customer form**
with `contact[tags]` = *Customer tags* + the chosen answer's tag (`quiz-deaf-hoh`, `quiz-hearing-aids`,
`quiz-heavy-sleeper`, `quiz-adhd`, `quiz-gift`, `quiz-skipped`). Create a **Shopify Flow / Shopify Email automation**
on the tag `mystery-discount` to send the actual code. Shown once per browser session after *Delay* seconds
(sessionStorage key `rise-promo-popup-dismissed`); in the editor, select the section to preview it.

### Home page (`templates/index.json`)

Slideshow (desktop only) → Slideshow (mobile only, "Shop Now") → Rich text "Wake up on your own. Every morning." →
Featured product (`deaf-band`: Judge.me stars 4.72 / 1628 reviews, 3 icon rows, Add to cart, "100 Nights Risk-Free
Trial", View full details; thumbnail gallery + zoom modal) → Featured collection "Everything you need" (`frontpage`)
→ Contact form (Shopify contact form) → wave divider (footer group).

### Other templates

- `collection` — banner (title + description) + product grid (4 columns, quick add: "Add to cart" for single-variant
  products, "Choose options" modal otherwise, second image on hover, "SAVE xx%" badge), Shrine filters (dropdowns on
  desktop, accordion drawer on mobile, price slider) and sort. A filter change reloads the page with the new URL.
- `search` — search form, same grid and filters, page/article results as "Page" cards, Email signup.
- `cart` — cart table (quantity, remove, discounts), subtotal, CHECKOUT + accelerated checkout buttons, "You may also
  like" (`all`, swipe slider on mobile), Email signup.
- `list-collections`, `404` (+ Email signup), `password` (own layout).
- `customers/*` (classic customer accounts) — login, register, reset/activate use the look of Shopify's new
  sign-in screen that /account/login shows on the live store (grey page, RISE logo, rounded fields); account, order
  and addresses are Dawn-like. With *new customer accounts* enabled Shopify serves its own pages instead.

### Theme settings

Logo + widths, favicon; colours (text `#13294b`, background 1 `#f9f9f9`, background 2 `#fdf6f0`, accent 1 `#b46f31`,
accent 2 gradient, heading highlight `#6d388b`, regular price colour, wave colour); typography (Muli / Inter, scales);
page width; button / input / pill radii; card radius, shadow, badge radius; cart type (drawer / page); Judge.me default
rating and count (used when a product has no `reviews.rating` / `reviews.rating_count` metafields); popup on/off;
social links; custom CSS.

### Images to add (all optional — placeholders or bundled defaults show until set)

| Where | Setting | Original file (in `public/cdn/shop/files/`) |
| --- | --- | --- |
| Home > Slideshow (desktop only) > Slide | Desktop image / Mobile image | `Home_page_desktop_9.jpg` (2160x800) / `Home_page_mobile_8.jpg` (1200x1600) |
| Home > Slideshow (mobile only) > Slide | Desktop image / Mobile image | same two files |
| Header | Theme settings > Logo | `LOGO_RISE.png` (bundled as `assets/rise-logo.png`, used when blank) |
| Cart drawer | Shipping insurance > Icon | `RISE_14.webp` (bundled as `assets/shipping-insurance.webp`) |
| Popup | Logo / Image | bundled `popup-logo.webp` / `popup-image.webp` |
| Customer login | Logo | `Checkout_trust_8_200x60@2x.jpg` (bundled as `assets/rise-login-logo.jpg`) |
| Products | product media | from the products themselves |

### Developer contracts (core)

- `window.RiseTheme` (`assets/theme.js`): `addToCart(items, {openDrawer = true})` with `items = [{id, quantity,
  properties}]` → `/cart/add.js` + Section Rendering API (`cart-drawer`, `cart-icon-bubble`) + opens the drawer;
  `refreshCart()`, `changeLine(key, qty)`, `getCart()`, `openDrawer()`, `closeDrawer()`, `formatMoney(cents[, format])`,
  `setInsurance(bool)`. Event `rise:cart-updated` (detail = cart) after every change.
- Any `<form data-product-form>` with `name="id"` (+ `quantity`, `properties[...]`) is submitted through `addToCart`;
  `[data-form-error]` inside it receives API errors; the submit button gets `.loading` + its spinner.
- Snippets: `price` (product / variant, "From", compare-at, `show_badges` → "SAVE xx%" rounded down + Sold out),
  `card-product` (`card_product`, `quick_add`, `show_secondary_image`, `show_badge`, `lazy_load`, `section_id`),
  `quick-add-modal`, `icon` (`icon:` name, `class:`), `section-divider` (`id`, `shape_color`, `background_color`,
  `top_padding`, `bottom_padding`, `flip`), `judgeme-stars` (`product`, `rating`, `count`, `text`, `hide_text`),
  `facets`, `pagination`, `cart-icon-bubble`, `meta-tags`, `theme-styles`.
- Custom elements in theme.js: `cart-drawer`, `countdown-timer`, `cart-items`, `quick-add-modal`, `sticky-header`,
  `header-drawer`, `details-modal`, `media-gallery` (`[data-gallery-viewer]`, `[data-thumb-index]`,
  `[data-thumbs-step]`), `product-modal` (opened by `[data-media-modal-open=id][data-media-index]`),
  `facet-filters-form`, `price-range`, `scroll-to-top`, `promo-popup`; mobile sliders via
  `[data-slider] [data-slider-list] [data-slider-step=±1]`.
- Validation: `python scripts/check-theme.py shopify-theme` (JSON parse, Liquid tag balance, schema label length /
  url defaults / range steps, 256 KB limit, missing snippets/sections).

## Product & content templates (TEMPLATES agent)

### Product templates — assign in *Products > [product] > Theme template*

| Product (handle) | Template | Notes |
| --- | --- | --- |
| Original Rise Alarm Band (`rise-band`) | `product` (default) | Quantity breaks Single / Double / 3-Pack / 4-Pack, review slider, 2 tabs |
| Rise Band - Silent Vibrating Alarm for Deaf & HoH (`deaf-band`) | `product.deaf-band` | + Truemed line, video slider, sizing popup, 3 tabs, FAQ rows |
| Rise Band - White (`rise-band-white`) | `product.white` | Same layout, its own bars (Single / Double / 4-Pack) |
| Rise Doorbell (`rise-doorbell`) | `product.doorbell` | Bars drive the hidden **Pack Size** option (no discount, the tiers are variants) |
| Rise Bracelet (`bracelet`) | `product.simple` | Price + Shop Pay installments + pills, related products |
| Rise Bracelet (Clasp) (`rise-bracelet-clasp`) | `product.clasp` | = simple, its own reviews |
| Rise Band Charger (`rise-band-charger`) | `product.charger` | = simple without the check-list |
| Shipping Insurance (`shipping-insurance`) | `product.shipping-insurance` | = simple, single variant (no picker) |
| RISE Digital Gift Card (`rise-digital-gift-card`, gift card product) | `product.gift-card` | Denomination pills, no bars / reviews. The e-mailed card page is `templates/gift_card.liquid` |

All product templates end with the wave divider (`section-divider`, CORE) and contain a **Reviews (Judge.me look)** section
with that product's 10 latest reviews copied as blocks.

### Sections added

| Section | Used by | What it is |
| --- | --- | --- |
| `main-product` | all product templates, `page.podc` | Gallery slider + thumbnails, and blocks: Judge.me star badge, title, text, price (CORE `price` snippet, SAVE xx% badge), Shop Pay installments (`form \| payment_terms`), text with Material icons, variant pills, **quantity breaks** + **quantity break** bars, buy buttons (add to cart through `RiseTheme.addToCart`), review slider, icons with text, collapsible tabs, sizing popup, video slider, HSA/FSA (Truemed) line, custom liquid, app blocks. Section setting **Product** lets it run on a page (podc offer). |
| `image-with-text` | product templates, podc | Image **or** looping video + heading / text / button blocks |
| `facebook-testimonials` | product templates | Facebook-post cards (3 columns desktop, slider on mobile) |
| `collapsible-content` | product templates | FAQ accordion |
| `icon-bar` | product templates | "Get in touch with our team" cards |
| `product-reviews` | product templates, podc | Static Judge.me widget look (summary, histogram, masonry cards, read more, sort, load more). Paste the real Judge.me widget in *Custom widget* to replace it. |
| `related-products` | simple / clasp / charger / insurance | Shopify product recommendations, CORE `card-product` |
| `main-page`, `contact-form-main`, `page-rich-text`, `collapsible-videos` | pages | Page content, contact form, rich text with heading / caption / text / button blocks, instruction video rows |
| `presell-hero`, `presell-divider`, `presell-proof-strip`, `presell-proof-photos`, `presell-science-tabs`, `presell-benefits`, `presell-stages`, `presell-offer`, `presell-faq`, `presell-trust-note` | `page.podc` | The presell ("The Deaf-Backed Alarm Band") page |
| `main-track-order` | `page.track-order` | Track123 look-alike order lookup |
| `main-blog`, `main-article` | `blog`, `article` | News blog + post |

Assets: `section-main-product.css`, `section-judgeme.css`, `section-track-order.css`, `section-main-blog.css`,
`section-product.js` (gallery, pills, quantity breaks, add to cart, popup, video slider), `section-slider.js` (splide-like
sliders), `section-reviews.js`, `section-pages.js` (tabs, photo strip, video rows, tracking form). Snippets: `product-jdgm-stars`,
`fb-post-icons`. Icons use Google **Material Symbols** (theme setting *Material Symbols*, CORE) — type the icon name
(`alarm`, `verified_user`, `check_circle`…) in the block.

### Quantity breaks (Kaching replacement) — create these automatic discounts

The bars only **display** bundle prices and add the right quantity (each line gets the hidden property `_bundle: <bar title>`).
The price drop itself must exist in *Discounts*:

*Discounts > Create discount > Amount off products > Automatic discount*, applies to **Original Rise Alarm Band, Rise Band - Silent
Vibrating Alarm for Deaf & HoH, Rise Band - White** (all variants), *Amount off each eligible item*, no combinations:

| Name | Minimum quantity of items | Amount off each item | Result (Regular $55, compare-at $75) |
| --- | --- | --- | --- |
| Rise Band — Double | 2 | $15.50 | 2 × $39.50 = **$79** (SAVE $71) |
| Rise Band — 3-Pack | 3 | $22.00 | 3 × $33.00 = **$99** (SAVE $126) |
| Rise Band — 4-Pack | 4 | $25.25 | 4 × $29.75 = **$119** (SAVE $181) |

Single stays at **$55** (compare-at $75 → SAVE $20). Shopify applies the best qualifying automatic discount, so a 4-item cart gets
only the 4-Pack discount. Waterproof (IP65) variants ($62) get the same amount off per item, exactly like the bars compute it.
Rise Band - White has no 3-Pack bar on the live store (bars Single / Double / 4-Pack): the same discounts work.

**Doorbell**: nothing to create — Single / Double / 3-Pack are values of the **Pack Size** option (Single $49 / $79, Double $79 / $158,
3-Pack $99 / $237). The bars pick the variant; the Pack Size pills are hidden by the variant picker setting *Options to hide*.

Block settings to know: *Quantity breaks > Option driven by the bars* (`Pack Size` on the doorbell), *Quantity break > Quantity,
Discount (amount / percentage / fixed bundle price), Label* (`SAVE {saved_total}` or `{saved_percent}`), *Badge*, *Selected by default*.

### Metafields

| Definition | Type | Used for |
| --- | --- | --- |
| `reviews.rating` (product) | Rating (scale 1–5) | Star badge + reviews summary (fallback: block / section settings) |
| `reviews.rating_count` (product) | Integer | Review count |

Judge.me fills both when *Settings > Integrations > Shopify metafields* is on. Live values: rise-band / deaf-band / white 4.72 (1628),
doorbell 4.85 (33), charger 4.55 (44), insurance 4.58 (85), bracelet 5.0 (5), clasp 5.0 (2).

### Pages — create in *Online Store > Pages* and pick the template

| Page (handle) | Template | Content |
| --- | --- | --- |
| Contact (`contact`) | `page.contact` | Contact form (Name, Email, Phone, Comment) — messages go to the store e-mail |
| Instructions (`instructions`) | `page.instructions` | Title, 4 video rows (upload the videos below), "Basic Information", contact form, details |
| The Deaf-Backed Alarm Band (`podc`) | `page.podc` | Presell page; the offer uses `main-product` with Product = `deaf-band` (#offer anchor) |
| Track your order (`track-order`) | `page.track-order` | See below |
| Privacy Policy, Terms of Service, Shipping Information, Refund Policy, Your Privacy Choices | `page` (default) | Paste the text from `src/data/pages.json` (keys `privacy-policy`, `terms-of-service`, `shipping-information`, `refund-policy`, `data-sharing-opt-out`) |

**Order tracking**: the live store uses the Track123 app proxy (`/tools/tracking`). `page.track-order` reproduces its look: tabs
*Order Number* (order number + e-mail/phone) and *Tracking Number*, required-field errors, and a "You may also like..." row from the
collection `track-my-order-collection` (Rise Band - White, Rise Bracelet, Rise Band Charger, Rise Bracelet (Clasp)). Without the app
the form shows the message "Could not find order…". With Track123 installed, set *On submit = Send to the Track123 app page*
(path `/apps/track123`, or the proxy path you configured, e.g. `/tools/tracking`) — or simply point the menu link to the app page.

**Blog**: `blog` / `article` templates for the `news` blog (empty on the live store).

### Apps replaced or still needed

- **Kaching Bundles** → native *Quantity breaks* blocks (above). Uninstall the app if present to avoid double bars.
- **Judge.me** → static look-alike; install Judge.me and add its app block (main-product accepts `@app`) / paste its widget in
  *Reviews > Custom widget* for live reviews. Review photos below are optional uploads.
- **Track123** → see Order tracking.
- **Truemed** (HSA/FSA line on deaf-band) → static line; set *Link* to the Truemed qualification page.
- **Shop Pay Installments** → native (`payment_terms`), shown when enabled in *Settings > Payments*.

### Images and videos to upload

Every content image / video setting is blank on purpose (theme stays small). Upload the files in *Content > Files*, then pick them
in the theme editor (videos: *Video* settings accept Shopify-hosted videos). Product media goes to the product itself.

<details><summary><code>product.json</code> (34)</summary>

| Where (theme editor) | File (in `risebands-clone/`) |
| --- | --- |
| Product information > Quantity break "Single" > Image | `public/cdn/shop/files/Kaching-Bundles-RISE_4.jpg` |
| Product information > Quantity break "Double" > Image | `public/cdn/shop/files/Kaching-Bundles-RISE_1.png` |
| Product information > Quantity break "3-Pack" > Image | `public/cdn/shop/files/Kaching-Bundles-Untitled_design_7.jpg` |
| Product information > Quantity break "4-Pack" > Image | `public/cdn/shop/files/Kaching-Bundles-Kaching-Bundles-RISE_3.jpg` |
| Product information > Review slider > Review 1 image | `public/cdn/shop/files/couple.png` |
| Product information > Review slider > Review 2 image | `public/cdn/shop/files/pill_fiend.png` |
| Product information > Review slider > Review 3 image | `public/cdn/shop/files/solo_dude.png` |
| Product information > Icons with text > Image 1 | `public/cdn/shop/files/medal_1.webp` |
| Product information > Icons with text > Image 2 | `public/cdn/shop/files/rating_1_2_c5a1d267-205e-4738-94fd-da8c25a7c433.webp` |
| Product information > Icons with text > Image 3 | `public/cdn/shop/files/global-distribution_0482ca02-fba9-4d86-93e8-f9335a0ed786.png` |
| Image with text 1 > Video | `public/cdn/shop/videos/c/vp/0a4acb0d57294360a90023f45de428fc/0a4acb0d57294360a90023f45de428fc.HD-720p-4.5Mbps-59886218.mp4` |
| Image with text 2 > Image | `public/cdn/shop/files/WE_CREATE_BETTER_ALARMS_700_x_900_pik_3.png` |
| Facebook testimonials > Post 1 > Profile picture | `public/cdn/shop/files/male-32-years-old-v0-xlygmv9y9qub1.png` |
| Facebook testimonials > Post 2 > Profile picture | `public/cdn/shop/files/daniel.png` |
| Facebook testimonials > Post 3 > Profile picture | `public/cdn/shop/files/maddy.png` |
| Image with text 3 > Image | `public/cdn/shop/files/Izdelek_brez_naslova_6.png` |
| Image with text 4 > Video | `public/cdn/shop/videos/c/vp/5c2b429a8a584077ba2032b79129516d/5c2b429a8a584077ba2032b79129516d.HD-720p-4.5Mbps-59886328.mp4` |
| Icon bar > Icon 1 image | `public/cdn/shop/files/email.png` |
| Reviews > Review 1 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1792885012__1792884972709-image__original.jpg` |
| Reviews > Review 2 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1787094835__1787094941228-17870949188209111069755387__original.jpg` |
| Reviews > Review 3 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1781227751__1781227742775-riseband__original.jpg` |
| Reviews > Review 3 (Client vérifié) > Photo 2 | `public/cdn/ext/judgeme-reviews/1781228228__1781228226309-risebandcharger__original.jpg` |
| Reviews > Review 4 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1779956234__1779956225470-image__original.jpg` |
| Reviews > Review 5 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1774130145__1774130099671-image__original.jpg` |
| Reviews > Review 6 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1774123015__1774123013657-image__original.jpg` |
| Reviews > Review 7 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1773494640__1773494630341-image__original.jpg` |
| Reviews > Review 8 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1772739619__1772739613220-image__original.jpg` |
| Reviews > Review 9 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1772224076__1772224069331-1000027720__original.jpg` |
| Reviews > Review 10 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1772212411__1772212405519-image__original.jpg` |
| Product media (upload to the product) | `public/cdn/shop/files/Main_product_pic.jpg` |
| Product media (upload to the product) | `public/cdn/shop/files/benefits_1.jpg` |
| Product media (upload to the product) | `public/cdn/shop/files/stats_1.jpg` |
| Product media (upload to the product) | `public/cdn/shop/files/4_2.jpg` |
| Product media (upload to the product) | `public/cdn/shop/files/SOCIALPROOF_8bb95b57-fa91-4a83-b398-b66154bd4d4e.webp` |

</details>

<details><summary><code>product.deaf-band.json</code> (36)</summary>

| Where (theme editor) | File (in `risebands-clone/`) |
| --- | --- |
| Product information > Quantity break "Single" > Image | `public/cdn/shop/files/Kaching-Bundles-RISE_4.jpg` |
| Product information > Quantity break "Double" > Image | `public/cdn/shop/files/Kaching-Bundles-RISE_1.png` |
| Product information > Quantity break "3-Pack" > Image | `public/cdn/shop/files/Kaching-Bundles-Untitled_design_7.jpg` |
| Product information > Quantity break "4-Pack" > Image | `public/cdn/shop/files/Kaching-Bundles-Kaching-Bundles-RISE_3.jpg` |
| Product information > Video slider > Video 1 | `public/cdn/shop/videos/c/vp/97dc2c5a1f684622918e22cae9f7a6aa/97dc2c5a1f684622918e22cae9f7a6aa.HD-1080p-7.2Mbps-67166143.mp4` |
| Product information > Video slider > Video 2 | `public/cdn/shop/videos/c/vp/ce475d29591c4fbebe6918bf0f4cf833/ce475d29591c4fbebe6918bf0f4cf833.HD-1080p-3.3Mbps-67169875.mp4` |
| Product information > Video slider > Video 3 | `public/cdn/shop/videos/c/vp/9fa692f8c2854361a066194f2316c75d/9fa692f8c2854361a066194f2316c75d.HD-1080p-3.3Mbps-67170910.mp4` |
| Product information > Video slider > Video 4 | `public/cdn/shop/videos/c/vp/a63a1965ec114dd894cb54d6ff7323e1/a63a1965ec114dd894cb54d6ff7323e1.HD-1080p-7.2Mbps-67173633.mp4` |
| Product information > Icons with text > Image 1 | `public/cdn/shop/files/medal_1.webp` |
| Product information > Icons with text > Image 2 | `public/cdn/shop/files/rating_1_2_c5a1d267-205e-4738-94fd-da8c25a7c433.webp` |
| Product information > Icons with text > Image 3 | `public/cdn/shop/files/fast_7ea18f39-8bb0-494e-84c5-3210c4bce4df.webp` |
| Image with text 1 > Video | `public/cdn/shop/videos/c/vp/0a4acb0d57294360a90023f45de428fc/0a4acb0d57294360a90023f45de428fc.HD-720p-4.5Mbps-59886218.mp4` |
| Image with text 2 > Image | `public/cdn/shop/files/UPDATED_RISE_3.jpg` |
| Facebook testimonials > Post 1 > Profile picture | `public/cdn/shop/files/male-32-years-old-v0-xlygmv9y9qub1.png` |
| Facebook testimonials > Post 2 > Profile picture | `public/cdn/shop/files/daniel.png` |
| Facebook testimonials > Post 3 > Profile picture | `public/cdn/shop/files/maddy.png` |
| Image with text 3 > Image | `public/cdn/shop/files/Izdelek_brez_naslova_6.png` |
| Image with text 4 > Video | `public/cdn/shop/videos/c/vp/5c2b429a8a584077ba2032b79129516d/5c2b429a8a584077ba2032b79129516d.HD-720p-4.5Mbps-59886328.mp4` |
| Icon bar > Icon 1 image | `public/cdn/shop/files/email.png` |
| Reviews > Review 1 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1792885012__1792884972709-image__original.jpg` |
| Reviews > Review 2 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1787094835__1787094941228-17870949188209111069755387__original.jpg` |
| Reviews > Review 3 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1781227751__1781227742775-riseband__original.jpg` |
| Reviews > Review 3 (Client vérifié) > Photo 2 | `public/cdn/ext/judgeme-reviews/1781228228__1781228226309-risebandcharger__original.jpg` |
| Reviews > Review 4 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1779956234__1779956225470-image__original.jpg` |
| Reviews > Review 5 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1774130145__1774130099671-image__original.jpg` |
| Reviews > Review 6 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1774123015__1774123013657-image__original.jpg` |
| Reviews > Review 7 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1773494640__1773494630341-image__original.jpg` |
| Reviews > Review 8 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1772739619__1772739613220-image__original.jpg` |
| Reviews > Review 9 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1772224076__1772224069331-1000027720__original.jpg` |
| Reviews > Review 10 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1772212411__1772212405519-image__original.jpg` |
| Product media (upload to the product) | `public/cdn/shop/files/Main_product_pic_ba0a0064-65ec-477e-b8ab-38edbb648fe1.jpg` |
| Product media (upload to the product) | `public/cdn/shop/files/benefits_1_e0bbefb3-dc17-4a86-9187-4ee803da3f9f.jpg` |
| Product media (upload to the product) | `public/cdn/shop/files/stats_1_1.jpg` |
| Product media (upload to the product) | `public/cdn/shop/files/4_IMPROVED_2.jpg` |
| Product media (upload to the product) | `public/cdn/shop/files/4_1_15e1bf2e-d918-4cc3-898e-888c78d06fbc.jpg` |
| Product media (upload to the product) | `public/cdn/shop/files/SOCIALPROOF.webp` |

</details>

<details><summary><code>product.white.json</code> (34)</summary>

| Where (theme editor) | File (in `risebands-clone/`) |
| --- | --- |
| Product information > Quantity break "Single" > Image | `public/cdn/shop/files/Kaching-Bundles-Deaf_pic_1_4.jpg` |
| Product information > Quantity break "Double" > Image | `public/cdn/shop/files/Kaching-Bundles-Deaf_pic_1_1.jpg` |
| Product information > Quantity break "4-Pack" > Image | `public/cdn/shop/files/Kaching-Bundles-Deaf_pic_1_2_935d9975-52eb-46d8-b784-4a420cba7b08.jpg` |
| Product information > Video slider > Video 1 | `public/cdn/shop/videos/c/vp/97dc2c5a1f684622918e22cae9f7a6aa/97dc2c5a1f684622918e22cae9f7a6aa.HD-1080p-7.2Mbps-67166143.mp4` |
| Product information > Video slider > Video 2 | `public/cdn/shop/videos/c/vp/ce475d29591c4fbebe6918bf0f4cf833/ce475d29591c4fbebe6918bf0f4cf833.HD-1080p-3.3Mbps-67169875.mp4` |
| Product information > Video slider > Video 3 | `public/cdn/shop/videos/c/vp/9fa692f8c2854361a066194f2316c75d/9fa692f8c2854361a066194f2316c75d.HD-1080p-3.3Mbps-67170910.mp4` |
| Product information > Video slider > Video 4 | `public/cdn/shop/videos/c/vp/a63a1965ec114dd894cb54d6ff7323e1/a63a1965ec114dd894cb54d6ff7323e1.HD-1080p-7.2Mbps-67173633.mp4` |
| Product information > Icons with text > Image 1 | `public/cdn/shop/files/medal_1.webp` |
| Product information > Icons with text > Image 2 | `public/cdn/shop/files/rating_1_2_c5a1d267-205e-4738-94fd-da8c25a7c433.webp` |
| Product information > Icons with text > Image 3 | `public/cdn/shop/files/fast_7ea18f39-8bb0-494e-84c5-3210c4bce4df.webp` |
| Image with text 1 > Video | `public/cdn/shop/videos/c/vp/0a4acb0d57294360a90023f45de428fc/0a4acb0d57294360a90023f45de428fc.HD-720p-4.5Mbps-59886218.mp4` |
| Image with text 2 > Image | `public/cdn/shop/files/UPDATED_RISE_3.jpg` |
| Facebook testimonials > Post 1 > Profile picture | `public/cdn/shop/files/male-32-years-old-v0-xlygmv9y9qub1.png` |
| Facebook testimonials > Post 2 > Profile picture | `public/cdn/shop/files/daniel.png` |
| Facebook testimonials > Post 3 > Profile picture | `public/cdn/shop/files/maddy.png` |
| Image with text 3 > Image | `public/cdn/shop/files/Izdelek_brez_naslova_6.png` |
| Image with text 4 > Video | `public/cdn/shop/videos/c/vp/5c2b429a8a584077ba2032b79129516d/5c2b429a8a584077ba2032b79129516d.HD-720p-4.5Mbps-59886328.mp4` |
| Icon bar > Icon 1 image | `public/cdn/shop/files/email.png` |
| Reviews > Review 1 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1792885012__1792884972709-image__original.jpg` |
| Reviews > Review 2 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1787094835__1787094941228-17870949188209111069755387__original.jpg` |
| Reviews > Review 3 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1781227751__1781227742775-riseband__original.jpg` |
| Reviews > Review 3 (Client vérifié) > Photo 2 | `public/cdn/ext/judgeme-reviews/1781228228__1781228226309-risebandcharger__original.jpg` |
| Reviews > Review 4 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1779956234__1779956225470-image__original.jpg` |
| Reviews > Review 5 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1774130145__1774130099671-image__original.jpg` |
| Reviews > Review 6 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1774123015__1774123013657-image__original.jpg` |
| Reviews > Review 7 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1773494640__1773494630341-image__original.jpg` |
| Reviews > Review 8 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1772739619__1772739613220-image__original.jpg` |
| Reviews > Review 9 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1772224076__1772224069331-1000027720__original.jpg` |
| Reviews > Review 10 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1772212411__1772212405519-image__original.jpg` |
| Product media (upload to the product) | `public/cdn/shop/files/RISEoriginalproductimages_3.png` |
| Product media (upload to the product) | `public/cdn/shop/files/RISEoriginalproductimages_4.png` |
| Product media (upload to the product) | `public/cdn/shop/files/stats_1.jpg` |
| Product media (upload to the product) | `public/cdn/shop/files/4.png` |
| Product media (upload to the product) | `public/cdn/shop/files/SOCIALPROOF_8bf6f125-75b6-4cc9-ac4d-065f5d0d288a.webp` |

</details>

<details><summary><code>product.doorbell.json</code> (22)</summary>

| Where (theme editor) | File (in `risebands-clone/`) |
| --- | --- |
| Product information > Quantity break "Single" > Image | `public/cdn/shop/files/Kaching-Bundles-Screenshot_2026-02-28_223330.png` |
| Product information > Quantity break "Double" > Image | `public/cdn/shop/files/Kaching-Bundles-Screenshot_2026-02-28_223341.png` |
| Product information > Quantity break "3-Pack" > Image | `public/cdn/shop/files/Kaching-Bundles-Screenshot_2026-02-28_223249.png` |
| Product information > Icons with text > Image 1 | `public/cdn/shop/files/shield.webp` |
| Product information > Icons with text > Image 2 | `public/cdn/shop/files/i-love-you.webp` |
| Product information > Icons with text > Image 3 | `public/cdn/shop/files/global-distribution_0482ca02-fba9-4d86-93e8-f9335a0ed786.png` |
| Image with text 1 > Video | `public/cdn/shop/videos/c/vp/fc4919d3b0614ea589137d0b1e689bc8/fc4919d3b0614ea589137d0b1e689bc8.HD-1080p-7.2Mbps-76885575.mp4` |
| Image with text 2 > Image | `public/cdn/shop/files/Doorbell_Product_Images_21.jpg` |
| Facebook testimonials > Post 1 > Profile picture | `public/cdn/shop/files/solo_dude.png` |
| Facebook testimonials > Post 2 > Profile picture | `public/cdn/shop/files/couple.png` |
| Facebook testimonials > Post 3 > Profile picture | `public/cdn/shop/files/pill_fiend.png` |
| Image with text 3 > Image | `public/cdn/shop/files/Doorbell_Product_Images_17.jpg` |
| Icon bar > Icon 1 image | `public/cdn/shop/files/email.png` |
| Reviews > Review 1 (Client vérifié) > Photo 1 | `public/cdn/judgeme/1773513900__1773513899428-img_5197__original.JPG` |
| Reviews > Review 2 (Client vérifié) > Photo 1 | `public/cdn/judgeme/1773513987__1773513986197-img_5191__original.JPG` |
| Reviews > Review 3 (Client vérifié) > Photo 1 | `public/cdn/judgeme/1773513948__1773513944932-img_5185__original.JPG` |
| Product media (upload to the product) | `public/cdn/shop/files/1_f73f928d-a406-4615-bcd9-033c3cf01c30.webp` |
| Product media (upload to the product) | `public/cdn/shop/files/2_e4513cdf-4b45-4cb1-814f-6849a537697a.webp` |
| Product media (upload to the product) | `public/cdn/shop/files/3_9d5691eb-66a2-4292-af7c-698214592ac8.webp` |
| Product media (upload to the product) | `public/cdn/shop/files/4_67fe81db-697a-44fe-a365-dd6c529c0dd3.webp` |
| Product media (upload to the product) | `public/cdn/shop/files/5_0cc93e5d-5fc2-4db5-82ab-0c363be5b3ac.webp` |
| Product media (upload to the product) | `public/cdn/shop/files/6.webp` |

</details>

<details><summary><code>product.simple.json</code> (3)</summary>

| Where (theme editor) | File (in `risebands-clone/`) |
| --- | --- |
| Icon bar > Icon 1 image | `public/cdn/shop/files/email.png` |
| Product media (upload to the product) | `public/cdn/shop/files/2_51703d7b-8fad-4f9f-b398-99721df99187.jpg` |
| Product media (upload to the product) | `public/cdn/shop/files/1_a29cb268-bc57-4188-a1ff-3ee6b3b8ab7b.jpg` |

</details>

<details><summary><code>product.clasp.json</code> (3)</summary>

| Where (theme editor) | File (in `risebands-clone/`) |
| --- | --- |
| Icon bar > Icon 1 image | `public/cdn/shop/files/email.png` |
| Product media (upload to the product) | `public/cdn/shop/files/BLACK_STRAP.png` |
| Product media (upload to the product) | `public/cdn/shop/files/WHITE_STRAP_5bcbe6dd-7ddb-480c-968b-211d4349d790.png` |

</details>

<details><summary><code>product.charger.json</code> (3)</summary>

| Where (theme editor) | File (in `risebands-clone/`) |
| --- | --- |
| Icon bar > Icon 1 image | `public/cdn/shop/files/email.png` |
| Reviews > Review 1 (Client vérifié) > Photo 1 | `public/cdn/judgeme/1773527226__1773527221919-20260314_182403__original.jpg` |
| Product media (upload to the product) | `public/cdn/shop/files/Untitleddesign_63.png` |

</details>

<details><summary><code>product.shipping-insurance.json</code> (4)</summary>

| Where (theme editor) | File (in `risebands-clone/`) |
| --- | --- |
| Icon bar > Icon 1 image | `public/cdn/shop/files/email.png` |
| Reviews > Review 1 (Client vérifié) > Photo 1 | `public/cdn/judgeme/1772116216__1772116213278-image__original.jpg` |
| Reviews > Review 2 (Karl F Lechtenberg) > Photo 1 | `public/cdn/judgeme/1762388392__1762388381309-image__original.jpg` |
| Product media (upload to the product) | `public/cdn/shop/files/RISE_14.webp` |

</details>

<details><summary><code>product.gift-card.json</code> (15)</summary>

| Where (theme editor) | File (in `risebands-clone/`) |
| --- | --- |
| Product information > Review slider > Review 1 image | `public/cdn/shop/files/couple.png` |
| Product information > Review slider > Review 2 image | `public/cdn/shop/files/pill_fiend.png` |
| Product information > Review slider > Review 3 image | `public/cdn/shop/files/solo_dude.png` |
| Product information > Icons with text > Image 1 | `public/cdn/shop/files/medal_1.webp` |
| Product information > Icons with text > Image 2 | `public/cdn/shop/files/rating_1_2_c5a1d267-205e-4738-94fd-da8c25a7c433.webp` |
| Product information > Icons with text > Image 3 | `public/cdn/shop/files/global-distribution_0482ca02-fba9-4d86-93e8-f9335a0ed786.png` |
| Image with text 1 > Video | `public/cdn/shop/videos/c/vp/0a4acb0d57294360a90023f45de428fc/0a4acb0d57294360a90023f45de428fc.HD-720p-4.5Mbps-59886218.mp4` |
| Image with text 2 > Image | `public/cdn/shop/files/WE_CREATE_BETTER_ALARMS_700_x_900_pik_3.png` |
| Facebook testimonials > Post 1 > Profile picture | `public/cdn/shop/files/male-32-years-old-v0-xlygmv9y9qub1.png` |
| Facebook testimonials > Post 2 > Profile picture | `public/cdn/shop/files/daniel.png` |
| Facebook testimonials > Post 3 > Profile picture | `public/cdn/shop/files/maddy.png` |
| Image with text 3 > Image | `public/cdn/shop/files/Izdelek_brez_naslova_6.png` |
| Image with text 4 > Video | `public/cdn/shop/videos/c/vp/5c2b429a8a584077ba2032b79129516d/5c2b429a8a584077ba2032b79129516d.HD-720p-4.5Mbps-59886328.mp4` |
| Icon bar > Icon 1 image | `public/cdn/shop/files/email.png` |
| Product media (upload to the product) | `public/cdn/shop/files/Group2085666979.png` |

</details>

<details><summary><code>page.podc.json</code> (30)</summary>

| Where (theme editor) | File (in `risebands-clone/`) |
| --- | --- |
| Presell hero > Image | `public/cdn/shop/files/hf_20260805_072659_05ac5c38-1040-49fb-9ee3-84a4f30d4c7a.png` |
| Presell photo reviews > Testimonial 1 > Photo | `public/cdn/shop/files/3_588be158-66b6-45ef-9ae2-30f24624f0d9.webp` |
| Presell photo reviews > Testimonial 2 > Photo | `public/cdn/shop/files/2_39b876ba-905d-4e9d-aa3b-5bf0d36c2637.webp` |
| Presell photo reviews > Testimonial 3 > Photo | `public/cdn/shop/files/4_12407b61-f6f0-4e00-a78a-5d43678b4d66.webp` |
| Presell tabs > Tab "Cause" > Image | `public/cdn/shop/files/1_658770f9-4acb-4c15-9874-ce8ab38b960f_430x-modified.png` |
| Presell tabs > Tab "Solution" > Image | `public/cdn/shop/files/output-onlinegiftools.gif` |
| Presell tabs > Tab "Results" > Image | `public/cdn/shop/files/xyc_430x-modified.png` |
| Presell benefits > Benefit 1 > Icon image | `public/cdn/shop/files/mute-button.svg` |
| Presell benefits > Benefit 2 > Icon image | `public/cdn/shop/files/high-quality.svg` |
| Presell benefits > Benefit 3 > Icon image | `public/cdn/shop/files/increase.svg` |
| Presell benefits > Benefit 4 > Icon image | `public/cdn/shop/files/goals.svg` |
| Product information > Quantity break "Single" > Image | `public/cdn/shop/files/Kaching-Bundles-RISE_4.jpg` |
| Product information > Quantity break "Double" > Image | `public/cdn/shop/files/Kaching-Bundles-RISE_1.png` |
| Product information > Quantity break "3-Pack" > Image | `public/cdn/shop/files/Kaching-Bundles-Untitled_design_7.jpg` |
| Product information > Quantity break "4-Pack" > Image | `public/cdn/shop/files/Kaching-Bundles-Kaching-Bundles-RISE_3.jpg` |
| Product information > Review slider > Review 1 image | `public/cdn/shop/files/imgi_1_a20fcd01-8eff-4423-b1b5-da6737071023.webp` |
| Product information > Review slider > Review 2 image | `public/cdn/shop/files/gempages_589645091023356818-d9edc4f4-0f08-4ebc-ac4c-2c19054cf75f.png` |
| Product information > Review slider > Review 3 image | `public/cdn/shop/files/c7d7ce7e-cdcf-4e21-9f08-f0e973be3812.png` |
| Image with text > Image | `public/cdn/shop/files/UPDATED_RISE_3.jpg` |
| Reviews > Review 1 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1792885012__1792884972709-image__original.jpg` |
| Reviews > Review 2 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1787094835__1787094941228-17870949188209111069755387__original.jpg` |
| Reviews > Review 3 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1781227751__1781227742775-riseband__original.jpg` |
| Reviews > Review 3 (Client vérifié) > Photo 2 | `public/cdn/ext/judgeme-reviews/1781228228__1781228226309-risebandcharger__original.jpg` |
| Reviews > Review 4 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1779956234__1779956225470-image__original.jpg` |
| Reviews > Review 5 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1774130145__1774130099671-image__original.jpg` |
| Reviews > Review 6 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1774123015__1774123013657-image__original.jpg` |
| Reviews > Review 7 (Anonymous) > Photo 1 | `public/cdn/ext/judgeme-reviews/1773494640__1773494630341-image__original.jpg` |
| Reviews > Review 8 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1772739619__1772739613220-image__original.jpg` |
| Reviews > Review 9 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1772224076__1772224069331-1000027720__original.jpg` |
| Reviews > Review 10 (Client vérifié) > Photo 1 | `public/cdn/ext/judgeme-reviews/1772212411__1772212405519-image__original.jpg` |

</details>

<details><summary><code>page.instructions.json</code> (4)</summary>

| Where (theme editor) | File (in `risebands-clone/`) |
| --- | --- |
| Collapsible videos > TIME AND DATE SETUP > Video | `public/cdn/shop/videos/c/vp/2b82f95dd3b74bc08ec4f77242535def/2b82f95dd3b74bc08ec4f77242535def.HD-1080p-2.5Mbps-66535270.mp4` |
| Collapsible videos > ALARM SETUP > Video | `public/cdn/shop/videos/c/vp/152e1421e4aa491ca8e0cb918035872c/152e1421e4aa491ca8e0cb918035872c.HD-1080p-2.5Mbps-66547379.mp4` |
| Collapsible videos > TIMER SETUP > Video | `public/cdn/shop/videos/c/vp/07c7bef66479430282c94d371a73af83/07c7bef66479430282c94d371a73af83.HD-1080p-2.5Mbps-66547502.mp4` |
| Collapsible videos > VIBRATION LEVELS SETUP > Video | `public/cdn/shop/videos/c/vp/7a7d1b3ec8434a4095cbe176971dd9fd/7a7d1b3ec8434a4095cbe176971dd9fd.HD-1080p-2.5Mbps-66547578.mp4` |

</details>


### Known gaps

- Reviews, Facebook posts and review sliders are static content (blocks), not live app data.
- The *Quantity breaks* discount relies on the automatic discounts above; changing a bar's discount in the editor does not change
  the discount at checkout.
- Gift card recipient form (send to someone else) is not included on `product.gift-card`.
- `page.podc` keeps the live store's hidden Judge.me badge section out (it was `display:none`).

## Advertorials (Replo / GemPages landing pages)

The 15 ad landing pages of risebands.com were built with Replo (9 pages, rendered inside the store chrome; their own CSS
hides the header and footer, like the original) and GemPages (6 listicles, rendered without header/footer through
`layout/builder-bare.liquid`). Each one ships as a page template whose name is the original page handle.

### Install a page

1. Upload the media first (see below), otherwise the images show as broken.
2. **Online Store > Pages > Add page**: give it the handle from the table (the title is free), choose the template
   `page.<handle>` in *Theme template*, save. The page body is not used.
3. Optional: in the theme editor, open the page and pick the **Product for buy buttons and links** (defaults to the
   handle `deaf-band`). Every "Buy now" button, product link and the quantity-breaks block follow it.

| Handle (= template `page.<handle>`) | Builder | Layout | Section |
| --- | --- | --- | --- |
| `7-reasons-why-deaf-and-hard-of-hearing-people-keep-missing-their-alarm-even-after-trying-everything` | Replo | theme | `adv-7r-deaf` |
| `…-trying-everything-hct` | Replo | theme | `adv-7r-deaf-hct` |
| `…-trying-everything-hct-v02` | Replo | theme | `adv-7r-deaf-hct-v02` |
| `…-trying-everything-hct-v03` | Replo | theme | `adv-7r-deaf-hct-v03` |
| `7-reasons-why-parents-and-partners-of-deaf-sleepers-are-switching-to-rise-band-and-sleeping-better-too` | Replo | theme | `adv-7r-parents` |
| `…-sleeping-better-too-hct` | Replo | theme | `adv-7r-parents-hct` |
| `…-sleeping-better-too-v02` | Replo | theme | `adv-7r-parents-v02` |
| `adv-deaf-alarm-after-30-years` | Replo | theme | `adv-alarm-30y` |
| `adv-deaf-alarm-after-30-years-v02` | Replo | theme | `adv-alarm-30y-v02` |
| `general-listicle` | GemPages | builder-bare | `adv-general-listicle` |
| `listicle-v1` | GemPages | builder-bare | `adv-listicle-v1` |
| `listicle-v3`, `listicle-v4`, `listicle-v5` (with quantity breaks) | GemPages | builder-bare | `adv-listicle-v3/4/5` |
| `listicle-v6` | GemPages | builder-bare | `adv-listicle-v6` |

### Media: Content > Files

`advertorial-files.txt` lists every file the pages use (114 files, about 46 MB: images, 5 mp4 videos, the Kaching bar
images) with the pages that use each one. All of them are ready in `risebands-clone/shopify-files/`:
**Content > Files > Upload files**, select the whole folder content. Keep the filenames unchanged: the templates use
`{{ 'NAME' | file_url }}` / `file_img_url`, so a file Shopify renames on upload (`NAME_1.jpg` because a file with that
name already exists) must be renamed back or the old one deleted first.

Videos: Shopify stores uploaded mp4 files as video media. If a video does not play from its `/cdn/shop/files/NAME.mp4`
URL on your store, open the file in Content > Files, copy its URL and replace `{{ 'NAME.mp4' | file_url }}` in the
`snippets/adv-<page>-p*.liquid` file(s) listed for it in `advertorial-files.txt`.

Shipped in the theme instead (small, referenced from CSS): the GemPages fonts (`adv-gpfont-*.otf/ttf`), two emoji SVGs
(`adv-facehappy-*.svg`) and the Judge.me widget CSS.

### How it is built

Everything is generated by `risebands-clone/scripts/build-theme-advertorials.py` (re-runnable, overwrites only
`adv-*` files, the 15 page templates and `layout/builder-bare.liquid`) from the captured fragments in
`src/data/builder/`:

- `sections/adv-<page>.liquid`: font links, the page stylesheets, the root `<div data-builder-root>` and the
  `{% render %}` calls; settings = product picker + fallback handle.
- `snippets/adv-<page>-pN.liquid`: the static markup, split under 200 KB per file (Shopify limit 256 KB). Edit copy
  there (or better, in the fragment, then re-run the script).
- `assets/adv-<page>.css` (+ `adv-replo-base-N.css` / `adv-gempages-base-1.css` shared by several pages, loaded in the
  original cascade order), `adv-builder.css`, `adv-kaching.css`.
- `assets/builder-runtime.js`: vanilla port of the clone's BuilderRuntime: lazy images/videos, GemPages carousels
  (arrows, dots, swipe, product-gallery thumbnails), accordions, evergreen/daily countdowns, "Buy now" buttons and the
  quantity-breaks block. No variant id is hard-coded: variants are read from `/products/<handle>.js` at runtime, the
  cart is updated through `RiseTheme.addToCart` (theme.js). GemPages "Buy now" buttons add then go to `/cart`, like
  the original.

### Quantity breaks in listicles v3 / v4 / v5

`snippets/adv-kaching.liquid` replaces the Kaching Bundles app block (bars from the deaf-band product page: Single,
Double (preselected), 3-Pack, 4-Pack, with a Version picker per unit). Prices are computed from the product's real
prices; each unit is added with the line property `_bundle: <bar title>`. The discount itself is not applied by the
theme: create the same automatic discounts as for the product page quantity breaks (Double $79, 3-Pack $99,
4-Pack $119, see the product section notes). To change bars, edit the JSON in that snippet.

### Known differences

- `listicle-v5` / `listicle-v6` reference a GemPages theme image (`/cdn/shop/t/52/assets/432750572815254551-….png`)
  that already returned 404 on the original store (mobile/tablet `<source>` only); it stays missing, as on the original.
- The copy, images and layout are static captures: they are edited in the snippets, not in the theme editor.
- Judge.me stars/badges are static markup (no Judge.me app needed); the Kaching and GemPages apps are not needed either.
