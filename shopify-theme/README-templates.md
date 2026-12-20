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
