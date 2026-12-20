"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { getProduct } from "@/lib/products";
import { getProductPage } from "@/components/product/data";
import { KachingBundles } from "@/components/product/KachingBundles";
import { ProductProvider, useProduct } from "@/components/product/ProductContext";

/** add-to-cart of each mounted Kaching block, keyed by its host element (read by BuilderRuntime). */
export const kachingAddToCart = new WeakMap<Element, () => void>();

function Register({ host }: { host: Element }) {
  const { addToCart } = useProduct();
  useEffect(() => {
    kachingAddToCart.set(host, addToCart);
    return () => {
      kachingAddToCart.delete(host);
    };
  }, [host, addToCart]);
  return null;
}

/**
 * The GemPages product sections embed an empty <kaching-bundle> that the Kaching app fills in on the
 * original. The listicles use the same deal block as the deaf-band PDP, so the PDP component is reused.
 */
export function BuilderKaching({ host }: { host: Element }) {
  const product = getProduct("deaf-band");
  const kaching = getProductPage("deaf-band")?.kaching ?? null;
  if (!product || !kaching) return null;
  return createPortal(
    <ProductProvider product={product} kaching={kaching}>
      <KachingBundles kaching={kaching} />
      <Register host={host} />
    </ProductProvider>,
    host,
  );
}
