"use client";

import type { Kaching } from "./data";
import { useProduct } from "./ProductContext";
import "./kaching.css";

const KachingBlock = "kaching-bundles-block" as unknown as React.ElementType;

/** "$55" like Kaching with `showPricesWithoutDecimals` (keeps cents when there are some). */
const money = (amount: number, noDecimals: boolean) => {
  const rounded = Math.round(amount * 100) / 100;
  return noDecimals && Number.isInteger(rounded) ? `$${rounded}` : `$${rounded.toFixed(2)}`;
};

/**
 * Kaching Bundles quantity-break block (rendered client-side by the app on the original):
 * vertical radio bars with image, title, "SAVE $x" label, price + compare-at, and per-item
 * variant selects on the selected bar.
 */
export function KachingBundles({ kaching }: { kaching: Kaching }) {
  const { product, barId, selectBar, barPricing, itemOptions, setItemOption, barOption } = useProduct();
  const c = kaching.colors;
  const style = {
    "--kaching-gap": `${kaching.spacing * 12}px`,
    "--kaching-radius": `${kaching.cornerRadius}px`,
    "--kaching-image": `${kaching.imageSize}px`,
    "--kaching-bg": c.background,
    "--kaching-selected-bg": c.selectedBackground,
    "--kaching-border": c.border,
    "--kaching-title": c.title,
    "--kaching-subtitle": c.subtitle,
    "--kaching-price": c.price,
    "--kaching-full-price": c.fullPrice,
    "--kaching-label-bg": c.labelBackground,
    "--kaching-label": c.label,
    "--kaching-badge-bg": c.badgeBackground,
    "--kaching-badge": c.badgeText,
  } as React.CSSProperties;
  // option selects inside the selected bar (the theme picker is hidden or synced)
  const pickable = product.options
    .map((o, i) => ({ ...o, index: i }))
    .filter((o) => o.index !== barOption && o.values.length > 1);

  return (
    <>
      {kaching.customCss ? <style dangerouslySetInnerHTML={{ __html: kaching.customCss }} /> : null}
      <KachingBlock class="kaching-bundles" data-instant-styles="none">
        <div className="kaching-bundles__block" style={style}>
          <div className="kaching-bundles__bars" role="radiogroup">
            {kaching.bars.map((bar, index) => {
              const selected = bar.id === barId;
              const pricing = barPricing(bar, index);
              const label = bar.label.replace("{{saved_total}}", money(pricing.saved, kaching.noDecimals));
              const showSelects =
                selected &&
                kaching.differentVariants &&
                pickable.length > 0 &&
                (bar.quantity > 1 || kaching.showVariantsForSingleQuantity);
              return (
                <label
                  key={bar.id}
                  className={`kaching-bundles__bar${selected ? " kaching-bundles__bar--selected" : ""}`}
                  data-deal-bar-id={bar.id}
                >
                  <input
                    type="radio"
                    className="kaching-bundles__bar-radio"
                    name={`kaching-bundles-${product.id}`}
                    checked={selected}
                    onChange={() => selectBar(bar.id)}
                  />
                  <div className="kaching-bundles__bar-container">
                    <div className="kaching-bundles__bar-wrapper">
                      <div className="kaching-bundles__bar-main">
                        {bar.image ? (
                          <div className="kaching-bundles__bar-image">
                            <img src={bar.image} alt="" width={kaching.imageSize} height={kaching.imageSize} />
                          </div>
                        ) : null}
                        <div className="kaching-bundles__bar-content">
                          <div className="kaching-bundles__bar-first-line">
                            <span className="kaching-bundles__bar-title">{bar.title}</span>
                            {pricing.saved > 0 && label ? (
                              <span className="kaching-bundles__bar-label">{label}</span>
                            ) : null}
                          </div>
                          {bar.subtitle ? <div className="kaching-bundles__bar-subtitle">{bar.subtitle}</div> : null}
                        </div>
                        <div className="kaching-bundles__bar-pricing">
                          <div className="kaching-bundles__bar-price">{money(pricing.total, kaching.noDecimals)}</div>
                          {pricing.compare > pricing.total ? (
                            <div className="kaching-bundles__bar-full-price">
                              {money(pricing.compare, kaching.noDecimals)}
                            </div>
                          ) : null}
                        </div>
                      </div>
                      {showSelects ? (
                        <div className="kaching-bundles__bar-variants">
                          {pickable.map((option) => (
                            <div key={option.name} className="kaching-bundles__bar-variants-option">
                              <div className="kaching-bundles__bar-variants-option-name">{option.name}</div>
                              {Array.from({ length: bar.quantity }, (_, item) => (
                                <div key={item} className="kaching-bundles__bar-variant">
                                  {bar.quantity > 1 ? (
                                    <div className="kaching-bundles__bar-variant-number">#{item + 1}</div>
                                  ) : null}
                                  <select
                                    className="kaching-bundles__bar-variant-select"
                                    aria-label={`${option.name} #${item + 1}`}
                                    value={itemOptions[item]?.[option.index] ?? option.values[0]}
                                    onClick={(e) => e.stopPropagation()}
                                    onChange={(e) => setItemOption(item, option.index, e.target.value)}
                                  >
                                    {option.values.map((v) => (
                                      <option key={v} value={v}>
                                        {v}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      </KachingBlock>
    </>
  );
}
