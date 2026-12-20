import { paymentIcons } from "./payment-icons";

/** `<li>` items with the original payment SVGs (Amazon … Visa). */
export function PaymentIconItems() {
  return paymentIcons.map((svg, index) => (
    <li key={index} className="list-payment__item" dangerouslySetInnerHTML={{ __html: svg }} />
  ));
}
