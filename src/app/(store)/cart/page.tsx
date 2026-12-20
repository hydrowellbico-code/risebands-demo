import type { Metadata } from "next";
import { CartPage } from "@/components/listing/CartPage";
import { FeaturedCollection } from "@/components/listing/FeaturedCollection";
import { Newsletter } from "@/components/listing/Newsletter";
import "@/components/listing/listing.css";
import { products } from "@/lib/products";

export const metadata: Metadata = { title: "Your Shopping Cart" };

// "You may also like" = the Products (all) collection, A-Z, first 4.
const youMayAlsoLike = products
  .filter((p) => p.handle !== "shipping-insurance")
  .sort((a, b) => a.title.localeCompare(b.title, "en", { sensitivity: "base" }))
  .slice(0, 4);

export default function Cart() {
  return (
    <>
      <CartPage />
      <section className="shopify-section section">
        <FeaturedCollection
          title="You may also like"
          products={youMayAlsoLike}
          columnsDesktop={4}
          headingSize="h2"
          paddingClass="listing-cart-featured"
          viewAll={{ href: "/collections/all", label: "View all products in the Products collection" }}
          mobileFullPage
          mobileSlider
        />
      </section>
      <Newsletter />
    </>
  );
}
