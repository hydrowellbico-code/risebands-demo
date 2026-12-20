/** Shrine PRO `sections/section-divider.liquid` — animated waves into the footer colour. */
export function SectionDivider() {
  return (
    <div className="shopify-section">
      <div className="home-divider-top-padding color-background-1 home-divider-bg always-display">&nbsp;</div>
      <div className="section-divider home-section-divider color-background-1 home-divider-bg always-display">
        <div className="section-divider__svg color-custom home-divider-shape">
          <svg className="waves-animated-1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 24 150 28" preserveAspectRatio="none">
            <defs>
              <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
            </defs>
            <g className="parallax1">
              <use href="#gentle-wave" x="50" y="3" fill="currentColor" />
            </g>
            <g className="parallax2">
              <use href="#gentle-wave" x="50" y="0" fill="currentColor" />
            </g>
            <g className="parallax3">
              <use href="#gentle-wave" x="50" y="9" fill="currentColor" />
            </g>
            <g className="parallax4">
              <use href="#gentle-wave" x="50" y="6" fill="currentColor" />
            </g>
          </svg>
        </div>
      </div>
      <div className="home-divider-bottom-padding color-custom home-divider-shape always-display">&nbsp;</div>
    </div>
  );
}
