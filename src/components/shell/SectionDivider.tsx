/**
 * Animated wave divider placed right above the footer on the home + product templates
 * (template section `section_divider`, navy #13294b waves on white). It is part of the page
 * template, not the footer group, so pages render it as their last section:
 *   <SectionDivider />
 */
export function SectionDivider({ id = "section_divider" }: { id?: string }) {
  const s = `shell-divider-${id}`;
  return (
    <div className="shopify-section">
      <style>{`
        .${s}-shape.color-custom { --color-background: 19, 41, 75; }
        .${s}-bg.color-custom { --color-background: 255, 255, 255; }
        .${s}-pad { height: 0px; }
      `}</style>
      <div className={`${s}-pad color-background-1 ${s}-bg always-display`}>&nbsp;</div>
      <div className={`section-divider color-background-1 ${s}-bg always-display`}>
        <div className={`section-divider__svg color-custom ${s}-shape`}>
          <svg
            className="waves-animated-1"
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
            viewBox="0 24 150 28"
            preserveAspectRatio="none"
          >
            <defs>
              <path id={`gentle-wave-${id}`} d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
            </defs>
            <g className="parallax1">
              <use href={`#gentle-wave-${id}`} x="50" y="3" fill="currentColor" />
            </g>
            <g className="parallax2">
              <use href={`#gentle-wave-${id}`} x="50" y="0" fill="currentColor" />
            </g>
            <g className="parallax3">
              <use href={`#gentle-wave-${id}`} x="50" y="9" fill="currentColor" />
            </g>
            <g className="parallax4">
              <use href={`#gentle-wave-${id}`} x="50" y="6" fill="currentColor" />
            </g>
          </svg>
        </div>
      </div>
      <div className={`${s}-pad color-custom ${s}-shape always-display`}>&nbsp;</div>
    </div>
  );
}
