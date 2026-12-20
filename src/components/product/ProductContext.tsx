"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useCart } from "@/components/CartProvider";
import type { Product, Variant } from "@/lib/products";
import type { Kaching, KachingBar } from "./data";

export type BarPricing = { total: number; compare: number; saved: number; unitPrices: number[]; variants: Variant[] };

type ProductState = {
  product: Product;
  kaching: Kaching | null;
  options: string[];
  setOption: (index: number, value: string) => void;
  variant: Variant;
  /** Kaching: selected deal bar + the per-item variant choices ("#1 Regular", "#2 Waterproof"). */
  barId: string | null;
  selectBar: (id: string) => void;
  itemOptions: string[][];
  setItemOption: (item: number, option: number, value: string) => void;
  /** Index of the product option driven by the deal bars (doorbell: hidden "Pack Size"). */
  barOption: number;
  barPricing: (bar: KachingBar, index: number) => BarPricing;
  addToCart: () => void;
};

const ProductContext = createContext<ProductState | null>(null);

export const useProduct = () => {
  const value = useContext(ProductContext);
  if (!value) throw new Error("useProduct must be used inside <ProductProvider>");
  return value;
};

const findVariant = (product: Product, options: string[]) =>
  product.variants.find((v) => v.options.every((value, i) => value === options[i]));

/** Unit price after the deal bar discount (Kaching "quantity-break" bars). */
const discounted = (bar: KachingBar, price: number) => {
  switch (bar.discountType) {
    case "amount":
      return Math.max(0, price - bar.discountValue);
    case "percentage":
      return price * (1 - bar.discountValue / 100);
    case "fixed":
      return bar.discountValue / Math.max(1, bar.quantity);
    default:
      return price;
  }
};

export function ProductProvider({
  product,
  kaching,
  children,
}: {
  product: Product;
  kaching: Kaching | null;
  children: React.ReactNode;
}) {
  const { add } = useCart();
  const initial = (product.variants.find((v) => v.available) ?? product.variants[0]).options;

  // Deal bars that each map to one value of an option (quantity 1 per bar, e.g. Single / Double / 3-Pack).
  const barOption = useMemo(() => {
    if (!kaching || !kaching.bars.every((b) => b.quantity === 1)) return -1;
    return product.options.findIndex((o) => o.values.length === kaching.bars.length && o.values.length > 1);
  }, [kaching, product.options]);

  const preselected = kaching ? (kaching.bars.find((b) => b.id === kaching.preselected) ?? kaching.bars[0]) : null;
  const preIndex = kaching && preselected ? kaching.bars.indexOf(preselected) : 0;

  const [options, setOptions] = useState<string[]>(() => {
    const opts = [...initial];
    if (barOption >= 0) opts[barOption] = product.options[barOption].values[preIndex];
    return opts;
  });
  const [barId, setBarId] = useState<string | null>(preselected?.id ?? null);
  const [itemOptions, setItemOptions] = useState<string[][]>(() =>
    Array.from({ length: preselected?.quantity ?? 1 }, () => [...initial]),
  );

  const variant = findVariant(product, options) ?? product.variants[0];

  const setOption = useCallback((index: number, value: string) => {
    setOptions((cur) => cur.map((v, i) => (i === index ? value : v)));
    // the theme picker drives every bundle item, like Kaching's option sync
    setItemOptions((cur) => cur.map((item) => item.map((v, i) => (i === index ? value : v))));
  }, []);

  const selectBar = useCallback(
    (id: string) => {
      if (!kaching) return;
      const index = kaching.bars.findIndex((b) => b.id === id);
      const bar = kaching.bars[index];
      setBarId(id);
      setItemOptions(Array.from({ length: bar.quantity }, () => [...options]));
      if (barOption >= 0) {
        const value = product.options[barOption].values[index];
        setOptions((cur) => cur.map((v, i) => (i === barOption ? value : v)));
      }
    },
    [kaching, options, barOption, product.options],
  );

  const setItemOption = useCallback((item: number, option: number, value: string) => {
    setItemOptions((cur) => cur.map((opts, i) => (i === item ? opts.map((v, j) => (j === option ? value : v)) : opts)));
  }, []);

  const barPricing = useCallback(
    (bar: KachingBar, index: number): BarPricing => {
      const base = [...options];
      if (barOption >= 0) base[barOption] = product.options[barOption].values[index];
      const selected = bar.id === barId && kaching?.differentVariants;
      const variants = Array.from({ length: bar.quantity }, (_, i) => {
        const opts = selected && itemOptions[i] ? itemOptions[i] : base;
        return findVariant(product, opts) ?? findVariant(product, base) ?? product.variants[0];
      });
      const unitPrices = variants.map((v) => discounted(bar, v.price));
      const total = unitPrices.reduce((a, b) => a + b, 0);
      const compare = variants.reduce((sum, v) => sum + (v.compareAtPrice ?? v.price), 0);
      return { total, compare, saved: Math.max(0, compare - total), unitPrices, variants };
    },
    [options, barOption, barId, itemOptions, kaching, product],
  );

  const addToCart = useCallback(() => {
    if (!kaching || !barId) {
      add({ product, variant });
      return;
    }
    const index = kaching.bars.findIndex((b) => b.id === barId);
    const bar = kaching.bars[index];
    const pricing = barPricing(bar, index);
    // group identical variants: "#1 Regular, #2 Regular" -> one line of 2
    const groups = new Map<number, { variant: Variant; quantity: number; unitPrice: number }>();
    pricing.variants.forEach((v, i) => {
      const g = groups.get(v.id);
      if (g) g.quantity += 1;
      else groups.set(v.id, { variant: v, quantity: 1, unitPrice: pricing.unitPrices[i] });
    });
    const lines = [...groups.values()];
    const bundleLabel = bar.quantity > 1 || bar.discountType !== "default" ? bar.title : undefined;
    lines.forEach((line, i) =>
      add({
        product,
        variant: line.variant,
        quantity: line.quantity,
        unitPrice: Math.round(line.unitPrice * 100) / 100,
        bundleLabel,
        openDrawer: i === lines.length - 1,
      }),
    );
  }, [add, product, variant, kaching, barId, barPricing]);

  const value = useMemo<ProductState>(
    () => ({
      product,
      kaching,
      options,
      setOption,
      variant,
      barId,
      selectBar,
      itemOptions,
      setItemOption,
      barOption,
      barPricing,
      addToCart,
    }),
    [product, kaching, options, setOption, variant, barId, selectBar, itemOptions, setItemOption, barOption, barPricing, addToCart],
  );

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}
