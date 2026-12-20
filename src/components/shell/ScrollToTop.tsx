"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** Section `scroll-to-top-btn` — only enabled on product templates in the original store. */
export function ScrollToTop() {
  const pathname = usePathname();
  const enabled = pathname.startsWith("/products/");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const check = () => setVisible(window.scrollY > 400);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [enabled]);

  return (
    <div id="shopify-section-scroll-to-top-btn" className="shopify-section">
      {enabled && (
        <button
          type="button"
          aria-label="Scroll to top"
          className="floating-btn scroll-to-top-btn scroll-to-top-btn-bottom-right scroll-to-top-btn-scroll-to-top-btn color-accent-1"
          style={visible ? undefined : { display: "none" }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <svg
            aria-hidden="true"
            focusable="false"
            data-prefix="fas"
            data-icon="chevron-up"
            className="svg-inline--fa fa-chevron-up "
            role="img"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <path
              fill="currentColor"
              d="M233.4 105.4c12.5-12.5 32.8-12.5 45.3 0l192 192c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 173.3 86.6 342.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l192-192z"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
