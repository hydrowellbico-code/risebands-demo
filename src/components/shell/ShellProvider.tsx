"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/lib/products";
import { useCart } from "@/components/CartProvider";

type ShellContextValue = {
  /** Shipping insurance toggle in the cart drawer (on by default, like the original). */
  insurance: boolean;
  setInsurance: (value: boolean) => void;
  insurancePrice: number;
  /** Item count shown in the header bubble / drawer heading (cart lines + insurance when the cart has items). */
  displayCount: number;
};

const ShellContext = createContext<ShellContextValue | null>(null);

const insuranceProduct = getProduct("shipping-insurance");

export function ShellProvider({ children }: { children: React.ReactNode }) {
  const { count } = useCart();
  const [insurance, setInsurance] = useState(true);

  // Dawn swaps `no-js` for `js` on <html>; several theme rules (menu drawer, details) depend on it.
  useEffect(() => {
    document.documentElement.classList.add("js");
  }, []);

  const value = useMemo<ShellContextValue>(
    () => ({
      insurance,
      setInsurance,
      insurancePrice: insuranceProduct?.variants[0].price ?? 2.95,
      displayCount: count > 0 ? count + (insurance ? 1 : 0) : 0,
    }),
    [insurance, count],
  );

  return <ShellContext value={value}>{children}</ShellContext>;
}

export function useShell() {
  const context = useContext(ShellContext);
  if (!context) throw new Error("useShell must be used inside <ShellProvider>");
  return context;
}
