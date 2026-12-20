"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct, type Product, type Variant } from "@/lib/products";

export type CartLine = {
  /** Variant id, plus the bundle label when the line comes from a quantity-break offer. */
  key: string;
  product: Product;
  variant: Variant;
  quantity: number;
  /** Price per unit actually charged (bundle offers discount the variant price). */
  unitPrice: number;
  /** e.g. "Buy 2 & Save" — shown under the line title like Kaching Bundles does. */
  bundleLabel?: string;
};

type AddInput = {
  product: Product;
  variant?: Variant;
  quantity?: number;
  unitPrice?: number;
  bundleLabel?: string;
  openDrawer?: boolean;
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  total: number;
  /** Sum of compare-at prices, for the "You save" line. */
  compareTotal: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (input: AddInput) => void;
  setQuantity: (key: string, quantity: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "rise-cart";

type StoredLine = Omit<CartLine, "product" | "variant"> & { handle: string; variantId: number };

/** Rebuilds lines from storage against the current catalog, dropping anything that no longer exists. */
function readStoredLines(): CartLine[] {
  try {
    const stored: StoredLine[] = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return stored.flatMap(({ handle, variantId, ...line }) => {
      const product = getProduct(handle);
      const variant = product?.variants.find((v) => v.id === variantId);
      return product && variant ? [{ ...line, product, variant }] : [];
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Restore after mount so server and first client render agree.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from localStorage after hydration
    setLines(readStoredLines());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      const stored: StoredLine[] = lines.map(({ product, variant, ...line }) => ({
        ...line,
        handle: product.handle,
        variantId: variant.id,
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // storage unavailable (private mode, blocked): cart stays in memory only
    }
  }, [lines, loaded]);

  const add = useCallback(
    ({ product, variant = product.variants[0], quantity = 1, unitPrice, bundleLabel, openDrawer = true }: AddInput) => {
      const key = bundleLabel ? `${variant.id}:${bundleLabel}` : String(variant.id);
      setLines((current) => {
        const existing = current.find((line) => line.key === key);
        if (existing) {
          return current.map((line) =>
            line === existing ? { ...line, quantity: line.quantity + quantity } : line,
          );
        }
        return [...current, { key, product, variant, quantity, unitPrice: unitPrice ?? variant.price, bundleLabel }];
      });
      if (openDrawer) setIsOpen(true);
    },
    [],
  );

  const setQuantity = useCallback((key: string, quantity: number) => {
    setLines((current) =>
      quantity <= 0
        ? current.filter((line) => line.key !== key)
        : current.map((line) => (line.key === key ? { ...line, quantity } : line)),
    );
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      total: lines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0),
      compareTotal: lines.reduce(
        (sum, line) => sum + line.quantity * (line.variant.compareAtPrice ?? line.variant.price),
        0,
      ),
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      add,
      setQuantity,
    }),
    [lines, isOpen, add, setQuantity],
  );

  return <CartContext value={value}>{children}</CartContext>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>");
  return context;
}
