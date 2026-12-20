# RISE — Shopify notification templates

Branded customer emails for the RISE storefront (risebands.com). Each one has a copper-gradient ticker bar with the three store messages, the orange-to-yellow RISE logo and the site's navigation on white. Body copy is navy (`#13294b`) on the `#f9f9f9` page, buttons are copper (`#b46f31`) with 6px corners, and the footer is the navy site footer. The templates use table-based, inline-styled HTML and Shopify notification Liquid only. There are no snippets, because notifications can't include them.

## Where each file goes

Shopify admin → **Settings → Notifications → Customer notifications** → pick the notification → **Edit code** → replace the whole body → **Save**.

| File | Admin notification | Subject line |
|---|---|---|
| `order-confirmation.liquid` | Order processing → **Order confirmation** | `Order {{ order_name }} confirmed — thank you!` |
| `shipping-confirmation.liquid` | Shipping → **Shipping confirmation** | `Your RISE order {{ order_name }} is on its way` |
| `shipping-update.liquid` | Shipping → **Shipping update** | `New tracking details for order {{ order_name }}` |
| `abandoned-checkout.liquid` | Order processing → **Abandoned checkout** | `Your RISE cart is waiting` |
| `order-cancelled.liquid` | Order exceptions → **Order canceled** | `Order {{ order_name }} has been cancelled` |
| `refund-notification.liquid` | Order exceptions → **Refund** | `Your refund for order {{ order_name }}` |
| `customer-account-welcome.liquid` | Customer accounts → **Customer account welcome** (also works for **Customer account invite**) | `Welcome to RISE` (invite: `Activate your RISE account`) |
| `gift-card-created.liquid` | Gift cards → **Gift card created** | `Your {{ gift_card.initial_value \| money }} RISE gift card` |
| `contact-form-received.liquid` | Not a built-in Shopify notification (see below) | `Thanks for contacting RISE` |

**Shipping update:** this one is included because tracking numbers often change after a parcel leaves a fulfilment centre. It leads with the new carrier and tracking number and skips the setup guide and the trial block.

**Contact form auto-reply:** Shopify only emails the store when the contact form is submitted. It has no customer-facing auto-reply. Use this template in whatever sends your auto-reply, such as a helpdesk app (Gorgias, Zendesk, Shopify Inbox), a Klaviyo or Flow-triggered email, or a forms app. It only uses `shop.*` and an optional `customer.first_name`. If the first name is missing, the greeting has no name.

## Logo

Upload `public/cdn/shop/files/LOGO_RISE.png` under **Settings → Notifications → Customize email templates**. The templates use `shop.email_logo_url` and `shop.email_logo_width` (default 120px). When no logo is set, they show a text **RISE** wordmark in amber. The gift card always uses the text wordmark because it sits on navy and the PNG has a white background.

## Data the templates expect

- **Bundles:** Rise Band variants are `Regular` / `Waterproof (IP65)`, and the Single / Double / 3-Pack / 4-Pack bundles come from the bundle app as line-item properties. A `_bundle` property shows as a copper **Bundle: Double** tag. Other properties that start with `_` (app IDs and the like) are hidden. Properties without the underscore print as `Name: value`.
- **Shipping Insurance:** any line whose product title contains `Shipping Insurance` is left out of the product list. It shows as a small *Shipping Insurance* line under the subtotal, and the subtotal excludes it.
- **Delivery estimates:** these come from the Shipping Information page and are keyed on `shipping_address.country_code`:

  | Destination | Service | Time |
  |---|---|---|
  | US | USPS Standard | 2–5 days |
  | CA | Canada Post | 8–15 days |
  | GB | Royal Mail | 7–12 days |
  | AU and NZ | AU/NZ Post | 7–12 days |
  | European countries | Standard | 7–12 days |
  | Everywhere else | Worldwide | 6–15 days |

  The order email also says that processing takes 1–2 business days.
- **100-Night Risk-Free Trial:** the order and shipping emails summarise the Refund Policy:
  - customers can request a return within 100 days of placing the order;
  - items must be undamaged, in their original packaging, with proof of purchase;
  - the customer pays return shipping and there is no restocking fee;
  - approved refunds go to the original payment method within 5 days;
  - digital items are not refundable;
  - customers email support for the return address.

  The closing date is worked out as `created_at` + 100 days, for example "until February 4, 2027".
- **Setup guide:** the shipping confirmation shows **Get started with your RISE Band** when the shipment contains a product whose title includes `Band` or `Alarm` (the charger is excluded). It has 4 steps taken from `/pages/instructions`: charge it (USB-A, about 45 min, about 15 days of battery), set the time and date (the button is marked by 5 cuts), set up to 5 alarms, and choose the vibration level. It ends with a button to the full guide.
- **Trust row:** 100-Night trial, the 2-year Rise Alarm Band warranty (from the Instructions page) and 1–2 day processing.
- **Contact:** `support@risebands.com` is the address published on the Shipping and Refund pages. It is set once per file as `support_email`. Swap in `{{ shop.email }}` if you prefer.
- **Links:** `/pages/instructions`, `/pages/contact`, `/tools/tracking` (Track my order), `/pages/refund-policy`, `/pages/shipping-information`, `/pages/privacy-policy` and `/collections/all`. These match the clone's routes. Adjust them if your store uses different handles.
- **Gift card:** uses `gift_card.initial_value`, `balance`, `code`, `expires_on`, `message`, `url` and `pass_url` (Apple Wallet). The greeting uses `gift_card.recipient.nickname` or `gift_card.recipient.name`, then falls back to the buyer's first name.

## Previewing

1. **In Shopify:** after saving, click **Preview** on the notification page, or **Send test email**. Shopify fills in sample order data.
2. **Static renders:** `preview/` has every template rendered with sample data through a Liquid engine (liquidjs, with `money` / `img_url` stubbed). The order is #RISE1042 for Client vérifié in Portland, OR, in USD. It contains:
   - Rise Band – Waterproof (IP65), Qty 2, `_bundle: Double`, $124.00 reduced to $99.00
   - Rise Doorbell – Black / Single, $49.00
   - Rise Band Charger – US, $9.95
   - Shipping Insurance, $2.95
   - USPS shipping, $3.95

   Open the files directly in a browser. Images load from `../../public/cdn/shop/files/`, so keep the folder where it is.
   - `order-confirmation.html`, `shipping-confirmation.html` (with the setup guide), `shipping-update.html`
   - `abandoned-checkout.html`, `order-cancelled.html` (customer request, refunded), `refund-notification.html` (Doorbell refunded, $49.00)
   - `customer-account-welcome.html`, `contact-form-received.html`, `gift-card-created.html` ($115 card with a gift message)

   For portfolio screenshots, use a 600px-wide window for the desktop layout or a phone viewport for mobile. The layout stacks below 600px.

## Email-client notes

- Layout uses tables at a 600px fixed width, with inline styles on every element. The `<style>` block is only for the mobile breakpoint and dark-mode guards.
- Inter (headings) and Mulish (the current name of Muli, used for body text) load from Google Fonts where the client allows it. Otherwise the text falls back to Helvetica/Arial.
- The ticker uses a CSS gradient over a solid copper `bgcolor`, so Outlook shows plain copper.
- Dark mode: the templates declare `color-scheme: light only` and add `prefers-color-scheme` and Outlook `[data-ogsc]/[data-ogsb]` overrides. This keeps the light page, navy footer and copper buttons as designed.
- Each email has hidden preview text (preheader) for the inbox snippet.
