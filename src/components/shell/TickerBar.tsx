import type { ReactNode } from "react";

const MESSAGES = ["Proudly Supporting Deaf Charities", "100-Night Risk-Free Trial", "50,267+ Deaf & HoH Customers"];
const P = "av2zobgpezgo5lzq1naigenblock8e0ab549xnzzb";

/* The original custom element clones the content block when it is narrower than 2× the bar;
   rendering four copies up front keeps the -50% marquee seamless at every width. */
const COPIES = 4;

export function TickerBar() {
  const Bar = `ticker-bar-${P}` as unknown as (props: { className: string; children: ReactNode }) => ReactNode;
  return (
    <div
      id="shopify-section-sections--32421932630348__1766874332c3f30598"
      className="shopify-section shopify-section-group-header-group"
    >
      <Bar className={`ai-ticker-bar-${P}`}>
        <div className={`ai-ticker-bar-wrapper-${P}`}>
          {Array.from({ length: COPIES }, (_, copy) => (
            <div key={copy} className={`ai-ticker-bar-content-${P}`} aria-hidden={copy > 0 ? "true" : undefined}>
              {MESSAGES.map((message) => (
                <span key={message} className={`ai-ticker-bar-message-${P}`}>
                  {message}
                </span>
              ))}
            </div>
          ))}
        </div>
      </Bar>
    </div>
  );
}
