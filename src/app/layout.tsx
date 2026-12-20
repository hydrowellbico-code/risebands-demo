import type { Metadata } from "next";
import { CartProvider } from "@/components/CartProvider";
import PortfolioBanner from "@/components/PortfolioBanner";
import "./theme-settings.css";
import "./theme-base.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "RISE", template: "%s – RISE" },
  description:
    "RISE Band – silent vibrating alarm for Deaf & Hard of Hearing people and deep sleepers. Front-end recreation (portfolio demo).",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="gradient link-btns--glow action-btns--center">
        <PortfolioBanner />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
