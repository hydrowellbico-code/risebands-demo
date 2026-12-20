import { TickerBar } from "@/components/shell/TickerBar";
import { Header } from "@/components/shell/Header";
import { Footer } from "@/components/shell/Footer";
import { CartDrawer } from "@/components/shell/CartDrawer";
import { PromoPopup } from "@/components/shell/PromoPopup";
import { ScrollToTop } from "@/components/shell/ScrollToTop";
import { ShellProvider } from "@/components/shell/ShellProvider";
import "@/components/shell/shell.css";

/** Store chrome (header-group, cart drawer, footer-group, popups) around every theme page. */
export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <ShellProvider>
      <a className="skip-to-content-link button visually-hidden" href="#MainContent">
        Skip to content
      </a>
      <TickerBar />
      <Header />
      <CartDrawer />
      <main id="MainContent" className="content-for-layout focus-none" role="main" tabIndex={-1}>
        {children}
      </main>
      <div id="shopify-section-promo-popup" className="shopify-section" />
      <ScrollToTop />
      <Footer />
      <PromoPopup />
    </ShellProvider>
  );
}
