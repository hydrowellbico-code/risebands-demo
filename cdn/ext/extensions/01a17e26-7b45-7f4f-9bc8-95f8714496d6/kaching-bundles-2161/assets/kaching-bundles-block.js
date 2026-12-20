(function() {
  try {
    if (typeof document != "undefined") {
      var Kt = document.createElement("style");
      Kt.id = "kaching-bundles-styles", Kt.appendChild(document.createTextNode(`.kaching-bundles .kaching-bundles__multiple-gifts-selector{position:relative}.kaching-bundles .kaching-bundles__multiple-gifts-selector__clickable-overlay{position:absolute;inset:0;cursor:pointer}.kaching-bundles .kaching-bundles__multiple-gifts-selector__photos{position:relative;display:flex;align-items:center;flex-shrink:0;padding-block:2px}.kaching-bundles .kaching-bundles__multiple-gifts-selector__photo{box-sizing:border-box;width:40px;height:40px;-o-object-fit:cover;object-fit:cover;background-color:#fff;border-radius:8px;border:1px solid var(--kaching-free-gift-background-color, #fff)}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__multiple-gifts-selector__photo{border-color:var(--kaching-free-gift-selected-background-color, #000)}.kaching-bundles .kaching-bundles__multiple-gifts-selector__photo:not(:first-child){margin-inline-start:-16px}.kaching-bundles .kaching-bundles__multiple-gifts-selector__photo-count{box-sizing:border-box;position:absolute;top:0;inset-inline-end:0;transform:translate(18%,-3%);display:flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;border:1px solid var(--kaching-free-gift-text-color, #000);background-color:var(--kaching-free-gift-background-color, rgba(0, 0, 0, .3));color:var(--kaching-free-gift-text-color, #000);font-size:calc(var(--kaching-free-gift-font-size, 13px) - 2px);font-weight:var(--kaching-free-gift-font-weight, bold);line-height:1}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__multiple-gifts-selector__photo-count{border-color:var(--kaching-free-gift-selected-text-color, #fff);background-color:var(--kaching-free-gift-selected-background-color, #000);color:var(--kaching-free-gift-selected-text-color, #fff)}.kaching-bundles .kaching-bundles__bundle-products{display:flex;justify-content:space-evenly;margin-top:12px;margin-bottom:4px;border:1px solid var(--bar-border-color, rgba(0, 0, 0, .3));border-radius:calc(var(--bar-border-radius, 0) * 3 / 4)}.kaching-bundles .kaching-bundles__bundle-products .kaching-bundles__bar-variant-selects{justify-content:center}.kaching-bundles .kaching-bundles__bundle-products__divider{display:flex;flex-direction:column;align-items:center;width:0;overflow:visible}.kaching-bundles .kaching-bundles__bundle-products__divider *{max-width:initial}.kaching-bundles .kaching-bundles__bundle-products__divider-line{display:flex;flex:1;width:1px;background-color:var(--bar-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__bundle-products__divider-icon{display:flex}.kaching-bundles .kaching-bundles__bundle-products__divider-icon svg{color:var(--bar-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__bundle-products__product{display:flex;flex:1;flex-direction:column;align-items:center;min-width:0;gap:5px;padding:12px}.kaching-bundles .kaching-bundles__bundle-products__product.kaching-bundles__bundle-products__product--placeholder{justify-content:center;text-align:center;font-size:13px;font-weight:700;color:#555}.kaching-bundles .kaching-bundles__bundle-products__wrapper{display:flex;align-items:center;gap:10px;min-width:0}.kaching-bundles .kaching-bundles__bundle-products__content{display:flex;flex-direction:column;align-items:flex-start;min-width:0}.kaching-bundles .kaching-bundles__bundle-products__link{display:flex;flex-shrink:0;text-decoration:none}.kaching-bundles .kaching-bundles__bundle-products__image{flex-shrink:0;height:50px;width:auto;max-width:100%;border-radius:var(--kaching-bundle-products-image-border-radius, 0)}.kaching-bundles .kaching-bundles__bundle-products__image-placeholder{flex-shrink:0;height:50px;width:50px}.kaching-bundles .kaching-bundles__bundle-products__title{overflow-wrap:break-word;text-align:center;font-size:13px;color:var(--bar-title-color);font-weight:var(--bar-title-font-weight, 700);font-style:var(--bar-title-font-style)}.kaching-bundles .kaching-bundles__bundle-products__pricing{display:flex;flex-shrink:0;flex-wrap:wrap;justify-content:center;align-items:baseline;gap:5px}.kaching-bundles .kaching-bundles__bundle-products__price{font-size:13px;font-weight:700;color:var(--bar-price-color, #000)}.kaching-bundles .kaching-bundles__bundle-products__full-price{text-decoration:line-through;font-size:12px;color:var(--bar-full-price-color, #555)}.kaching-bundles .kaching-bundles__bundle-products__unit-price{width:100%;text-align:center;font-size:12px;color:var(--bar-full-price-color, #555);text-transform:uppercase}.kaching-bundles .kaching-bundles__bundle-products--hidden{display:none}.kaching-bundles .kaching-bundles__bundle-products--vertical{flex-direction:column}.kaching-bundles .kaching-bundles__bundle-products--vertical .kaching-bundles__bundle-products__divider{flex-direction:row;width:100%;height:0}.kaching-bundles .kaching-bundles__bundle-products--vertical .kaching-bundles__bundle-products__divider-line{width:auto;height:1px}.kaching-bundles .kaching-bundles__bundle-products--vertical .kaching-bundles__bundle-products__product{flex-direction:row;justify-content:space-between;padding:14px 12px}.kaching-bundles .kaching-bundles__bundle-products--vertical .kaching-bundles__bundle-products__pricing{flex-direction:column;align-items:flex-end}.kaching-bundles .kaching-bundles__bundle-products--vertical .kaching-bundles__bundle-products__pricing--with-unit-price{flex-flow:row wrap;justify-content:flex-end}.kaching-bundles .kaching-bundles__bundle-products--vertical .kaching-bundles__bundle-products__unit-price{text-align:end}.kaching-bundles .kaching-bundles__bundle-products--vertical .kaching-bundles__bundle-products__title{text-align:start}.kaching-bundles .kaching-bundles__bundle-products--vertical .kaching-bundles__bundle-products__image{width:50px;height:auto;-o-object-fit:contain;object-fit:contain}.kaching-bundles .kaching-bundles__bundle-products--vertical .kaching-bundles__bar-variant-selects{justify-content:flex-start}.kaching-bundles .kaching-bundles__mix-and-match-products{display:flex;flex-direction:column;margin-top:12px;margin-bottom:4px;border:1px solid var(--bar-border-color, rgba(0, 0, 0, .3));border-radius:calc(var(--bar-border-radius, 0) * 3 / 4);overflow:hidden}.kaching-bundles .kaching-bundles__mix-and-match-products--hidden{display:none}.kaching-bundles .kaching-bundles__mix-and-match-products__divider{display:flex;flex-direction:row;align-items:center;gap:4px;width:100%;height:0;overflow:visible}.kaching-bundles .kaching-bundles__mix-and-match-products__divider-line{display:flex;flex:1;width:auto;height:1px;background-color:var(--bar-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__mix-and-match-products__divider-icon{display:flex}.kaching-bundles .kaching-bundles__mix-and-match-products__divider-icon svg{color:var(--bar-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__mix-and-match-product{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;gap:12px;align-items:center;padding:12px}.kaching-bundles .kaching-bundles__mix-and-match-product__content{display:flex;flex-direction:column;gap:6px;min-width:0}.kaching-bundles .kaching-bundles__mix-and-match-product__pricing{display:flex;justify-content:flex-end}.kaching-bundles .kaching-bundles__mix-and-match-product__pricing .kaching-bundles__bundle-products__pricing{flex-direction:column;align-items:flex-end;gap:0}.kaching-bundles .kaching-bundles__mix-and-match-product__image-link{display:flex;flex-shrink:0;text-decoration:none}.kaching-bundles .kaching-bundles__mix-and-match-product__image{flex-shrink:0;height:50px;width:auto;max-width:100%;border-radius:var(--kaching-bundle-products-image-border-radius, 0)}.kaching-bundles .kaching-bundles__mix-and-match-product__image-placeholder{height:50px;width:50px}.kaching-bundles .kaching-bundles__mix-and-match-product__title-link{align-self:flex-start;text-decoration:none}.kaching-bundles .kaching-bundles__mix-and-match-product__title{overflow-wrap:break-word;text-align:start;font-size:13px;color:var(--bar-title-color);font-weight:var(--bar-title-font-weight, 700);font-style:var(--bar-title-font-style)}.kaching-bundles .kaching-bundles__mix-and-match-product__swap-button{display:inline-flex;align-items:center;justify-content:center;padding:8px 12px;border-radius:var(--bar-border-radius, 8px);background-color:var(--collection-product-button-color, #2b2b2b);color:var(--collection-product-button-text-color, #ffffff);font-size:13px;line-height:1.2;text-align:center;cursor:pointer;white-space:nowrap}.kaching-bundles .kaching-bundles__mix-and-match-products__placeholder{display:flex;align-items:center;justify-content:center;padding:14px 12px;color:#0006;font-style:italic}.kaching-bundles .kaching-bundles__checkbox-upsells__upsell .kaching-bundles__bar-main{gap:10px}.kaching-bundles .kaching-bundles__checkbox-upsells__upsell .kaching-bundles__selling-plan-select{margin-top:5px}.kaching-bundles .kaching-bundles__checkbox-upsells__checkbox{all:unset;display:flex;flex-shrink:0;width:20px;height:20px;align-items:center;justify-content:center;cursor:pointer;background-color:#fff;color:var(--bar-selected-border-color);border-width:2px;border-style:solid;border-color:var(--bar-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__checkbox-upsells__checkbox.kaching-bundles__checkbox-upsells__checkbox--selected{border-color:var(--bar-selected-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__checkbox-upsells__image{width:initial;max-width:50px;max-height:50px;border-radius:calc(var(--bar-border-radius, 0) / 2)}.kaching-bundles .kaching-bundles__choose-multiple-gifts-modal{position:fixed;z-index:9999;inset:0;display:flex;align-items:center;justify-content:center;padding:10px;text-align:start;line-height:1.4;background-color:var(--kaching-choose-multiple-gifts-overlay-color, rgba(0, 0, 0, .5))}.kaching-bundles .kaching-bundles__choose-multiple-gifts-modal__content{position:relative;z-index:10000;min-width:min(470px,95%);max-width:700px;max-height:calc(100dvh - 20px);width:100%;display:flex;flex-direction:column}.kaching-bundles .kaching-bundles__choose-multiple-gifts{display:flex;flex-direction:column;border-radius:10px;background-color:#fff;max-height:100%;overflow:hidden}.kaching-bundles .kaching-bundles__choose-multiple-gifts__header{display:flex;align-items:center;justify-content:space-between;padding:16px 16px 0;margin-block:2px 18px;color:var(--kaching-choose-multiple-gifts-text-color, #000);flex-shrink:0}.kaching-bundles .kaching-bundles__choose-multiple-gifts__heading{margin:0;font-weight:650;font-size:16px}.kaching-bundles .kaching-bundles__choose-multiple-gifts__close{all:unset;display:flex;align-items:center;justify-content:center;margin-inline-end:-6px;width:24px;height:24px;cursor:pointer}.kaching-bundles .kaching-bundles__choose-multiple-gifts__products{display:flex;flex-direction:column;gap:16px;padding:0 16px;flex:1;overflow-y:auto;min-height:0}.kaching-bundles .kaching-bundles__choose-multiple-gifts__product{display:flex;align-items:center;justify-content:space-between;gap:20px}@media (width <= 600px){.kaching-bundles .kaching-bundles__choose-multiple-gifts__product{gap:12px}}@media (width <= 500px){.kaching-bundles .kaching-bundles__choose-multiple-gifts__product{flex-direction:column;align-items:stretch;gap:12px}}.kaching-bundles .kaching-bundles__choose-multiple-gifts__product-container{display:flex;align-items:center;gap:12px;min-width:0;flex:1}@media (width <= 600px){.kaching-bundles .kaching-bundles__choose-multiple-gifts__product-container{gap:8px}}.kaching-bundles .kaching-bundles__choose-multiple-gifts__product-image-link{display:flex;flex-shrink:0}.kaching-bundles .kaching-bundles__choose-multiple-gifts__product-image{display:flex;border-radius:8px;border:1px solid #e5e5e3;-o-object-fit:contain;object-fit:contain;height:auto;width:var(--kaching-choose-multiple-gifts-photo-size, 100px);max-height:calc(var(--kaching-choose-multiple-gifts-photo-size, 100px) * 2)}.kaching-bundles .kaching-bundles__choose-multiple-gifts__product-content{display:flex;flex-direction:column;gap:4px;min-width:0}.kaching-bundles .kaching-bundles__choose-multiple-gifts__product-link{text-decoration:none}.kaching-bundles .kaching-bundles__choose-multiple-gifts__product-title{overflow-wrap:break-word;font-weight:650;font-size:var(--kaching-choose-multiple-gifts-text-size, 14px);color:var(--kaching-choose-multiple-gifts-text-color, #000)}.kaching-bundles .kaching-bundles__choose-multiple-gifts__variant-selectors{display:flex;flex-direction:column;gap:8px;margin-top:8px;min-width:0;max-width:100%}.kaching-bundles .kaching-bundles__choose-multiple-gifts__variant-selector-row{display:flex;align-items:flex-start;gap:8px}.kaching-bundles .kaching-bundles__choose-multiple-gifts__variant-counter{display:flex;align-items:center;justify-content:center;flex-shrink:0;min-width:24px;height:24px;font-size:12px;color:#000}.kaching-bundles .kaching-bundles__choose-multiple-gifts__variant-selector-content{flex:1;min-width:0}.kaching-bundles .kaching-bundles__choose-multiple-gifts__variant-selector-with-counter{display:flex;align-items:center;gap:8px;min-width:0}.kaching-bundles .kaching-bundles__choose-multiple-gifts__variant-selector-wrapper{flex:1;min-width:0}.kaching-bundles .kaching-bundles__choose-multiple-gifts__subtitle{font-size:14px;font-weight:400;color:var(--kaching-choose-multiple-gifts-text-color, #000)}.kaching-bundles .kaching-bundles__choose-multiple-gifts__product-price-container{display:flex;gap:10px}.kaching-bundles .kaching-bundles__choose-multiple-gifts__product-price{font-size:14px;font-weight:650;color:var(--kaching-choose-multiple-gifts-price-color, #f04438)}.kaching-bundles .kaching-bundles__choose-multiple-gifts__product-compare-at-price{font-size:14px;font-weight:650;text-decoration:line-through;color:var(--kaching-choose-multiple-gifts-compare-at-price-color, #667085)}.kaching-bundles .kaching-bundles__choose-multiple-gifts__product-button{-webkit-appearance:none;-moz-appearance:none;appearance:none;flex-shrink:0;display:flex;justify-content:center;align-items:center;border:none;font-weight:600;padding:10px 12px;line-height:1.4;border-radius:8px;cursor:pointer;font-size:var(--kaching-choose-multiple-gifts-button-size, 16px);background-color:var(--kaching-choose-multiple-gifts-button-color, #7f56d9);color:var(--kaching-choose-multiple-gifts-button-text-color, #fff)}@media (width <= 500px){.kaching-bundles .kaching-bundles__choose-multiple-gifts__product-button{flex:1}}.kaching-bundles .kaching-bundles__choose-multiple-gifts__product-button--disabled{background-color:#eaecf0;color:#98a2b3;cursor:not-allowed}.kaching-bundles .kaching-bundles__choose-multiple-gifts__product-button--selected{display:flex;align-items:center;gap:8px;background-color:#fff;color:#414651;border:1px solid #d5d7da}.kaching-bundles .kaching-bundles__choose-multiple-gifts__footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px;margin-top:16px;padding:16px;border-top:1px solid #e5e5e3;flex-shrink:0}.kaching-bundles .kaching-bundles__choose-multiple-gifts__footer-text{font-size:14px;font-weight:400;color:#535862;flex:1;min-width:0;overflow-wrap:break-word}.kaching-bundles .kaching-bundles__choose-multiple-gifts__footer-buttons{display:flex;gap:8px;flex:1;min-width:0;flex-shrink:0}.kaching-bundles .kaching-bundles__choose-multiple-gifts__footer-button{-webkit-appearance:none;-moz-appearance:none;appearance:none;border:none;height:40px;min-width:80px;font-size:14px;font-weight:600;border-radius:8px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex:1;box-shadow:0 1px 2px #0a0d120d}.kaching-bundles .kaching-bundles__choose-multiple-gifts__footer-button--cancel{background-color:#fff;border:1px solid #d5d7da;color:#414651}.kaching-bundles .kaching-bundles__choose-multiple-gifts__footer-button--confirm{background-color:#000;color:#fff}.kaching-bundles .kaching-bundles__choose-multiple-gifts__footer-button--confirm:disabled{background-color:#eaecf0;border:1px solid #e9eaeb;color:#98a2b3;cursor:not-allowed}.kaching-bundles .kaching-bundles__choose-multiple-gifts__product-actions{display:flex;align-items:center;gap:12px;flex-shrink:0}@media (width <= 600px){.kaching-bundles .kaching-bundles__choose-multiple-gifts__product-actions{gap:8px}}@media (width <= 500px){.kaching-bundles .kaching-bundles__choose-multiple-gifts__product-actions{flex-direction:row-reverse;justify-content:space-between;flex-shrink:1}}.kaching-bundles .kaching-bundles__choose-multiple-gifts__gift-quantity{display:flex;align-items:center;justify-content:space-between;width:72px;height:42px;border:1px solid #d6d6d6;border-radius:8px;overflow:hidden}.kaching-bundles .kaching-bundles__choose-multiple-gifts__gift-quantity-button{all:unset;display:flex;align-items:center;justify-content:center;width:28px;height:100%;cursor:pointer;color:#424242}.kaching-bundles .kaching-bundles__choose-multiple-gifts__gift-quantity-button[aria-disabled=true]{opacity:.4;cursor:not-allowed}.kaching-bundles .kaching-bundles__choose-multiple-gifts__gift-quantity-button img{filter:brightness(0) saturate(100%) invert(24%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(96%) contrast(89%)}.kaching-bundles .kaching-bundles__choose-multiple-gifts__gift-quantity-value{font-size:14px;font-weight:600;color:#414651}body:has(.kaching-bundles__choose-multiple-gifts-modal){overflow:hidden}.kaching-bundles .kaching-bundles__mix-and-match-choose-product-modal{position:fixed;z-index:9999;inset:0;display:flex;align-items:center;overflow-y:auto;padding:10px;text-align:start;line-height:1.4;background-color:var(--kaching-mix-and-match-choose-product-overlay-color, rgba(0, 0, 0, .5))}.kaching-bundles .kaching-bundles__mix-and-match-choose-product-modal__content{position:relative;z-index:10000;margin:auto;min-width:min(470px,95%);max-width:700px;width:100%}.kaching-bundles .kaching-bundles__mix-and-match-choose-product{display:flex;flex-direction:column;padding:16px;border-radius:10px;background-color:#fff}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__header{display:flex;align-items:center;justify-content:space-between;margin-block:2px 18px;color:var(--kaching-mix-and-match-choose-product-text-color, #000)}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__heading{margin:0;font-weight:650;font-size:16px}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__close{all:unset;display:flex;align-items:center;justify-content:center;margin-inline-end:-6px;width:24px;height:24px;cursor:pointer}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__products{display:flex;flex-direction:column;gap:16px}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__empty-state{display:flex;flex-direction:column;align-items:center;text-align:center;color:#4b5565}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__product{display:flex;align-items:center;justify-content:space-between;gap:20px}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__product-container{display:flex;align-items:center;gap:12px;min-width:0}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__product-image-link{display:flex;flex-shrink:0}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__product-image{display:flex;border-radius:8px;border:1px solid #e5e5e3;-o-object-fit:contain;object-fit:contain;height:auto;width:var(--kaching-mix-and-match-choose-product-photo-size, 100px);max-height:calc(var(--kaching-mix-and-match-choose-product-photo-size, 100px) * 2)}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__product-content{display:flex;flex-direction:column;gap:4px;min-width:0}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__product-link{text-decoration:none}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__product-title{overflow-wrap:break-word;font-weight:650;font-size:var(--kaching-mix-and-match-choose-product-text-size, 14px);color:var(--kaching-mix-and-match-choose-product-text-color, #000)}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__subtitle{font-size:14px;font-weight:400;color:var(--kaching-mix-and-match-choose-product-text-color, #000)}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__product-price-container{display:flex;gap:10px}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__product-price{font-size:14px;font-weight:650;color:var(--kaching-mix-and-match-choose-product-price-color, #f04438)}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__product-compare-at-price{font-size:14px;font-weight:650;text-decoration:line-through;color:var(--kaching-mix-and-match-choose-product-compare-at-price-color, #667085)}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__product-option-names.kaching-bundles__bar-variant-names,.kaching-bundles .kaching-bundles__mix-and-match-choose-product__product-variant-name.kaching-bundles__single-variant-name{color:inherit;margin-block:0}.kaching-bundles .kaching-bundles__mix-and-match-choose-product__product-button{-webkit-appearance:none;-moz-appearance:none;appearance:none;flex-shrink:0;border:none;font-weight:600;padding:12px;line-height:1.2;border-radius:8px;cursor:pointer;font-size:var(--kaching-mix-and-match-choose-product-button-size, 16px);background-color:var(--kaching-mix-and-match-choose-product-button-color, #7f56d9);color:var(--kaching-mix-and-match-choose-product-button-text-color, #fff)}body:has(.kaching-bundles__mix-and-match-choose-product-modal){overflow:hidden}.kaching-bundles .kaching-bundles__bar-collection-products{display:flex;flex-direction:column;gap:5px;margin-top:5px}.kaching-bundles .kaching-bundles__collection-product{display:flex;gap:16px;align-items:center;justify-content:space-between}.kaching-bundles .kaching-bundles__collection-product .kaching-bundles__bar-variant-names{display:none;margin-block:0}.kaching-bundles .kaching-bundles__collection-product__image--default{background-color:#fff;border:1px solid #e9e9e9;color:#000}.kaching-bundles .kaching-bundles__collection-product--require-selection{padding:8px;border-radius:12px;background-color:var(--kaching-collection-breaks-require-selection-background-color)}.kaching-bundles .kaching-bundles__collection-product--require-selection .kaching-bundles__collection-product__image--default{border-color:var(--kaching-collection-breaks-require-selection-text-color);color:var(--kaching-collection-breaks-require-selection-text-color)}.kaching-bundles .kaching-bundles__collection-breaks-alert{display:flex;align-items:center;gap:8px;margin-top:10px;padding:8px 12px;border-radius:12px;font-size:12px;background-color:var(--kaching-collection-breaks-require-selection-background-color, rgb(254, 228, 226));color:var(--kaching-collection-breaks-require-selection-text-color, rgb(240, 68, 56))}.kaching-bundles .kaching-bundles__collection-breaks-alert__icon{flex-shrink:0;width:16px;height:16px}.kaching-bundles .kaching-bundles__collection-product__main{display:flex;gap:16px;align-items:center;min-width:0}.kaching-bundles .kaching-bundles__collection-product__content{display:flex;flex-direction:column;gap:3px;min-width:0}.kaching-bundles .kaching-bundles__collection-product__link{display:flex;flex-shrink:0;text-decoration:none}.kaching-bundles .kaching-bundles__collection-product__image{flex-shrink:0;-o-object-fit:contain;object-fit:contain;height:auto;width:var(--kaching-collection-breaks-product-photo-size, 40px);border-radius:var(--kaching-collection-breaks-image-border-radius, 0)}.kaching-bundles .kaching-bundles__collection-product__title{font-size:16px;color:var(--kaching-collection-breaks-product-title-color, #000)}.kaching-bundles .kaching-bundles__collection-product__choose-product-image{cursor:pointer;line-height:0}.kaching-bundles .kaching-bundles__collection-product__choose-product-button{cursor:pointer;color:#fff;font-size:12px;line-height:1.4;padding:6px 14px;border-radius:8px;background-color:var(--kaching-collection-breaks-button-color, #333)}.kaching-bundles .kaching-bundles__collection-product__remove-button{display:flex;align-items:center;justify-content:center;height:24px;width:24px;cursor:pointer}.kaching-bundles .kaching-bundles__choose-product-modal{position:fixed;z-index:9999;inset:0;display:flex;align-items:center;overflow-y:auto;padding:10px;text-align:start;line-height:1.4;background-color:var(--kaching-choose-product-overlay-color, rgba(0, 0, 0, .5))}.kaching-bundles .kaching-bundles__choose-product-modal__content{position:relative;z-index:10000;margin:auto;min-width:min(470px,95%);max-width:700px;width:100%}.kaching-bundles .kaching-bundles__choose-product{display:flex;flex-direction:column;padding:16px;border-radius:10px;background-color:#fff}.kaching-bundles .kaching-bundles__choose-product__header{display:flex;align-items:center;justify-content:space-between;margin-block:2px 18px;color:var(--kaching-choose-product-text-color, #000)}.kaching-bundles .kaching-bundles__choose-product__heading{margin:0;font-weight:650;font-size:16px}.kaching-bundles .kaching-bundles__choose-product__close{all:unset;display:flex;align-items:center;justify-content:center;margin-inline-end:-6px;width:24px;height:24px;cursor:pointer}.kaching-bundles .kaching-bundles__choose-product__products{display:flex;flex-direction:column;gap:16px}.kaching-bundles .kaching-bundles__choose-product__controls{display:flex;align-items:center;gap:10px;margin-bottom:14px}.kaching-bundles .kaching-bundles__choose-product__search-field{position:relative;flex:1 1 auto;min-width:0}.kaching-bundles .kaching-bundles__choose-product__search-icon{position:absolute;top:50%;left:12px;transform:translateY(-50%);width:16px;height:16px;pointer-events:none}.kaching-bundles .kaching-bundles__choose-product__search-input{box-sizing:border-box;width:100%;padding:10px 12px 10px 36px;border:1px solid #d5d7da;border-radius:8px;font-size:14px;color:var(--kaching-choose-product-text-color, #000);background-color:#fff}.kaching-bundles .kaching-bundles__choose-product__sort{position:relative;flex-shrink:0}.kaching-bundles .kaching-bundles__choose-product__sort-button{display:inline-flex;align-items:center;gap:8px;padding:10px 12px;border:1px solid #d5d7da;border-radius:8px;background:#fff;color:var(--kaching-choose-product-text-color, #000);font-size:14px;line-height:1;cursor:pointer}.kaching-bundles .kaching-bundles__choose-product__sort-icon{width:16px;height:16px;display:block}.kaching-bundles .kaching-bundles__choose-product__sort-menu{position:absolute;top:calc(100% + 6px);right:0;z-index:2;min-width:210px;display:flex;flex-direction:column;border:1px solid #d5d7da;border-radius:10px;background:#fff;box-shadow:0 8px 24px #10182824;overflow:hidden}.kaching-bundles .kaching-bundles__choose-product__sort-option{display:flex;align-items:center;justify-content:space-between;gap:12px;border:none;background:#fff;text-align:start;padding:10px 12px;font-size:14px;color:var(--kaching-choose-product-text-color, #000);cursor:pointer}.kaching-bundles .kaching-bundles__choose-product__sort-option-check{flex-shrink:0;width:16px;height:16px;display:block}.kaching-bundles .kaching-bundles__choose-product__sort-option:hover{background:#f8fafc}.kaching-bundles .kaching-bundles__choose-product__empty-state{display:flex;flex-direction:column;align-items:center;text-align:center;color:#4b5565}.kaching-bundles .kaching-bundles__choose-product__empty-state-icon-wrapper{display:flex;align-items:center;justify-content:center;width:48px;height:48px;margin-bottom:16px}.kaching-bundles .kaching-bundles__choose-product__empty-state-icon{width:48px;height:48px}.kaching-bundles .kaching-bundles__choose-product__empty-state-title{font-size:18px;font-weight:500;color:#181d27}.kaching-bundles .kaching-bundles__choose-product__empty-state-description{margin-top:8px;font-size:14px;color:#535862}.kaching-bundles .kaching-bundles__choose-product__empty-state-clear-button{margin-top:16px;padding:10px 16px;border:1px solid #d5d7da;border-radius:8px;background:#fff;color:#414651;font-size:14px;font-weight:600}.kaching-bundles .kaching-bundles__choose-product__product{display:flex;align-items:center;justify-content:space-between;gap:20px}.kaching-bundles .kaching-bundles__choose-product__product-container{display:flex;align-items:center;gap:12px;min-width:0}.kaching-bundles .kaching-bundles__choose-product__product-image-link{display:flex;flex-shrink:0}.kaching-bundles .kaching-bundles__choose-product__product-image{display:flex;border-radius:8px;border:1px solid #e5e5e3;-o-object-fit:contain;object-fit:contain;height:auto;width:var(--kaching-choose-product-photo-size, 100px);max-height:calc(var(--kaching-choose-product-photo-size, 100px) * 2)}.kaching-bundles .kaching-bundles__choose-product__product-content{display:flex;flex-direction:column;gap:4px;min-width:0}.kaching-bundles .kaching-bundles__choose-product__product-link{text-decoration:none}.kaching-bundles .kaching-bundles__choose-product__product-title{overflow-wrap:break-word;font-weight:650;font-size:var(--kaching-choose-product-text-size, 14px);color:var(--kaching-choose-product-text-color, #000)}.kaching-bundles .kaching-bundles__choose-product__subtitle{font-size:14px;font-weight:400;color:var(--kaching-choose-product-text-color, #000)}.kaching-bundles .kaching-bundles__choose-product__product-price-container{display:flex;gap:10px}.kaching-bundles .kaching-bundles__choose-product__product-price{font-size:14px;font-weight:650;color:var(--kaching-choose-product-price-color, #f04438)}.kaching-bundles .kaching-bundles__choose-product__product-compare-at-price{font-size:14px;font-weight:650;text-decoration:line-through;color:var(--kaching-choose-product-compare-at-price-color, #667085)}.kaching-bundles .kaching-bundles__choose-product__product-option-names.kaching-bundles__bar-variant-names,.kaching-bundles .kaching-bundles__choose-product__product-variant-name.kaching-bundles__single-variant-name{color:inherit;margin-block:0}.kaching-bundles .kaching-bundles__choose-product__product-button{-webkit-appearance:none;-moz-appearance:none;appearance:none;flex-shrink:0;border:none;font-weight:600;padding:12px;line-height:1.2;border-radius:8px;cursor:pointer;font-size:var(--kaching-choose-product-button-size, 16px);background-color:var(--kaching-choose-product-button-color, #7f56d9);color:var(--kaching-choose-product-button-text-color, #fff)}body:has(.kaching-bundles__choose-product-modal){overflow:hidden}.kaching-bundles .kaching-bundles__free-gift{display:flex;align-items:center;justify-content:space-between;margin-inline:1px;padding-block:7px;padding-inline:8px calc(15px * var(--block-spacing, 1) + 5px);gap:5px 10px;background-color:var(--kaching-free-gift-background-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__free-gift:last-child{margin-block-end:1px;border-end-start-radius:calc(var(--bar-border-radius) - 1px);border-end-end-radius:calc(var(--bar-border-radius) - 1px)}.kaching-bundles .kaching-bundles__free-gift.kaching-bundles__free-gift--out-of-stock{opacity:.3}.kaching-bundles .kaching-bundles__free-gift__link{pointer-events:none}.kaching-bundles .kaching-bundles__free-gift__main{display:flex;align-items:center;gap:calc(5px + 5px * var(--block-spacing, 1));min-width:0;flex:1}.kaching-bundles .kaching-bundles__free-gift__main:has(.kaching-bundles__swatch-buttons){overflow-x:auto}.kaching-bundles .kaching-bundles__free-gift__content{display:flex;align-items:center;gap:5px 15px;flex-wrap:wrap;min-width:0;flex:1}.kaching-bundles .kaching-bundles__free-gift__content--clickable{cursor:pointer}.kaching-bundles .kaching-bundles__free-gift__add-button{all:unset;display:flex;cursor:pointer;line-height:0;padding:4px;margin:-4px -4px -4px -6px;color:var(--kaching-free-gift-text-color, #000)}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__free-gift__add-button{color:var(--kaching-free-gift-selected-text-color, #fff)}.kaching-bundles .kaching-bundles__free-gift__text{color:var(--kaching-free-gift-text-color, #000);font-size:var(--kaching-free-gift-font-size, 13px);font-weight:var(--kaching-free-gift-font-weight, bold);font-style:var(--kaching-free-gift-font-style, normal)}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__free-gift__text{color:var(--kaching-free-gift-selected-text-color, #fff)}.kaching-bundles .kaching-bundles__free-gift__image{display:flex;flex-shrink:0;width:auto;height:var(--kaching-free-gift-image-height, 30px);border-radius:var(--kaching-free-gift-image-border-radius, 0)}.kaching-bundles .kaching-bundles__free-gift__full-price{flex-shrink:0;text-decoration:line-through;font-size:calc(var(--kaching-free-gift-font-size, 13px) - 1px);font-weight:var(--bar-subtitle-font-weight);font-style:var(--bar-subtitle-font-style);color:var(--kaching-free-gift-text-color, #000)}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__free-gift__full-price{color:var(--kaching-free-gift-selected-text-color, #fff)}.kaching-bundles .kaching-bundles__free-gift__divider{height:1px;display:flex}.kaching-bundles .kaching-bundles__free-gift-summary{gap:8px;justify-content:flex-start}.kaching-bundles .kaching-bundles__free-gift-summary__images{display:flex;flex-shrink:0;align-items:center}.kaching-bundles .kaching-bundles__free-gift-summary__image{display:flex;flex-shrink:0;width:auto;height:var(--kaching-free-gift-image-height, 30px);border-radius:var(--kaching-free-gift-image-border-radius, 0);margin-inline-start:-8px;border:1px solid var(--kaching-free-gift-background-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__free-gift-summary__image:first-child{margin-inline-start:0}.kaching-bundles .kaching-bundles__free-gift-summary__image--no-border{border-color:transparent}.kaching-bundles .kaching-bundles__upsell{display:flex;align-items:center;justify-content:space-between;position:relative;padding-block:7px;padding-inline:8px calc(15px * var(--block-spacing, 1) + 5px);margin-inline:1px;gap:5px 10px;background-color:var(--kaching-upsell-background-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__upsell:last-child{margin-block-end:1px;border-end-start-radius:calc(var(--bar-border-radius) - 1px);border-end-end-radius:calc(var(--bar-border-radius) - 1px)}.kaching-bundles .kaching-bundles__upsell.kaching-bundles__upsell--out-of-stock{opacity:.3}.kaching-bundles .kaching-bundles__upsell--badge-border-all{margin:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__upsell--badge-border-top{margin-top:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__upsell--badge-border-bottom{margin-bottom:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__upsell--badge-border-left{min-height:var(--badge-border-min-length, auto);margin-left:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__upsell--badge-border-right{min-height:var(--badge-border-min-length, auto);margin-right:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__upsell .kaching-bundles__badge-border--all{inset:calc(-1 * var(--badge-border-thickness, 22px))}.kaching-bundles .kaching-bundles__upsell .kaching-bundles__badge-border--top{inset:calc(-1 * var(--badge-border-thickness, 22px)) 0 auto;height:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__upsell .kaching-bundles__badge-border--bottom{inset:auto 0 calc(-1 * var(--badge-border-thickness, 22px));height:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__upsell .kaching-bundles__badge-border--left{inset:0 auto 0 calc(-1 * var(--badge-border-thickness, 22px));width:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__upsell .kaching-bundles__badge-border--right{inset:0 calc(-1 * var(--badge-border-thickness, 22px)) 0 auto;width:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__upsell__main{display:flex;align-items:center;gap:calc(5px + 5px * var(--block-spacing, 1));min-width:0;flex:1}.kaching-bundles .kaching-bundles__upsell__content{display:flex;align-items:center;gap:5px 15px;flex-wrap:wrap;min-width:0;flex:1}.kaching-bundles .kaching-bundles__upsell__link{display:flex;flex-shrink:0}.kaching-bundles .kaching-bundles__upsell__image{width:auto;height:var(--kaching-upsell-image-height, 30px);border-radius:var(--kaching-upsell-image-border-radius, 0)}.kaching-bundles .kaching-bundles__upsell__checkbox{all:unset;display:flex;flex-shrink:0;width:16px;height:16px;align-items:center;justify-content:center;cursor:pointer;background-color:#fff;margin-inline-end:4px;color:var(--bar-selected-border-color);border-width:2px;border-style:solid;border-color:var(--bar-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__upsell__checkbox.kaching-bundles__upsell__checkbox--selected{border-color:var(--bar-selected-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__upsell__text{display:flex;min-height:30px;align-items:center;cursor:pointer;overflow-wrap:break-word;color:var(--kaching-upsell-text-color, #000);font-size:var(--kaching-upsell-font-size, 13px);font-weight:var(--kaching-upsell-font-weight, bold);font-style:var(--kaching-upsell-font-style, normal)}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__upsell__text{color:var(--kaching-upsell-selected-text-color, #000)}.kaching-bundles .kaching-bundles__upsell__pricing{align-items:flex-end;display:flex;flex-direction:column;flex-shrink:0}.kaching-bundles .kaching-bundles__upsell__pricing-row{display:flex;align-items:baseline;gap:6px}.kaching-bundles .kaching-bundles__upsell__price{font-size:var(--kaching-upsell-font-size, 13px);font-weight:var(--bar-title-font-weight);font-style:var(--bar-title-font-style);color:var(--bar-price-color, #000)}.kaching-bundles .kaching-bundles__upsell__pricing-row--secondary .kaching-bundles__upsell__price{font-size:calc(var(--kaching-upsell-font-size, 13px) - 1px)}.kaching-bundles .kaching-bundles__upsell__full-price,.kaching-bundles .kaching-bundles__upsell__unit-price{font-size:calc(var(--kaching-upsell-font-size, 13px) - 1px);font-weight:var(--bar-subtitle-font-weight);font-style:var(--bar-subtitle-font-style);color:var(--bar-full-price-color, #555)}.kaching-bundles .kaching-bundles__upsell__full-price{text-decoration:line-through}.kaching-bundles .kaching-bundles__upsell__unit-price{text-transform:uppercase}.kaching-bundles .kaching-bundles__bars--horizontal .kaching-bundles__free-gift{flex-direction:column;padding-inline-end:8px}.kaching-bundles .kaching-bundles__bars--horizontal .kaching-bundles__upsell{flex-direction:column}.kaching-bundles .kaching-bundles__bars--horizontal .kaching-bundles__upsell__pricing{flex-direction:row;gap:5px;align-items:center}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__free-gift{margin-inline:2px;padding-block:7px 6px;padding-inline:7px calc(15px * var(--block-spacing, 1) + 4px);background-color:var(--kaching-free-gift-selected-background-color, #000)}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__free-gift:last-child{margin-block-end:2px;border-end-start-radius:calc(var(--bar-border-radius) - 2px);border-end-end-radius:calc(var(--bar-border-radius) - 2px)}.kaching-bundles .kaching-bundles__bar-container--badge-border-all .kaching-bundles__free-gift:last-child,.kaching-bundles .kaching-bundles__bars--badge-border-all .kaching-bundles__free-gift:last-child{margin-inline:0;margin-block-end:0;border-end-start-radius:var(--bar-border-radius);border-end-end-radius:var(--bar-border-radius)}.kaching-bundles .kaching-bundles__bar-container--badge-border-bottom .kaching-bundles__free-gift:last-child{border-end-start-radius:0;border-end-end-radius:0}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__upsell{margin-inline:2px;padding-block:7px 6px;padding-inline:7px calc(15px * var(--block-spacing, 1) + 4px);background-color:var(--kaching-upsell-selected-background-color, rgba(0, 0, 0, .2))}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__upsell:last-child{margin-block-end:2px;border-end-start-radius:calc(var(--bar-border-radius) - 2px);border-end-end-radius:calc(var(--bar-border-radius) - 2px)}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__upsell--badge-border-all,.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__upsell--badge-border-left{margin-left:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__upsell--badge-border-all,.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__upsell--badge-border-right{margin-right:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__upsell--badge-border-all:last-child,.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__upsell--badge-border-bottom:last-child{margin-block-end:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__deal-bar-progressive-gifts{border-end-start-radius:var(--bar-border-radius);border-end-end-radius:var(--bar-border-radius)}.kaching-bundles .kaching-bundles__deal-bar-progressive-gift{display:flex;align-items:center;justify-content:space-between;margin-inline:1px;padding-block:7px;padding-inline:8px calc(15px * var(--block-spacing, 1) + 5px);gap:5px 10px;background-color:var(--kaching-deal-bar-progressive-gift-background-color, var(--bar-border-color, #fff))}.kaching-bundles .kaching-bundles__deal-bar-progressive-gift:last-child{margin-block-end:1px;border-end-start-radius:calc(var(--bar-border-radius) - 1px);border-end-end-radius:calc(var(--bar-border-radius) - 1px)}.kaching-bundles .kaching-bundles__deal-bar-progressive-gift__link{pointer-events:none}.kaching-bundles .kaching-bundles__deal-bar-progressive-gift__main{display:flex;align-items:center;gap:calc(5px + 5px * var(--block-spacing, 1));min-width:0;flex:1}.kaching-bundles .kaching-bundles__deal-bar-progressive-gift__main:has(.kaching-bundles__swatch-buttons){overflow-x:auto}.kaching-bundles .kaching-bundles__deal-bar-progressive-gift__content{display:flex;align-items:center;gap:5px 15px;flex-wrap:wrap;min-width:0;flex:1}.kaching-bundles .kaching-bundles__deal-bar-progressive-gift__image{display:flex;flex-shrink:0;width:auto;height:var(--kaching-deal-bar-progressive-gift-image-size, 40px);border-radius:var(--kaching-deal-bar-progressive-gift-corner-radius, 0)}.kaching-bundles .kaching-bundles__deal-bar-progressive-gift__image--locked-product{opacity:.4}.kaching-bundles .kaching-bundles__deal-bar-progressive-gift__text{color:var(--kaching-deal-bar-progressive-gift-text-color, #000);font-size:var(--kaching-deal-bar-progressive-gift-text-size, 14px)}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__deal-bar-progressive-gift__text{color:var(--kaching-deal-bar-progressive-gift-selected-text-color, #fff);font-weight:500}.kaching-bundles .kaching-bundles__deal-bar-progressive-gift__labels{display:flex;align-items:center;gap:5px}.kaching-bundles .kaching-bundles__deal-bar-progressive-gift__label{background-color:var(--kaching-deal-bar-progressive-gift-label-background-color);color:var(--kaching-deal-bar-progressive-gift-label-text-color);font-size:var(--kaching-deal-bar-progressive-gift-label-text-size, 12px);padding:2px 8px;border-radius:16px;white-space:nowrap;font-weight:500}.kaching-bundles .kaching-bundles__deal-bar-progressive-gift__label-crossed-out{text-decoration:line-through}.kaching-bundles .kaching-bundles__deal-bar-progressive-gift__lock-icon{display:flex;align-items:center;justify-content:center;color:var(--kaching-deal-bar-progressive-gift-locked-icon-color, #667085)}.kaching-bundles .kaching-bundles__deal-bar-progressive-gift__lock-icon svg{width:auto;height:100%}.kaching-bundles .kaching-bundles__deal-bar-progressive-gift--locked .kaching-bundles__deal-bar-progressive-gift__text{color:var(--kaching-deal-bar-progressive-gift-locked-text-color, #555);font-size:var(--kaching-deal-bar-progressive-gift-locked-text-size, 14px)}.kaching-bundles .kaching-bundles__deal-bar-progressive-gift--out-of-stock{opacity:.3}.kaching-bundles .kaching-bundles__deal-bar-progressive-gift--locked .kaching-bundles__deal-bar-progressive-gift__label{background-color:var(--kaching-deal-bar-progressive-gift-locked-label-background-color);color:var(--kaching-deal-bar-progressive-gift-locked-label-text-color);font-size:var(--kaching-deal-bar-progressive-gift-locked-label-text-size, 12px)}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__deal-bar-progressive-gift{margin-inline:2px;padding-block:7px 6px;padding-inline:7px calc(15px * var(--block-spacing, 1) + 4px);background-color:var(--kaching-deal-bar-progressive-gift-selected-background-color, var(--bar-selected-border-color))}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__deal-bar-progressive-gift:last-child{margin-block-end:2px;border-end-start-radius:calc(var(--bar-border-radius) - 2px);border-end-end-radius:calc(var(--bar-border-radius) - 2px)}.kaching-bundles .kaching-bundles__product-personalisation{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;gap:10px;background-color:#fafafa;border-radius:calc(var(--bar-border-radius, 10px) - 4px);border:1px dashed #d6d6d6;margin-top:12px;cursor:pointer}.kaching-bundles .kaching-bundles__product-personalisation--filled{border-style:solid}.kaching-bundles .kaching-bundles__product-personalisation--required-error{border-style:solid;border-color:var(--kaching-product-personalisation-error-color, rgb(240, 68, 56))}.kaching-bundles .kaching-bundles__product-personalisation__main{display:flex;align-items:center;gap:10px;min-width:0;flex:1}.kaching-bundles .kaching-bundles__product-personalisation__image-wrapper{display:flex;align-items:center;justify-content:center;flex-shrink:0;width:var(--kaching-product-personalisation-image-height, 40px);height:var(--kaching-product-personalisation-image-height, 40px);background-color:#fff;border-radius:calc(var(--bar-border-radius, 10px) - 6px);border:1px solid #d6d6d6}.kaching-bundles .kaching-bundles__product-personalisation__image{display:flex;width:100%;height:100%;-o-object-fit:cover;object-fit:cover}.kaching-bundles .kaching-bundles__product-personalisation__image--default{width:70%;height:70%;-o-object-fit:contain;object-fit:contain;opacity:.7;color:#000}.kaching-bundles .kaching-bundles__product-personalisation__content{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.kaching-bundles .kaching-bundles__product-personalisation__title{color:#000;font-size:14px;font-weight:600;font-style:normal}.kaching-bundles .kaching-bundles__product-personalisation__subtitle{color:#555;font-size:13px;font-weight:400;font-style:normal}.kaching-bundles .kaching-bundles__product-personalisation__pricing{display:flex;flex-direction:column;align-items:flex-end;flex-shrink:0;gap:2px}.kaching-bundles .kaching-bundles__product-personalisation__price{font-size:14px;font-weight:500;font-style:normal;color:#000}.kaching-bundles .kaching-bundles__product-personalisation__compare-at-price{font-size:12px;font-weight:400;font-style:normal;color:#888;line-height:1.2;text-decoration:line-through}.kaching-bundles .kaching-bundles__product-personalisation__price .kaching-bundles__product-personalisation__unit-label{font-size:calc(var(--kaching-bundles-unit-label-font-size, 14px) - 4px);font-weight:var(--kaching-bundles-unit-label-font-weight, normal);font-style:var(--kaching-bundles-unit-label-font-style, normal)}.kaching-bundles .kaching-bundles__bars--horizontal .kaching-bundles__product-personalisation{flex-direction:column;align-items:stretch;text-align:center}.kaching-bundles .kaching-bundles__bars--horizontal .kaching-bundles__product-personalisation__main{flex-direction:column}.kaching-bundles .kaching-bundles__bars--horizontal .kaching-bundles__product-personalisation__pricing{flex-direction:row;justify-content:center;gap:8px;align-items:baseline}.kaching-bundles .kaching-bundles__personalisation-modal-overlay{position:fixed;z-index:9999;inset:0;display:flex;align-items:center;overflow-y:auto;padding:10px;text-align:start;line-height:1.4;background-color:var(--kaching-product-personalisation-overlay-color, rgba(0, 0, 0, .5))}.kaching-bundles .kaching-bundles__personalisation-modal-overlay--inline{position:relative;z-index:auto;inset:auto;padding:20px;border-radius:var(--kaching-product-personalisation-radius, 16px)}.kaching-bundles .kaching-bundles__personalisation-modal-overlay__content{position:relative;z-index:10000;margin:auto;min-width:min(470px,95%);max-width:700px;width:100%}.kaching-bundles .kaching-bundles__personalisation-modal{display:flex;flex-direction:column;padding:var(--kaching-product-personalisation-gap-0, 20px);border-radius:var(--kaching-product-personalisation-radius, 16px);background-color:#fff}.kaching-bundles .kaching-bundles__personalisation-modal__header{display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--kaching-product-personalisation-gap-0, 20px);color:var(--kaching-product-personalisation-primary-text-color, rgb(0, 0, 0))}.kaching-bundles .kaching-bundles__personalisation-modal__heading{margin:0;font-weight:650;font-size:var(--kaching-product-personalisation-font-0, 24px)}.kaching-bundles .kaching-bundles__personalisation-modal__close{all:unset;display:flex;align-items:center;justify-content:center;margin-inline-end:-6px;width:24px;height:24px;cursor:pointer}.kaching-bundles .kaching-bundles__personalisation-modal__items{display:flex;flex-direction:column;gap:var(--kaching-product-personalisation-gap-1, 16px);padding:var(--kaching-product-personalisation-gap-1, 16px);border:1px solid #e9e9e9;border-radius:calc(var(--kaching-product-personalisation-radius, 16px) - 4px)}.kaching-bundles .kaching-bundles__personalisation-modal__item{display:flex;flex-direction:column;gap:var(--kaching-product-personalisation-gap-2, 12px)}.kaching-bundles .kaching-bundles__personalisation-modal__item-info{display:flex;align-items:center;gap:var(--kaching-product-personalisation-gap-2, 12px)}.kaching-bundles .kaching-bundles__personalisation-modal__item-image-wrapper{flex-shrink:0;width:var(--kaching-product-personalisation-image-size, 48px);height:var(--kaching-product-personalisation-image-size, 48px);border-radius:calc(var(--kaching-product-personalisation-radius, 16px) - 4px - 4px);border:1px solid #e9e9e9;overflow:hidden}.kaching-bundles .kaching-bundles__personalisation-modal__item-image{width:100%;height:100%;-o-object-fit:contain;object-fit:contain}.kaching-bundles .kaching-bundles__personalisation-modal__item-details{display:flex;flex-direction:column;gap:2px;min-width:0}.kaching-bundles .kaching-bundles__personalisation-modal__item-title{font-size:var(--kaching-product-personalisation-text-size, 16px);font-weight:600;color:var(--kaching-product-personalisation-primary-text-color, rgb(0, 0, 0))}.kaching-bundles .kaching-bundles__personalisation-modal__item-variant{font-size:var(--kaching-product-personalisation-font-3, 12px);color:var(--kaching-product-personalisation-secondary-text-color, rgb(115, 115, 115))}.kaching-bundles .kaching-bundles__personalisation-modal__input-wrapper{display:flex;flex-direction:column;gap:4px}.kaching-bundles .kaching-bundles__personalisation-modal__input-container{position:relative;display:flex;align-items:center}.kaching-bundles .kaching-bundles__personalisation-modal__input-clear{all:unset;position:absolute;right:12px;display:flex;align-items:center;justify-content:center;width:16px;height:16px;cursor:pointer}.kaching-bundles .kaching-bundles__personalisation-modal__input{width:100%;padding:10px 12px;border:1px solid #e9e9e9;border-radius:calc(var(--kaching-product-personalisation-radius, 16px) - 4px - 4px);font-size:var(--kaching-product-personalisation-font-2, 16px);outline:none!important;box-shadow:none!important;box-sizing:border-box}.kaching-bundles .kaching-bundles__personalisation-modal__input:focus{border-color:#333;outline:none!important;box-shadow:none!important}.kaching-bundles .kaching-bundles__personalisation-modal__input:focus-visible{outline:2px solid #333!important;outline-offset:-1px}.kaching-bundles .kaching-bundles__personalisation-modal__input::-moz-placeholder{color:#999}.kaching-bundles .kaching-bundles__personalisation-modal__input::placeholder{color:#999}.kaching-bundles .kaching-bundles__personalisation-modal__input--with-clear{padding-right:40px}.kaching-bundles .kaching-bundles__personalisation-modal__input--error{border-color:var(--kaching-product-personalisation-error-color, rgb(240, 68, 56))}.kaching-bundles .kaching-bundles__personalisation-modal__input--error:focus{border-color:var(--kaching-product-personalisation-error-color, rgb(240, 68, 56))}.kaching-bundles .kaching-bundles__personalisation-modal__input-counter{font-size:var(--kaching-product-personalisation-font-3, 12px);color:#999}.kaching-bundles .kaching-bundles__personalisation-modal__input-counter--error{color:var(--kaching-product-personalisation-error-color, rgb(240, 68, 56))}.kaching-bundles .kaching-bundles__personalisation-modal__input-error{font-size:var(--kaching-product-personalisation-font-3, 12px);color:var(--kaching-product-personalisation-error-color, rgb(240, 68, 56))}.kaching-bundles .kaching-bundles__personalisation-modal__actions{display:flex;gap:var(--kaching-product-personalisation-gap-1, 16px);margin-top:var(--kaching-product-personalisation-gap-0, 20px)}.kaching-bundles .kaching-bundles__personalisation-modal__button{flex:1;padding:12px 16px;border-radius:calc(var(--kaching-product-personalisation-radius, 16px) - 4px - 4px);font-size:var(--kaching-product-personalisation-font-2, 16px);font-weight:500;cursor:pointer;border:none;box-shadow:0 1px 2px #0a0d120d}.kaching-bundles .kaching-bundles__personalisation-modal__button--cancel{background:#fff;color:#333;border:1px solid #d5d7da}.kaching-bundles .kaching-bundles__personalisation-modal__button--confirm{color:var(--kaching-product-personalisation-button-text-color, rgb(255, 255, 255));border:1px solid var(--kaching-product-personalisation-button-color, rgb(0, 0, 0));background:var(--kaching-product-personalisation-button-color, rgb(0, 0, 0))}.kaching-bundles .kaching-bundles__personalisation-modal__button--disabled{cursor:not-allowed;border:1px solid #e9eaeb;background:#eaecf0;color:#98a2b3}.kaching-bundles .kaching-bundles__progressive-gifts{display:flex;flex-direction:column;gap:calc(10px * var(--block-spacing, 1) + 4px);margin-top:calc(10px * var(--block-spacing, 1))}.kaching-bundles .kaching-bundles__progressive-gifts__header{display:flex;flex-direction:column}.kaching-bundles .kaching-bundles__progressive-gifts__title{color:var(--kaching-bundles-progressive-gifts-title-color, #000);text-align:var(--kaching-bundles-progressive-gifts-title-alignment, center);font-weight:var(--kaching-bundles-progressive-gifts-title-weight, bold);font-style:var(--kaching-bundles-progressive-gifts-title-style, normal);font-size:var(--kaching-bundles-progressive-gifts-title-size, 20px)}.kaching-bundles .kaching-bundles__progressive-gifts__subtitle{color:var(--kaching-bundles-progressive-gifts-subtitle-color, #000);text-align:var(--kaching-bundles-progressive-gifts-subtitle-alignment, center);font-weight:var(--kaching-bundles-progressive-gifts-subtitle-weight, 450);font-style:var(--kaching-bundles-progressive-gifts-subtitle-style, normal);font-size:var(--kaching-bundles-progressive-gifts-subtitle-size, 16px)}.kaching-bundles .kaching-bundles__progressive-gifts__gifts{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));justify-content:center;gap:calc(10px * var(--block-spacing, 1))}.kaching-bundles .kaching-bundles__progressive-gifts__gift{position:relative;display:flex;flex-direction:column;align-items:center;padding:calc(10px * var(--block-spacing, 1));gap:calc(6px * var(--block-spacing, 1));border-radius:var(--kaching-bundles-progressive-gifts-border-radius);background-color:var(--kaching-bundles-progressive-gifts-background-color);box-shadow:inset 0 0 0 2px var(--kaching-bundles-progressive-gifts-border-color, #000)}.kaching-bundles .kaching-bundles__progressive-gifts__gift.kaching-bundles__progressive-gifts__gift--locked{background-color:var(--kaching-bundles-progressive-gifts-locked-background-color);box-shadow:inset 0 0 0 1px var(--kaching-bundles-progressive-gifts-locked-border-color, rgba(0, 0, 0, .3));cursor:pointer}.kaching-bundles .kaching-bundles__progressive-gifts__gift.kaching-bundles__progressive-gifts__gift--locked:hover,.kaching-bundles .kaching-bundles__progressive-gifts__gift.kaching-bundles__progressive-gifts__gift--locked:focus{box-shadow:inset 0 0 0 2px var(--kaching-bundles-progressive-gifts-locked-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__progressive-gifts__gift.kaching-bundles__progressive-gifts__gift--locked:focus{outline:none}.kaching-bundles .kaching-bundles__progressive-gifts__gift.kaching-bundles__progressive-gifts__gift--out-of-stock{opacity:.3}.kaching-bundles .kaching-bundles__progressive-gifts__gift__content{display:flex;flex-direction:column;max-width:100%;gap:calc(6px * var(--block-spacing, 1))}.kaching-bundles .kaching-bundles__progressive-gifts__gift__image-wrapper{display:flex;flex-shrink:0;align-items:center;justify-content:center;height:var(--kaching-bundles-progressive-gifts-image-size, 100px);width:initial;max-width:100%;margin-top:max(0px,(100px - var(--kaching-bundles-progressive-gifts-image-size, 100px)) / 5);color:var(--kaching-bundles-progressive-gifts-locked-icon-color, #667085);border-radius:calc(var(--kaching-bundles-progressive-gifts-border-radius) / 2);background-color:transparent}.kaching-bundles .kaching-bundles__progressive-gifts__gift__image-wrapper svg{width:auto;height:100%}.kaching-bundles .kaching-bundles__progressive-gifts__gift__image{-o-object-fit:contain;object-fit:contain;max-height:100%;max-width:100%;border-radius:calc(var(--kaching-bundles-progressive-gifts-border-radius) / 2);width:initial}.kaching-bundles .kaching-bundles__progressive-gifts__gift__image--locked-product{opacity:.4}.kaching-bundles .kaching-bundles__progressive-gifts__gift__details{display:flex;flex-direction:column;gap:4px;align-items:center;min-width:0}.kaching-bundles .kaching-bundles__progressive-gifts__gift__details__content{display:flex;align-items:center;gap:8px}.kaching-bundles .kaching-bundles__progressive-gifts__gift__title{font-weight:500;text-align:center;color:var(--kaching-bundles-progressive-gifts-text-color, #000);font-size:var(--kaching-bundles-progressive-gifts-text-size, 14px)}.kaching-bundles .kaching-bundles__progressive-gifts__gift__title.kaching-bundles__progressive-gifts__gift__title--locked{color:var(--kaching-bundles-progressive-gifts-locked-text-color, #555);font-size:var(--kaching-bundles-progressive-gifts-locked-text-size, 14px)}.kaching-bundles .kaching-bundles__progressive-gifts__gift:not(.kaching-bundles__progressive-gifts__gift--locked) .kaching-bundles__progressive-gifts__gift__image,.kaching-bundles .kaching-bundles__progressive-gifts__gift:not(.kaching-bundles__progressive-gifts__gift--locked) .kaching-bundles__progressive-gifts__gift__title{animation:kaching-progressive-gift-unlock .6s ease-out}@keyframes kaching-progressive-gift-unlock{0%{opacity:0;transform:translateY(32px)}to{opacity:1;transform:translateY(0)}}.kaching-bundles .kaching-bundles__progressive-gifts__gift__label{display:flex;flex-direction:row;align-items:center;position:absolute;top:-8px;left:50%;transform:translate(-50%);line-height:1;gap:calc(5px * var(--block-spacing, 1));padding:calc(8px * var(--block-spacing, 1));background-color:var(--kaching-bundles-progressive-gifts-label-background-color, #eee);border-radius:var(--kaching-bundles-progressive-gifts-border-radius)}.kaching-bundles .kaching-bundles__progressive-gifts__gift__label__text{font-weight:450;color:var(--kaching-bundles-progressive-gifts-label-text-color, #777);font-size:var(--kaching-bundles-progressive-gifts-label-text-size, 12px);white-space:nowrap}.kaching-bundles .kaching-bundles__progressive-gifts__gift__label__text.kaching-bundles__progressive-gifts__gift__label__text--crossed-out{text-decoration:line-through}.kaching-bundles .kaching-bundles__progressive-gifts__gifts.kaching-bundles__progressive-gifts__gifts--vertical{display:flex;flex-direction:column}.kaching-bundles .kaching-bundles__progressive-gifts__gifts.kaching-bundles__progressive-gifts__gifts--vertical .kaching-bundles__progressive-gifts__gift{flex-direction:row;justify-content:space-between;gap:calc(10px * var(--block-spacing, 1))}.kaching-bundles .kaching-bundles__progressive-gifts__gifts.kaching-bundles__progressive-gifts__gifts--vertical .kaching-bundles__progressive-gifts__gift__content{flex-direction:row;align-items:center;gap:calc(10px * var(--block-spacing, 1))}.kaching-bundles .kaching-bundles__progressive-gifts__gifts.kaching-bundles__progressive-gifts__gifts--vertical .kaching-bundles__progressive-gifts__gift__details{align-items:flex-start}.kaching-bundles .kaching-bundles__progressive-gifts__gifts.kaching-bundles__progressive-gifts__gifts--vertical .kaching-bundles__progressive-gifts__gift__image-wrapper{margin-top:0;height:var(--kaching-bundles-progressive-gifts-image-size, 50px);width:var(--kaching-bundles-progressive-gifts-image-size, 50px)}.kaching-bundles .kaching-bundles__progressive-gifts__gifts.kaching-bundles__progressive-gifts__gifts--vertical .kaching-bundles__progressive-gifts__gift__title{text-align:start}.kaching-bundles .kaching-bundles__progressive-gifts__gifts.kaching-bundles__progressive-gifts__gifts--vertical .kaching-bundles__progressive-gifts__gift__label{position:initial;transform:none}.kaching-bundles .kaching-bundles-savings-summary{display:flex;align-items:center;justify-content:var(--kaching-bundles-savings-summary-alignment, flex-start);gap:8px;padding:12px 16px;margin-top:calc(10px * var(--block-spacing, 1));background-color:var(--kaching-bundles-savings-summary-background-color, #f5fcf7);color:var(--kaching-bundles-savings-summary-text-color, #1b5933);border-style:solid;border-color:var(--kaching-bundles-savings-summary-border-color, #457757);border-width:var(--kaching-bundles-savings-summary-border-width, 1px);border-radius:var(--kaching-bundles-savings-summary-border-radius, 8px);font-size:var(--kaching-bundles-savings-summary-title-font-size, 14px);font-style:var(--kaching-bundles-savings-summary-title-font-style, normal);font-weight:var(--kaching-bundles-savings-summary-title-font-weight, 500)}.kaching-bundles .kaching-bundles-savings-summary__icon{display:flex;align-items:center;width:1.2em;height:1.2em;flex-shrink:0;color:var(--kaching-bundles-savings-summary-icon-color, #1c5632)}.kaching-bundles .kaching-bundles-savings-summary__icon svg{width:100%;height:100%}.kaching-bundles .kaching-bundles-savings-summary__icon img{width:100%;height:100%;-o-object-fit:contain;object-fit:contain}.kaching-bundles .kaching-bundles-savings-summary__value{color:var(--kaching-bundles-savings-summary-value-color, #000000)}.kaching-bundles .kaching-bundles__scratch-off{position:relative;display:flex;flex-direction:column;gap:calc(10px * var(--block-spacing, 1));margin:calc(5px * var(--block-spacing, 1)) 0}.kaching-bundles .kaching-bundles__scratch-off>.kaching-bundles__bar{margin:0}.kaching-bundles .kaching-bundles__scratch-off--unscratched{-webkit-user-select:none;-moz-user-select:none;user-select:none}.kaching-bundles .kaching-bundles__scratch-off--unscratched .kaching-bundles__bar{pointer-events:none}.kaching-bundles .kaching-bundles__scratch-off--revealing .kaching-bundles__bar-most-popular{animation:kaching-scratch-off-badge-pop .3s cubic-bezier(.34,1.56,.64,1) both}@keyframes kaching-scratch-off-badge-pop{0%{transform:scale(.9);opacity:0}to{transform:scale(1);opacity:1}}.kaching-bundles .kaching-bundles__scratch-off--unscratched:not(.kaching-bundles__scratch-off--revealing) .kaching-bundles__bar-most-popular{visibility:hidden}.kaching-bundles .kaching-bundles__scratch-off--loading{visibility:hidden}.kaching-bundles .kaching-bundles__scratch-off-canvas{position:absolute;inset:0;width:100%;height:100%;border-radius:var(--bar-border-radius, 8px);cursor:pointer;touch-action:none;transition:opacity .3s ease-out;z-index:11}.kaching-bundles .kaching-bundles__scratch-off-canvas--revealing{opacity:0;pointer-events:none}.kaching-bundles .kaching-bundles__scratch-off-hint{position:absolute;inset:0;margin:auto;width:calc(100% - 10px);height:calc(100% - 10px);max-width:317px;max-height:143px;pointer-events:none;opacity:.4;transition:opacity .3s ease-out;z-index:12}.kaching-bundles .kaching-bundles__scratch-off-hint--hidden{opacity:0}.kaching-bundles .kaching-bundles__scratch-off-hint-path{stroke-dasharray:1200;stroke-dashoffset:1200;animation:kaching-scratch-off-hint-draw 2.8s cubic-bezier(.4,0,.2,1) infinite}@keyframes kaching-scratch-off-hint-draw{0%{stroke-dashoffset:1200;opacity:1}60%{stroke-dashoffset:0;opacity:1}80%{stroke-dashoffset:0;opacity:1}to{stroke-dashoffset:0;opacity:0}}.kaching-bundles .kaching-bundles__scratch-off-title{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:24px;color:var(--scratch-off-title-color);font-weight:700;font-size:var(--scratch-off-title-size);line-height:1.25;text-align:center;pointer-events:none;transition:opacity .3s ease-out;z-index:12}.kaching-bundles .kaching-bundles__scratch-off-title--hidden{opacity:0}.kaching-bundles .kaching-bundles-sticky-atc{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:16px;box-shadow:0 0 10px #00000040;background-color:var(--kaching-bundles-sticky-atc-background-color, #fff)}.kaching-bundles .kaching-bundles-sticky-atc .kaching-bundles-sticky-atc__content{display:flex;align-items:center;gap:16px}.kaching-bundles .kaching-bundles-sticky-atc .kaching-bundles-sticky-atc__image{display:var(--kaching-bundles-sticky-atc-image-display, block);width:auto;height:var(--kaching-bundles-sticky-atc-product-photo-size, 40px);border-radius:var(--kaching-bundles-sticky-atc-product-photo-corner-radius, 0)}.kaching-bundles .kaching-bundles-sticky-atc .kaching-bundles-sticky-atc__title{color:var(--kaching-bundles-sticky-atc-title-color, #000);font-size:var(--kaching-bundles-sticky-atc-title-font-size, 16px);font-style:var(--kaching-bundles-sticky-atc-title-font-style, normal);font-weight:var(--kaching-bundles-sticky-atc-title-font-weight, 400)}.kaching-bundles .kaching-bundles-sticky-atc .kaching-bundles-sticky-atc__button{all:unset;white-space:nowrap;cursor:pointer;background-color:var(--kaching-bundles-sticky-atc-button-color, #303030);color:var(--kaching-bundles-sticky-atc-button-text-color, #fff);font-size:var(--kaching-bundles-sticky-atc-button-font-size, 16px);font-style:var(--kaching-bundles-sticky-atc-button-font-style, normal);font-weight:var(--kaching-bundles-sticky-atc-button-font-weight, 400);padding:var(--kaching-bundles-sticky-atc-button-padding, 15px);border-radius:var(--kaching-bundles-sticky-atc-button-corner-radius, 8px)}@media (width < 750px){.kaching-bundles .kaching-bundles-sticky-atc .kaching-bundles-sticky-atc__image{display:var(--kaching-bundles-sticky-atc-image-display-mobile, var(--kaching-bundles-sticky-atc-image-display, block));height:var(--kaching-bundles-sticky-atc-product-photo-size-mobile, var(--kaching-bundles-sticky-atc-product-photo-size, 40px));border-radius:var(--kaching-bundles-sticky-atc-product-photo-corner-radius-mobile, var(--kaching-bundles-sticky-atc-product-photo-corner-radius, 0))}.kaching-bundles .kaching-bundles-sticky-atc .kaching-bundles-sticky-atc__title{font-size:var(--kaching-bundles-sticky-atc-title-font-size-mobile, var(--kaching-bundles-sticky-atc-title-font-size, 16px))}.kaching-bundles .kaching-bundles-sticky-atc .kaching-bundles-sticky-atc__button{font-size:var(--kaching-bundles-sticky-atc-button-font-size-mobile, var(--kaching-bundles-sticky-atc-button-font-size, 16px));padding:var(--kaching-bundles-sticky-atc-button-padding-mobile, var(--kaching-bundles-sticky-atc-button-padding, 15px));border-radius:var(--kaching-bundles-sticky-atc-button-corner-radius-mobile, var(--kaching-bundles-sticky-atc-button-corner-radius, 8px))}}.kaching-bundles .kaching-bundles__subscriptions.kaching-bundles__bars--horizontal.kaching-bundles__bars{grid-template-columns:repeat(2,1fr)}.kaching-bundles .kaching-bundles__subscriptions.kaching-bundles__bars--horizontal .kaching-bundles__bar-wrapper{padding:10px 7px}.kaching-bundles .kaching-bundles__subscriptions.kaching-bundles__bars--horizontal .kaching-bundles__bar-main{min-height:initial}.kaching-bundles .kaching-bundles__subscriptions.kaching-bundles__subscriptions--checkbox .kaching-bundles__bar-container{border:2px dashed var(--bar-selected-border-color, #000);box-shadow:none}.kaching-bundles .kaching-bundles__subscriptions.kaching-bundles__subscriptions--checkbox .kaching-bundles__bar-wrapper{margin:-2px}.kaching-bundles .kaching-bundles__subscriptions.kaching-bundles__subscriptions--checkbox .kaching-bundles__bar-variants{display:flex}.kaching-bundles .kaching-bundles__subscriptions .kaching-bundles__subscriptions__title{display:inline-block;overflow-wrap:break-word;font-weight:700;font-size:var(--kaching-subscriptions-title-font-size, 15px);color:var(--kaching-subscriptions-title-color, #000)}.kaching-bundles .kaching-bundles__subscriptions .kaching-bundles__subscriptions__subtitle{display:inline-block;overflow-wrap:break-word;font-size:var(--kaching-subscriptions-subtitle-font-size, 13px);color:var(--kaching-subscriptions-subtitle-color, #555)}.kaching-bundles .kaching-bundles__subscriptions .kaching-bundles__bar-price{font-size:var(--kaching-subscriptions-title-font-size, 15px);color:var(--kaching-subscriptions-title-color, #000)}.kaching-bundles .kaching-bundles__subscriptions .kaching-bundles__bar-full-price{font-size:var(--kaching-subscriptions-subtitle-font-size, 13px);color:var(--kaching-subscriptions-subtitle-color, #555)}.kaching-bundles .kaching-bundles__subscriptions .kaching-bundles__subscriptions__checkbox{all:unset;display:flex;flex-shrink:0;width:20px;height:20px;align-items:center;justify-content:center;cursor:pointer;background-color:#fff;color:var(--bar-selected-border-color);border-width:2px;border-style:solid;border-color:var(--bar-selected-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__subscriptions.kaching-bundles__subscriptions--link{display:flex;justify-content:center;align-items:center;padding:8px 0}.kaching-bundles .kaching-bundles__subscriptions .kaching-bundles__subscriptions__link{all:unset;cursor:pointer;display:inline;text-decoration:underline;text-underline-offset:3px;font-size:var(--kaching-subscriptions-title-font-size, 15px);color:var(--kaching-subscriptions-title-color, #000)}.kaching-bundles .kaching-bundles__timer{display:flex;align-items:center;background-color:var(--kaching-bundles-timer-background-color, #000);color:var(--kaching-bundles-timer-text-color, #fff);padding:10px 20px;border-radius:var(--bar-border-radius, 8px);margin-bottom:calc(8px * var(--block-spacing, 1))}.kaching-bundles .kaching-bundles__timer-title{flex:1;text-align:var(--kaching-bundles-timer-title-alignment, center);font-size:var(--kaching-bundles-timer-title-size, 13px);font-weight:var(--kaching-bundles-timer-title-font-weight, bold);font-style:var(--kaching-bundles-timer-title-font-style, normal)}.kaching-bundles .kaching-bundles__swatch-dropdown{display:flex;position:relative;min-width:0;margin:0}.kaching-bundles .kaching-bundles__swatch{display:flex;flex-shrink:0;background-size:cover;background-position:center;overflow:hidden;position:relative;width:var(--kaching-swatch-size, 20px);height:var(--kaching-swatch-size, 20px);border:1px solid var(--kaching-swatch-border-color, #c2cdd6);background-color:var(--kaching-swatch-color, #fff);background-image:var(--kaching-swatch-image-url, none);border-radius:var(--kaching-swatch-border-radius, 0)}.kaching-bundles .kaching-bundles__swatch.kaching-bundles__swatch--unavailable{border-color:#121212;opacity:.4}.kaching-bundles .kaching-bundles__swatch.kaching-bundles__swatch--unavailable:after{content:"";position:absolute;bottom:0;left:0;width:140%;height:1px;background-color:#121212;transform:rotate(-45deg);transform-origin:left}.kaching-bundles .kaching-bundles__swatches-dropdown__color{display:flex;width:20px;height:20px;border:1px solid #c2cdd6;background-size:cover;background-position:center}.kaching-bundles .kaching-bundles__swatch-dropdown__options{display:flex;flex-direction:column;max-width:400px;max-height:500px;overflow:auto;position:fixed;top:0;left:0;border:1px solid #ccc;background-color:#fff;z-index:1000;box-shadow:0 20px 20px #1a1a1a47}.kaching-bundles .kaching-bundles__swatch-dropdown__option{font-size:14px;font-weight:400;font-style:normal;display:flex;align-items:center;gap:10px;white-space:nowrap;padding-block:10px;padding-inline:10px 60px;border:none;border-bottom:1px solid #dfe3e8;cursor:pointer;color:#000;background:none}.kaching-bundles .kaching-bundles__swatch-dropdown__option:last-child{border-bottom:none}.kaching-bundles .kaching-bundles__swatch-dropdown__option:hover,.kaching-bundles .kaching-bundles__swatch-dropdown__option--focused{background-color:#f0f0f0}.kaching-bundles .kaching-bundles__swatch-buttons{display:flex;overflow:auto}.kaching-bundles .kaching-bundles__pill-buttons{display:flex;flex-wrap:wrap;gap:8px;min-width:0;max-width:100%}.kaching-bundles .kaching-bundles__pill-buttons__button{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;padding:.65em 1em;border:1px solid var(--kaching-pill-border-color, rgba(0, 0, 0, .3));border-radius:var(--kaching-pill-corner-radius, 10px);background:var(--kaching-pill-background-color, #fff);color:var(--kaching-pill-text-color, #000);font-size:var(--kaching-pill-font-size, 14px);font-weight:var(--kaching-pill-font-weight, 400);font-style:var(--kaching-pill-font-style, normal);line-height:1.3;text-align:center;cursor:pointer}.kaching-bundles .kaching-bundles__pill-buttons__button.kaching-bundles__pill-buttons__button--selected{border-color:var(--kaching-pill-selected-border-color, #000);background:var(--kaching-pill-selected-background-color, #000);color:var(--kaching-pill-selected-text-color, #fff)}.kaching-bundles .kaching-bundles__pill-buttons__button.kaching-bundles__pill-buttons__button--unavailable{opacity:.4;text-decoration:line-through}.kaching-bundles .kaching-bundles__swatch-buttons__button{display:flex;align-items:center;box-sizing:border-box;border:none;padding:9px;background:#fff;cursor:pointer;border-top:1px solid var(--bar-border-color, rgba(0, 0, 0, .3));border-bottom:1px solid var(--bar-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__swatch-buttons__button:first-of-type{border-start-start-radius:var(--bar-variant-select-border-radius, 0);border-end-start-radius:var(--bar-variant-select-border-radius, 0);border-inline-start:1px solid var(--bar-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__swatch-buttons__button:last-of-type{border-start-end-radius:var(--bar-variant-select-border-radius, 0);border-end-end-radius:var(--bar-variant-select-border-radius, 0);border-inline-end:1px solid var(--bar-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__swatch-buttons__button.kaching-bundles__swatch-buttons__button--selected{padding:8px 7px;border:2px solid var(--bar-selected-border-color, #50b83c)}.kaching-bundles .kaching-bundles__swatch-buttons__button.kaching-bundles__swatch-buttons__button--selected:first-of-type{padding-inline-start:8px}.kaching-bundles .kaching-bundles__swatch-buttons__button.kaching-bundles__swatch-buttons__button--selected:last-of-type{padding-inline-end:8px}.kaching-bundles .kaching-bundles__bar-variant__content.kaching-bundles__bar-variant__content--with-option-names{align-items:flex-start}.kaching-bundles .kaching-bundles__bar-variant-option{display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-width:0;max-width:100%}.kaching-bundles .kaching-bundles__bar-variant-option__name{font-size:13px;line-height:1.3}.kaching-bundles .kaching-bundles__bar-variant-option__name-label{font-weight:600}.kaching-bundles .kaching-bundles__bar-variant-option__name-value{font-weight:400;opacity:.85}.kaching-bundles .kaching-bundles__quantity-selector{display:flex;width:-moz-fit-content;width:fit-content;border:1px solid #cccccc;box-sizing:border-box;overflow:hidden;margin-top:5px;border-radius:calc(var(--bar-border-radius, 0) / 2)}.kaching-bundles .kaching-bundles__quantity-selector .kaching-bundles__quantity-selector__button{display:flex;align-items:center;justify-content:center;width:30px;height:30px;-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:pointer;background-color:#fff;color:#000;border-radius:0}.kaching-bundles .kaching-bundles__quantity-selector .kaching-bundles__quantity-selector__button:hover{background-color:#eee}.kaching-bundles .kaching-bundles__quantity-selector .kaching-bundles__quantity-selector__button.kaching-bundles__quantity-selector__button--disabled{cursor:not-allowed;pointer-events:none}.kaching-bundles .kaching-bundles__quantity-selector .kaching-bundles__quantity-selector__button.kaching-bundles__quantity-selector__button--disabled img{opacity:.5}.kaching-bundles .kaching-bundles__quantity-selector .kaching-bundles__quantity-selector__input{all:unset;-webkit-appearance:textfield;-moz-appearance:textfield;appearance:textfield;height:30px;width:30px;padding:0;border:1px solid #cccccc;border-top:none;border-bottom:none;background-color:#fff;color:#000;text-align:center;font-size:16px;font-weight:400;box-sizing:border-box}.kaching-bundles .kaching-bundles__quantity-selector .kaching-bundles__quantity-selector__input::-webkit-outer-spin-button,.kaching-bundles .kaching-bundles__quantity-selector .kaching-bundles__quantity-selector__input::-webkit-inner-spin-button{-webkit-appearance:none;appearance:none;margin:0}.kaching-bundles .kaching-bundles__highlights{display:flex;flex-direction:column;gap:8px;padding:10px 0}.kaching-bundles .kaching-bundles__highlights--horizontal{flex-flow:row wrap}.kaching-bundles .kaching-bundles__highlights__item{display:flex;gap:8px}.kaching-bundles .kaching-bundles__highlights__icon{display:flex;align-items:center;flex-shrink:0;color:var(--kaching-highlights-icon-color, #000);width:var(--kaching-highlights-icon-size, 16px);height:var(--kaching-highlights-icon-size, 16px)}.kaching-bundles .kaching-bundles__highlights__icon svg{width:100%;height:100%}.kaching-bundles .kaching-bundles__highlights__icon img{width:100%;height:100%;-o-object-fit:contain;object-fit:contain}.kaching-bundles .kaching-bundles__highlights__text{color:var(--kaching-highlights-text-color, #808080);font-size:var(--kaching-highlights-text-size, 16px);line-height:1.3}.kaching-bundles .kaching-bundles__low-stock-alert{color:var(--kaching-bundles-low-stock-alert-text-color, #ff0909);font-size:14px}.kaching-bundles img{width:initial}.kaching-bundles svg{width:initial;height:initial}.kaching-bundles .kaching-bundles__block{display:flex;flex-direction:column;width:100%;margin-top:15px;margin-bottom:10px;text-align:start;line-height:1.4;font-family:var(--block-font-family, inherit)}.kaching-bundles .kaching-bundles__block--hidden{display:none!important}.kaching-bundles .kaching-bundles__block.kaching-bundles__block--loaded{display:flex}.kaching-bundles .kaching-bundles__block-title{display:flex;align-items:center;text-align:center;gap:8px;margin-top:10px;margin-bottom:10px;color:var(--block-block-title-color, #000);font-size:var(--block-title-font-size, 14px);font-weight:var(--block-title-font-weight, bold);font-style:var(--block-title-font-style)}.kaching-bundles .kaching-bundles__block>.kaching-bundles__block-title:first-child{margin-top:0}.kaching-bundles .kaching-bundles__block-title:before,.kaching-bundles .kaching-bundles__block-title:after{content:"";flex-grow:1;height:2px;background-color:var(--bar-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__bars{display:flex;flex-direction:column;position:relative}.kaching-bundles .kaching-bundles__bars--badge-border-all{--badge-ring-outer: calc( var(--badge-border-thickness, 22px) + var(--badge-border-gap, 0px) );padding:var(--badge-ring-outer)}.kaching-bundles .kaching-bundles__bars--badge-border-top{padding-top:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__bars--badge-border-bottom{padding-bottom:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__bars--badge-border-left{padding-left:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__bars--badge-border-right{padding-right:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__bars--badge-border-left,.kaching-bundles .kaching-bundles__bars--badge-border-right{min-height:var(--badge-border-min-length, auto);border-radius:var(--bar-border-radius, 8px);box-shadow:0 1px 10px var(--badge-border-wrap-color, rgba(0, 0, 0, .12))}.kaching-bundles .kaching-bundles__bars--badge-border-all,.kaching-bundles .kaching-bundles__bars--badge-border-top,.kaching-bundles .kaching-bundles__bars--badge-border-bottom{row-gap:calc(10px * var(--block-spacing, 1))}.kaching-bundles .kaching-bundles__subscriptions-wrapper{position:relative}.kaching-bundles .kaching-bundles__subscriptions-wrapper--hidden{display:none}.kaching-bundles .kaching-bundles__bar{display:flex;flex:1;margin:calc(5px * var(--block-spacing, 1)) 0;position:relative}.kaching-bundles .kaching-bundles__bars--badge-border-all>.kaching-bundles__bar,.kaching-bundles .kaching-bundles__bars--badge-border-all>.kaching-bundles__scratch-off,.kaching-bundles .kaching-bundles__bars--badge-border-top>.kaching-bundles__bar,.kaching-bundles .kaching-bundles__bars--badge-border-top>.kaching-bundles__scratch-off,.kaching-bundles .kaching-bundles__bars--badge-border-bottom>.kaching-bundles__bar,.kaching-bundles .kaching-bundles__bars--badge-border-bottom>.kaching-bundles__scratch-off{margin-block:0}.kaching-bundles .kaching-bundles__bar--disabled{opacity:.3}.kaching-bundles .kaching-bundles__bar-container--sold-out{pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;opacity:var(--kaching-bundles-show-as-sold-out-opacity, .3)}.kaching-bundles .kaching-bundles__bar-sold-out-badge{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);padding:6px 12px;border-radius:8px;font-weight:600;background-color:var(--kaching-bundles-show-as-sold-out-background-color, #000);color:var(--kaching-bundles-show-as-sold-out-text-color, #fff);font-size:var(--kaching-bundles-show-as-sold-out-text-size, 13px);z-index:10;text-align:center}.kaching-bundles .kaching-bundles__bar>input[type=radio]{display:none}.kaching-bundles .kaching-bundles__bar-image{-o-object-fit:contain;object-fit:contain;height:var(--bar-image-size, 48px);width:var(--bar-image-size, 48px);border-radius:var(--bar-image-border-radius, 0)}.kaching-bundles .kaching-bundles__bar-radio{display:flex;flex-shrink:0;width:20px;height:20px;border-radius:50%;background:#fff;border:3px solid #fff;box-sizing:border-box;box-shadow:0 0 0 2px var(--bar-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__bar-radio{background:var(--bar-selected-border-color, #000);box-shadow:0 0 0 2px var(--bar-selected-border-color, #000)}.kaching-bundles .kaching-bundles__bar-container{display:flex!important;flex-direction:column;justify-content:center;align-items:initial;position:relative;box-sizing:border-box;cursor:pointer;width:100%;margin:0;padding:0;border:none;background-color:var(--bar-background-color, #fff);border-radius:var(--bar-border-radius);box-shadow:inset 0 0 0 1px var(--bar-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__bar-wrapper{padding:calc(10px * var(--block-spacing, 1)) calc(15px * var(--block-spacing, 1) + 5px)}.kaching-bundles .kaching-bundles__bar-container--badge-border-left .kaching-bundles__bar-wrapper,.kaching-bundles .kaching-bundles__bar-container--badge-border-right .kaching-bundles__bar-wrapper{position:relative;z-index:1;flex:1;box-sizing:border-box;min-height:var(--badge-border-min-length, auto);padding:calc(10px * var(--block-spacing, 1)) calc(15px * var(--block-spacing, 1) + 5px);background-color:var(--bar-background-color, #fff);border-radius:var(--bar-border-radius);display:flex;flex-direction:column;justify-content:center}.kaching-bundles .kaching-bundles__bar-container--badge-border-left .kaching-bundles__bar-wrapper{margin-inline-start:calc(var(--badge-border-thickness, 22px) + var(--badge-border-gap, 0px));border-start-start-radius:var(--badge-concave-depth, 8px);border-end-start-radius:var(--badge-concave-depth, 8px)}.kaching-bundles .kaching-bundles__bar-container--badge-border-right .kaching-bundles__bar-wrapper{margin-inline-end:calc(var(--badge-border-thickness, 22px) + var(--badge-border-gap, 0px));border-start-end-radius:var(--badge-concave-depth, 8px);border-end-end-radius:var(--badge-concave-depth, 8px)}.kaching-bundles .kaching-bundles__bar-container:hover{opacity:1;box-shadow:inset 0 0 0 2px var(--bar-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__bar-container:has(:focus-visible){opacity:1;box-shadow:inset 0 0 0 2px var(--bar-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__bar-container *{letter-spacing:normal;text-transform:initial}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__bar-container{cursor:default;background-color:var(--bar-selected-background-color);box-shadow:inset 0 0 0 2px var(--bar-selected-border-color, #000)}.kaching-bundles .kaching-bundles__bar-most-popular{position:absolute;z-index:3}.kaching-bundles .kaching-bundles__bar-most-popular.kaching-bundles__bar-most-popular--simple{top:-8px;right:var(--bar-border-radius)}.kaching-bundles .kaching-bundles__bar-most-popular.kaching-bundles__bar-most-popular--fancy{top:-27px;right:-15px}.kaching-bundles .kaching-bundles__bar-most-popular.kaching-bundles__bar-most-popular--custom{top:-25px;right:-15px}.kaching-bundles .kaching-bundles__bar-most-popular--custom .kaching-bundles__bar-most-popular__custom-image{max-height:var(--badge-size, 56px);width:auto;display:block}.kaching-bundles .kaching-bundles__bar-most-popular svg{color:var(--bar-most-popular-background-color)}.kaching-bundles .kaching-bundles__bar-most-popular svg .most-popular-text{fill:var(--bar-most-popular-color)}.kaching-bundles .kaching-bundles__bar-most-popular--fancy svg{width:var(--badge-size, 102px);height:auto}.kaching-bundles .kaching-bundles__bar-most-popular__content{margin:0 8px;padding:6px 8px;border-radius:0 0 5px 5px;font-family:sans-serif;font-size:var(--badge-text-size, 12px);font-weight:700;line-height:1;color:var(--bar-most-popular-color, #fff);background-color:var(--bar-most-popular-background-color)}.kaching-bundles .kaching-bundles__badge-border{position:absolute;z-index:1;display:flex;box-sizing:border-box;overflow:hidden;align-items:center;justify-content:center;font-family:sans-serif;font-size:max(6px,min(var(--badge-text-size, 12px),var(--badge-border-thickness, 22px) - 6px));font-weight:700;line-height:1;letter-spacing:normal;color:var(--bar-most-popular-color, #fff);background-color:var(--bar-most-popular-background-color, #000)}.kaching-bundles .kaching-bundles__badge-border--top{inset:0 0 auto;height:var(--badge-border-thickness, 22px);border-radius:var(--bar-border-radius, 8px) var(--bar-border-radius, 8px) 0 0}.kaching-bundles .kaching-bundles__badge-border--bottom{inset:auto 0 0;height:var(--badge-border-thickness, 22px);border-radius:0 0 var(--bar-border-radius, 8px) var(--bar-border-radius, 8px)}.kaching-bundles .kaching-bundles__badge-border--left{inset:0 auto 0 0;width:var(--badge-border-thickness, 22px);border-radius:var(--bar-border-radius, 8px) 0 0 var(--bar-border-radius, 8px)}.kaching-bundles .kaching-bundles__badge-border__side{position:absolute;display:flex;align-items:center;justify-content:center;overflow:hidden;white-space:nowrap}.kaching-bundles .kaching-bundles__badge-border .kaching-bundles__badge-border__text,.kaching-bundles .kaching-bundles__badge-border .kaching-bundles__badge-border__side{letter-spacing:normal}.kaching-bundles .kaching-bundles__badge-border__curve{position:absolute;inset:0;width:100%;height:100%}.kaching-bundles .kaching-bundles__badge-border__curve text{font-family:sans-serif;font-size:max(6px,min(var(--badge-text-size, 12px),var(--badge-border-thickness, 22px) - 6px));font-weight:700;letter-spacing:normal;fill:var(--bar-most-popular-color, #fff)}.kaching-bundles .kaching-bundles__badge-border--all{inset:0;background-color:transparent;pointer-events:none}.kaching-bundles .kaching-bundles__badge-border__band{display:block;position:absolute;inset:0;padding:var(--badge-border-thickness, 22px);border-radius:calc(var(--bar-border-radius, 8px) + var(--badge-ring-outer));background-color:var(--bar-most-popular-background-color, #000);-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude}.kaching-bundles .kaching-bundles__badge-border__side--top{inset:0 0 auto;height:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__badge-border__side--bottom{inset:auto 0 0;height:var(--badge-border-thickness, 22px);transform:rotate(180deg)}.kaching-bundles .kaching-bundles__badge-border__side--left{inset:var(--badge-border-thickness, 22px) auto var(--badge-border-thickness, 22px) 0;width:var(--badge-border-thickness, 22px);writing-mode:vertical-rl;transform:rotate(180deg)}.kaching-bundles .kaching-bundles__badge-border__side--right{inset:var(--badge-border-thickness, 22px) 0 var(--badge-border-thickness, 22px) auto;width:var(--badge-border-thickness, 22px);writing-mode:vertical-rl}.kaching-bundles .kaching-bundles__badge-border--left .kaching-bundles__badge-border__text{writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap;text-align:center}.kaching-bundles .kaching-bundles__badge-border--right{inset:0 0 0 auto;width:var(--badge-border-thickness, 22px);border-radius:0 var(--bar-border-radius, 8px) var(--bar-border-radius, 8px) 0}.kaching-bundles .kaching-bundles__badge-border--right .kaching-bundles__badge-border__text{writing-mode:vertical-rl;white-space:nowrap;text-align:center}.kaching-bundles .kaching-bundles__bar-container .kaching-bundles__badge-border--all{inset:calc(-1 * var(--badge-ring-outer))}.kaching-bundles .kaching-bundles__bar-container .kaching-bundles__badge-border--top{inset:0 0 auto;height:calc(var(--badge-border-thickness, 22px) + var(--badge-concave-extra));border-radius:var(--bar-border-radius, 8px) var(--bar-border-radius, 8px) 0 0;display:flex;align-items:flex-start;justify-content:center;-webkit-mask:linear-gradient(#000,#000) left top/100% var(--badge-border-thickness, 22px) no-repeat,radial-gradient(circle at 100% 100%,rgba(0,0,0,0) calc(var(--badge-concave-depth, 8px) - 1px),#000 var(--badge-concave-depth, 8px)) left bottom/var(--badge-concave-depth, 8px) var(--badge-concave-extra) no-repeat,radial-gradient(circle at 0 100%,rgba(0,0,0,0) calc(var(--badge-concave-depth, 8px) - 1px),#000 var(--badge-concave-depth, 8px)) right bottom/var(--badge-concave-depth, 8px) var(--badge-concave-extra) no-repeat;mask:linear-gradient(#000,#000) left top/100% var(--badge-border-thickness, 22px) no-repeat,radial-gradient(circle at 100% 100%,rgba(0,0,0,0) calc(var(--badge-concave-depth, 8px) - 1px),#000 var(--badge-concave-depth, 8px)) left bottom/var(--badge-concave-depth, 8px) var(--badge-concave-extra) no-repeat,radial-gradient(circle at 0 100%,rgba(0,0,0,0) calc(var(--badge-concave-depth, 8px) - 1px),#000 var(--badge-concave-depth, 8px)) right bottom/var(--badge-concave-depth, 8px) var(--badge-concave-extra) no-repeat}.kaching-bundles .kaching-bundles__bar-container .kaching-bundles__badge-border--top .kaching-bundles__badge-border__text{display:flex;align-items:center;height:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__bar-container .kaching-bundles__badge-border--bottom{inset:auto 0 0;height:calc(var(--badge-border-thickness, 22px) + var(--badge-concave-extra));border-radius:0 0 var(--bar-border-radius, 8px) var(--bar-border-radius, 8px);display:flex;align-items:flex-end;justify-content:center;-webkit-mask:linear-gradient(#000,#000) left bottom/100% var(--badge-border-thickness, 22px) no-repeat,radial-gradient(circle at 100% 0,rgba(0,0,0,0) calc(var(--badge-concave-depth, 8px) - 1px),#000 var(--badge-concave-depth, 8px)) left top/var(--badge-concave-depth, 8px) var(--badge-concave-extra) no-repeat,radial-gradient(circle at 0 0,rgba(0,0,0,0) calc(var(--badge-concave-depth, 8px) - 1px),#000 var(--badge-concave-depth, 8px)) right top/var(--badge-concave-depth, 8px) var(--badge-concave-extra) no-repeat;mask:linear-gradient(#000,#000) left bottom/100% var(--badge-border-thickness, 22px) no-repeat,radial-gradient(circle at 100% 0,rgba(0,0,0,0) calc(var(--badge-concave-depth, 8px) - 1px),#000 var(--badge-concave-depth, 8px)) left top/var(--badge-concave-depth, 8px) var(--badge-concave-extra) no-repeat,radial-gradient(circle at 0 0,rgba(0,0,0,0) calc(var(--badge-concave-depth, 8px) - 1px),#000 var(--badge-concave-depth, 8px)) right top/var(--badge-concave-depth, 8px) var(--badge-concave-extra) no-repeat}.kaching-bundles .kaching-bundles__bar-container .kaching-bundles__badge-border--bottom .kaching-bundles__badge-border__text{display:flex;align-items:center;height:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__bar-container .kaching-bundles__badge-border--left{inset:0 auto 0 0;width:calc(var(--badge-border-thickness, 22px) + var(--badge-concave-extra));border-radius:var(--bar-border-radius, 8px) 0 0 var(--bar-border-radius, 8px);display:flex;align-items:center;justify-content:flex-start;-webkit-mask:linear-gradient(#000,#000) left top/var(--badge-border-thickness, 22px) 100% no-repeat,radial-gradient(circle at 100% 100%,rgba(0,0,0,0) calc(var(--badge-concave-depth, 8px) - 1px),#000 var(--badge-concave-depth, 8px)) right top/var(--badge-concave-extra) var(--badge-concave-depth, 8px) no-repeat,radial-gradient(circle at 100% 0,rgba(0,0,0,0) calc(var(--badge-concave-depth, 8px) - 1px),#000 var(--badge-concave-depth, 8px)) right bottom/var(--badge-concave-extra) var(--badge-concave-depth, 8px) no-repeat;mask:linear-gradient(#000,#000) left top/var(--badge-border-thickness, 22px) 100% no-repeat,radial-gradient(circle at 100% 100%,rgba(0,0,0,0) calc(var(--badge-concave-depth, 8px) - 1px),#000 var(--badge-concave-depth, 8px)) right top/var(--badge-concave-extra) var(--badge-concave-depth, 8px) no-repeat,radial-gradient(circle at 100% 0,rgba(0,0,0,0) calc(var(--badge-concave-depth, 8px) - 1px),#000 var(--badge-concave-depth, 8px)) right bottom/var(--badge-concave-extra) var(--badge-concave-depth, 8px) no-repeat}.kaching-bundles .kaching-bundles__bar-container .kaching-bundles__badge-border--right{inset:0 0 0 auto;width:calc(var(--badge-border-thickness, 22px) + var(--badge-concave-extra));border-radius:0 var(--bar-border-radius, 8px) var(--bar-border-radius, 8px) 0;display:flex;align-items:center;justify-content:flex-end;-webkit-mask:linear-gradient(#000,#000) right top/var(--badge-border-thickness, 22px) 100% no-repeat,radial-gradient(circle at 0 100%,rgba(0,0,0,0) calc(var(--badge-concave-depth, 8px) - 1px),#000 var(--badge-concave-depth, 8px)) left top/var(--badge-concave-extra) var(--badge-concave-depth, 8px) no-repeat,radial-gradient(circle at 0 0,rgba(0,0,0,0) calc(var(--badge-concave-depth, 8px) - 1px),#000 var(--badge-concave-depth, 8px)) left bottom/var(--badge-concave-extra) var(--badge-concave-depth, 8px) no-repeat;mask:linear-gradient(#000,#000) right top/var(--badge-border-thickness, 22px) 100% no-repeat,radial-gradient(circle at 0 100%,rgba(0,0,0,0) calc(var(--badge-concave-depth, 8px) - 1px),#000 var(--badge-concave-depth, 8px)) left top/var(--badge-concave-extra) var(--badge-concave-depth, 8px) no-repeat,radial-gradient(circle at 0 0,rgba(0,0,0,0) calc(var(--badge-concave-depth, 8px) - 1px),#000 var(--badge-concave-depth, 8px)) left bottom/var(--badge-concave-extra) var(--badge-concave-depth, 8px) no-repeat}.kaching-bundles .kaching-bundles__bar-container .kaching-bundles__badge-border--left .kaching-bundles__badge-border__text,.kaching-bundles .kaching-bundles__bar-container .kaching-bundles__badge-border--right .kaching-bundles__badge-border__text{display:flex;align-items:center;justify-content:center;width:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__bar-container--badge-border-all{--badge-ring-outer: calc( var(--badge-border-thickness, 22px) + var(--badge-border-gap, 0px) );margin:var(--badge-ring-outer)}.kaching-bundles .kaching-bundles__bar-container--badge-border-top,.kaching-bundles .kaching-bundles__bar-container--badge-border-bottom,.kaching-bundles .kaching-bundles__bar-container--badge-border-left,.kaching-bundles .kaching-bundles__bar-container--badge-border-right{--badge-concave-extra: max( 0px, var(--badge-concave-depth, 8px) - var(--badge-border-gap, 0px) )}.kaching-bundles .kaching-bundles__bar-container--badge-border-top{box-shadow:none}.kaching-bundles .kaching-bundles__bar-container--badge-border-top:after{content:"";position:absolute;inset:calc(var(--badge-border-thickness, 22px) + var(--badge-border-gap, 0px)) 0 0;border:1px solid var(--bar-border-color, rgba(0, 0, 0, .3));border-top:var(--badge-border-gap-border, none);border-start-start-radius:var(--badge-concave-depth, 8px);border-start-end-radius:var(--badge-concave-depth, 8px);border-end-start-radius:var(--bar-border-radius);border-end-end-radius:var(--bar-border-radius);pointer-events:none;z-index:2}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__bar-container--badge-border-top:after{border-width:2px;border-color:var(--bar-selected-border-color, #000)}.kaching-bundles .kaching-bundles__bar-container--badge-border-bottom{box-shadow:none}.kaching-bundles .kaching-bundles__bar-container--badge-border-bottom:after{content:"";position:absolute;inset:0 0 calc(var(--badge-border-thickness, 22px) + var(--badge-border-gap, 0px));border:1px solid var(--bar-border-color, rgba(0, 0, 0, .3));border-bottom:var(--badge-border-gap-border, none);border-start-start-radius:var(--bar-border-radius);border-start-end-radius:var(--bar-border-radius);border-end-start-radius:var(--badge-concave-depth, 8px);border-end-end-radius:var(--badge-concave-depth, 8px);pointer-events:none;z-index:2}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__bar-container--badge-border-bottom:after{border-width:2px;border-color:var(--bar-selected-border-color, #000)}.kaching-bundles .kaching-bundles__bar-container--badge-border-left,.kaching-bundles .kaching-bundles__bar-container--badge-border-right{box-shadow:none;background-color:transparent;min-height:var(--badge-border-min-length, auto)}.kaching-bundles .kaching-bundles__bar-container--badge-border-top:hover,.kaching-bundles .kaching-bundles__bar-container--badge-border-top:has(:focus-visible),.kaching-bundles .kaching-bundles__bar-container--badge-border-bottom:hover,.kaching-bundles .kaching-bundles__bar-container--badge-border-bottom:has(:focus-visible),.kaching-bundles .kaching-bundles__bar-container--badge-border-left:hover,.kaching-bundles .kaching-bundles__bar-container--badge-border-left:has(:focus-visible),.kaching-bundles .kaching-bundles__bar-container--badge-border-right:hover,.kaching-bundles .kaching-bundles__bar-container--badge-border-right:has(:focus-visible),.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__bar-container--badge-border-top,.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__bar-container--badge-border-bottom,.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__bar-container--badge-border-left,.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__bar-container--badge-border-right{box-shadow:none}.kaching-bundles .kaching-bundles__bar-container--badge-border-left:after{content:"";position:absolute;inset:0 0 0 calc(var(--badge-border-thickness, 22px) + var(--badge-border-gap, 0px));border:1px solid var(--bar-border-color, rgba(0, 0, 0, .3));border-left:var(--badge-border-gap-border, none);border-start-start-radius:var(--badge-concave-depth, 8px);border-start-end-radius:var(--bar-border-radius);border-end-start-radius:var(--badge-concave-depth, 8px);border-end-end-radius:var(--bar-border-radius);pointer-events:none;z-index:2}.kaching-bundles .kaching-bundles__bar-container--badge-border-right:after{content:"";position:absolute;inset:0 calc(var(--badge-border-thickness, 22px) + var(--badge-border-gap, 0px)) 0 0;border:1px solid var(--bar-border-color, rgba(0, 0, 0, .3));border-right:var(--badge-border-gap-border, none);border-start-start-radius:var(--bar-border-radius);border-start-end-radius:var(--badge-concave-depth, 8px);border-end-start-radius:var(--bar-border-radius);border-end-end-radius:var(--badge-concave-depth, 8px);pointer-events:none;z-index:2}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__bar-container--badge-border-left:after,.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__bar-container--badge-border-right:after{border-width:2px;border-color:var(--bar-selected-border-color, #000)}.kaching-bundles .kaching-bundles__bar-most-popular__content:before,.kaching-bundles .kaching-bundles__bar-most-popular__content:after{display:block;position:absolute;top:0;width:0;height:0;content:"";border-bottom:8px solid var(--bar-most-popular-background-color, transparent);filter:brightness(.7)}.kaching-bundles .kaching-bundles__bar-most-popular__content:before{left:0;border-left:8px solid transparent}.kaching-bundles .kaching-bundles__bar-most-popular__content:after{right:0;border-right:8px solid transparent}@media (width >= 750px){.kaching-bundles .kaching-bundles__bar-most-popular.kaching-bundles__bar-most-popular--fancy,.kaching-bundles .kaching-bundles__bar-most-popular.kaching-bundles__bar-most-popular--custom{right:-20px}}.kaching-bundles .kaching-bundles__bar-main{display:flex;align-items:center;gap:18px;min-height:55px}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__bar-main{cursor:pointer}.kaching-bundles .kaching-bundles__bar-content{align-items:center;justify-content:space-between;display:flex;gap:8px;flex:1}.kaching-bundles .kaching-bundles__bar-content-left{display:flex;flex-direction:column;flex:1;align-items:flex-start}.kaching-bundles .kaching-bundles__bar-first-line{display:flex;flex-wrap:wrap;-moz-column-gap:8px;column-gap:8px;align-items:center}.kaching-bundles .kaching-bundles__bar-second-line{display:flex;flex-wrap:wrap;align-items:center;-moz-column-gap:10px;column-gap:10px}.kaching-bundles .kaching-bundles__bar-title{display:inline-block;overflow-wrap:break-word;font-size:var(--bar-title-font-size, 20px);font-weight:var(--bar-title-font-weight, 500);font-style:var(--bar-title-font-style);color:var(--bar-title-color, #000)}.kaching-bundles .kaching-bundles__bar-label{display:inline-flex;align-items:center;justify-content:center;gap:4px;vertical-align:top;padding:4px 8px;overflow-wrap:break-word;background-color:var(--bar-label-background-color, #eee);color:var(--bar-label-color, #777);font-size:var(--bar-label-font-size, 12px);font-weight:var(--bar-label-font-weight);font-style:var(--bar-label-font-style);border-radius:var(--bar-border-radius)}.kaching-bundles .kaching-bundles__bar-subtitle{overflow-wrap:break-word;font-size:var(--bar-subtitle-font-size, 14px);font-weight:var(--bar-subtitle-font-weight);font-style:var(--bar-subtitle-font-style);color:var(--bar-subtitle-color, #555)}.kaching-bundles .kaching-bundles__bar-pricing{align-items:flex-end;display:flex;flex-direction:column}.kaching-bundles .kaching-bundles__bars--hide-prices .kaching-bundles__bar-pricing{display:none}.kaching-bundles .kaching-bundles__bar-pricing-row{display:flex;align-items:baseline;gap:6px}.kaching-bundles .kaching-bundles__bar-price{font-size:var(--bar-title-font-size, 20px);font-weight:var(--bar-title-font-weight, 500);font-style:var(--bar-title-font-style);color:var(--bar-price-color, #000)}.kaching-bundles .kaching-bundles__bar-price .kaching-bundles__bar-price__unit-label{font-size:var(--kaching-bundles-unit-label-font-size, 14px);font-weight:var(--kaching-bundles-unit-label-font-weight, normal);font-style:var(--kaching-bundles-unit-label-font-style)}.kaching-bundles .kaching-bundles__bar-pricing-row--secondary .kaching-bundles__bar-price{font-size:var(--bar-subtitle-font-size)}.kaching-bundles .kaching-bundles__bar-full-price,.kaching-bundles .kaching-bundles__bar-unit-price{font-size:var(--bar-subtitle-font-size, 14px);font-weight:var(--bar-subtitle-font-weight);font-style:var(--bar-subtitle-font-style);color:var(--bar-full-price-color, #555)}.kaching-bundles .kaching-bundles__bar-full-price{text-decoration:line-through}.kaching-bundles .kaching-bundles__bar-unit-price{text-transform:uppercase}.kaching-bundles .kaching-bundles__bar-variants{display:none;flex-direction:column;align-items:flex-start}.kaching-bundles .kaching-bundles__bar-variant{flex:1;max-width:100%}.kaching-bundles .kaching-bundles__bar-variants .kaching-bundles__bar-variant{margin-top:5px}.kaching-bundles .kaching-bundles__bar-variant__content{display:flex;align-items:center}.kaching-bundles .kaching-bundles__invalid-variant-error{color:red;font-size:12px;padding-bottom:2px}.kaching-bundles .kaching-bundles__bar-variant-names{font-size:12px;color:var(--bar-subtitle-color, #555);margin-block:3px}.kaching-bundles .kaching-bundles__bar-variant-names>span:not(:last-child):after{content:", "}.kaching-bundles .kaching-bundles__single-variant-name{display:flex;flex-direction:column;font-size:12px;color:var(--bar-subtitle-color, #555);margin-block:3px}.kaching-bundles .kaching-bundles__bar-variant-number{font-size:12px;margin-right:2px;min-width:20px;display:inline-flex;color:var(--bar-title-color, #000)}.kaching-bundles .kaching-bundles__bar-variant-number--hidden{display:none}.kaching-bundles .kaching-bundles__bar-variant-image{width:initial;max-width:40px;max-height:40px;border-radius:calc(var(--bar-border-radius, 0) / 2);margin-right:7px}.kaching-bundles .kaching-bundles__bar-variant-main{display:flex;flex-direction:column;min-width:0}.kaching-bundles .kaching-bundles__bar-variant-selects{display:flex;min-width:0;margin-right:2px;margin-bottom:2px;flex-wrap:wrap;gap:7px}.kaching-bundles .kaching-bundles__bar-variant-select{font-size:14px;font-weight:400;font-style:normal;font-family:var(--block-font-family, inherit);-webkit-appearance:none;-moz-appearance:none;appearance:none;border:none;padding:7px 25px 7px 7px;margin:0;text-overflow:ellipsis;white-space:nowrap;overflow:hidden;background-image:url("data:image/svg+xml;utf8,<svg width='10' height='4' viewBox='0 0 10 4' fill='none' xmlns='http://www.w3.org/2000/svg'><path d='M5 4L0.669872 0.25L9.33013 0.249999L5 4Z' fill='black'/></svg>")!important;background-repeat:no-repeat!important;background-position:right 8px center!important;background-color:#fff;background-size:initial;color:#000;outline:none;max-width:100%;width:auto;height:auto;min-height:auto;display:flex;align-items:center;gap:10px;cursor:pointer;box-shadow:inset 0 0 0 1px var(--bar-border-color, rgba(0, 0, 0, .3));border-radius:var(--bar-variant-select-border-radius, 0)}.kaching-bundles .kaching-bundles__bar-variant-select span{overflow:hidden;text-overflow:ellipsis}.kaching-bundles .kaching-bundles__bar-variant-selector-wrapper{display:flex;flex-wrap:wrap;align-items:center;-moz-column-gap:10px;column-gap:10px;max-width:100%}.kaching-bundles .kaching-bundles__selling-plan-select{width:100%}.kaching-bundles .kaching-bundles__bar-selling-plan{margin-top:5px;margin-bottom:5px}.kaching-bundles .kaching-bundles__bar-variant--invalid .kaching-bundles__bar-variant-select{box-shadow:0 0 0 1px red}.kaching-bundles .kaching-bundles__bar-variant-select:hover{border:none;box-shadow:inset 0 0 0 2px var(--bar-border-color, rgba(0, 0, 0, .3))}.kaching-bundles .kaching-bundles__bar-variant-select:focus{border:none;box-shadow:inset 0 0 0 2px var(--bar-selected-border-color, #000)}.kaching-bundles .kaching-bundles__bar-variant--invalid .kaching-bundles__bar-variant-select:is(:hover,:focus){box-shadow:0 0 0 2px red}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__bar-variants,.kaching-bundles .kaching-bundles__bar-variants--visible{display:flex}.kaching-bundles .kaching-bundles__out-of-stock{background-color:#ff2d2d4d;border:1px solid #ff2c2c;color:#df2121;padding:8px 12px;margin:5px 0;font-size:14px}.kaching-bundles .kaching-bundles__bars--horizontal.kaching-bundles__bars{display:grid;grid-template-columns:repeat(var(--bundle-bars-per-row, 3),1fr);gap:calc(10px * var(--block-spacing, 1));overflow-x:auto}.kaching-bundles .kaching-bundles__bars--horizontal .kaching-bundles__bar{position:relative}.kaching-bundles .kaching-bundles__bars--horizontal .kaching-bundles__bar-wrapper{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 7px 10px;height:100%}.kaching-bundles .kaching-bundles__bars--horizontal .kaching-bundles__bar-main{flex-direction:column;gap:10px;text-align:center}.kaching-bundles .kaching-bundles__bars--horizontal .kaching-bundles__bar-content{flex-direction:column}.kaching-bundles .kaching-bundles__bars--horizontal .kaching-bundles__bar-content-left{align-items:center}.kaching-bundles .kaching-bundles__bars--horizontal .kaching-bundles__bar-second-line{justify-content:center}.kaching-bundles .kaching-bundles__bars--horizontal .kaching-bundles__bar-label{position:absolute;top:0;left:0;right:0;margin-right:0;border-top-left-radius:var(--bar-label-border-top-radius);border-top-right-radius:var(--bar-label-border-top-radius)}.kaching-bundles .kaching-bundles__bars--horizontal .kaching-bundles__bar-pricing{align-items:center}.kaching-bundles .kaching-bundles__bars--horizontal .kaching-bundles__bar-variants{align-items:center;margin-top:10px;margin-bottom:5px}.kaching-bundles .kaching-bundles__bars--horizontal .kaching-bundles__bar-variant-selector-wrapper{justify-content:center}.kaching-bundles .kaching-bundles__bars--grid.kaching-bundles__bars{display:grid;grid-template-columns:repeat(2,1fr);gap:calc(10px * var(--block-spacing, 1))}.kaching-bundles .kaching-bundles__bars--grid .kaching-bundles__bar-main{min-height:initial}.kaching-bundles .kaching-bundles__bars--grid .kaching-bundles__bar{margin:0}.kaching-bundles .kaching-bundles__bars--grid .kaching-bundles__bar-radio{display:none}.kaching-bundles .kaching-bundles__bars--plain .kaching-bundles__bar-container,.kaching-bundles .kaching-bundles__bars--plain .kaching-bundles__bar-container:hover,.kaching-bundles .kaching-bundles__bars--plain .kaching-bundles__bar--selected .kaching-bundles__bar-container{box-shadow:none}.kaching-bundles .kaching-bundles__bars--plain .kaching-bundles__bar-main{min-height:initial}.kaching-bundles .kaching-bundles__bars--plain .kaching-bundles__bar-pricing{flex-direction:row;gap:10px}.kaching-bundles .kaching-bundles__bar-container:has(.kaching-bundles__bar-most-popular--simple) .kaching-bundles__bar-main{margin-top:7px;margin-bottom:7px}.kaching-bundles .kaching-bundles__bar-container:has(.kaching-bundles__bar-most-popular--fancy) .kaching-bundles__bar-pricing{margin-top:18px}.kaching-bundles .kaching-bundles__bar-container:has(.kaching-bundles__bar-most-popular--custom) .kaching-bundles__bar-pricing{margin-top:18px}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__bar-container:has(.kaching-bundles__bar-most-popular--simple) .kaching-bundles__bar-variants{margin-top:-7px}.kaching-bundles .kaching-bundles__bar-full-price:before,.kaching-bundles .kaching-bundles__bar-price:before{content:attr(data-a11y-label);position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}@media (prefers-reduced-motion: reduce){.kaching-bundles *,.kaching-bundles *:before,.kaching-bundles *:after{transition-duration:.01ms!important;animation-duration:.01ms!important}}.kaching-bundles .kaching-bundles__bars--badge-border-all .kaching-bundles__subscriptions-wrapper .kaching-bundles__bar,.kaching-bundles .kaching-bundles__bars--badge-border-top .kaching-bundles__subscriptions-wrapper .kaching-bundles__bar,.kaching-bundles .kaching-bundles__bars--badge-border-bottom .kaching-bundles__subscriptions-wrapper .kaching-bundles__bar{margin-block:0}.kaching-bundles .kaching-bundles__bars--badge-border-all .kaching-bundles__subscriptions-wrapper .kaching-bundles__bars,.kaching-bundles .kaching-bundles__bars--badge-border-top .kaching-bundles__subscriptions-wrapper .kaching-bundles__bars,.kaching-bundles .kaching-bundles__bars--badge-border-bottom .kaching-bundles__subscriptions-wrapper .kaching-bundles__bars{row-gap:calc(10px * var(--block-spacing, 1))}.kaching-bundles .kaching-bundles__bar-container--badge-border-left:has(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts) .kaching-bundles__bar-wrapper,.kaching-bundles .kaching-bundles__bar-container--badge-border-right:has(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts) .kaching-bundles__bar-wrapper{border-end-start-radius:0;border-end-end-radius:0}.kaching-bundles .kaching-bundles__bar-container--badge-border-top .kaching-bundles__bar-wrapper{position:relative;z-index:1;margin-top:calc(var(--badge-border-thickness, 22px) + var(--badge-border-gap, 0px));background-color:var(--bar-background-color, #fff);border-start-start-radius:var(--badge-concave-depth, 8px);border-start-end-radius:var(--badge-concave-depth, 8px);border-end-start-radius:var(--bar-border-radius);border-end-end-radius:var(--bar-border-radius)}.kaching-bundles .kaching-bundles__bar-container--badge-border-top:has(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts) .kaching-bundles__bar-wrapper{border-end-start-radius:0;border-end-end-radius:0}.kaching-bundles .kaching-bundles__bar-container--badge-border-top :is(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts):last-child{border-end-start-radius:var(--bar-border-radius);border-end-end-radius:var(--bar-border-radius)}.kaching-bundles .kaching-bundles__bar-container--badge-border-bottom .kaching-bundles__bar-wrapper{position:relative;z-index:1;margin-bottom:calc(var(--badge-border-thickness, 22px) + var(--badge-border-gap, 0px));background-color:var(--bar-background-color, #fff);border-start-start-radius:var(--bar-border-radius);border-start-end-radius:var(--bar-border-radius);border-end-start-radius:var(--badge-concave-depth, 8px);border-end-end-radius:var(--badge-concave-depth, 8px)}.kaching-bundles .kaching-bundles__bar-container--badge-border-bottom :is(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts){position:relative;z-index:1}.kaching-bundles .kaching-bundles__bar-container--badge-border-bottom:has(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts) .kaching-bundles__bar-wrapper{margin-bottom:0;border-end-start-radius:0;border-end-end-radius:0}.kaching-bundles .kaching-bundles__bar-container--badge-border-bottom:has(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts) :is(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts):last-child{margin-bottom:var(--badge-border-thickness, 22px);border-end-start-radius:var(--badge-concave-depth, 8px);border-end-end-radius:var(--badge-concave-depth, 8px)}.kaching-bundles .kaching-bundles__bar-container--badge-border-top :is(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts),.kaching-bundles .kaching-bundles__bar-container--badge-border-bottom :is(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts),.kaching-bundles .kaching-bundles__bar-container--badge-border-left :is(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts),.kaching-bundles .kaching-bundles__bar-container--badge-border-right :is(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts){margin-inline:0}.kaching-bundles .kaching-bundles__bar-container--badge-border-left :is(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts){position:relative;z-index:1;margin-inline-start:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__bar-container--badge-border-right :is(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts){position:relative;z-index:1;margin-inline-end:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__bar-container--badge-border-left :is(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts):last-child,.kaching-bundles .kaching-bundles__bar-container--badge-border-right :is(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts):last-child{margin-block-end:0}.kaching-bundles .kaching-bundles__bar-container--badge-border-left :is(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts):last-child{border-end-start-radius:var(--badge-concave-depth, 8px);border-end-end-radius:var(--bar-border-radius)}.kaching-bundles .kaching-bundles__bar-container--badge-border-right :is(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts):last-child{border-end-start-radius:var(--bar-border-radius);border-end-end-radius:var(--badge-concave-depth, 8px)}.kaching-bundles .kaching-bundles__bars--badge-border-all .kaching-bundles__bar-container--badge-border-left :is(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts):last-child{margin-inline-start:var(--badge-border-thickness, 22px);border-end-start-radius:var(--badge-concave-depth, 8px);border-end-end-radius:var(--bar-border-radius)}.kaching-bundles .kaching-bundles__bars--badge-border-all .kaching-bundles__bar-container--badge-border-right :is(.kaching-bundles__free-gift,.kaching-bundles__upsell,.kaching-bundles__deal-bar-progressive-gifts):last-child{margin-inline-end:var(--badge-border-thickness, 22px);border-end-start-radius:var(--bar-border-radius);border-end-end-radius:var(--badge-concave-depth, 8px)}.kaching-bundles .kaching-bundles__bar-container--badge-border-bottom .kaching-bundles__deal-bar-progressive-gift:last-child{margin-block-end:0;border-end-start-radius:var(--badge-concave-depth, 8px);border-end-end-radius:var(--badge-concave-depth, 8px)}.kaching-bundles .kaching-bundles__bar-container--badge-border-left .kaching-bundles__deal-bar-progressive-gift:last-child,.kaching-bundles .kaching-bundles__bar-container--badge-border-right .kaching-bundles__deal-bar-progressive-gift:last-child{margin-block-end:0}.kaching-bundles .kaching-bundles__bar-container--badge-border-left .kaching-bundles__deal-bar-progressive-gift:last-child{border-end-start-radius:var(--badge-concave-depth, 8px);border-end-end-radius:var(--bar-border-radius)}.kaching-bundles .kaching-bundles__bar-container--badge-border-right .kaching-bundles__deal-bar-progressive-gift:last-child{border-end-start-radius:var(--bar-border-radius);border-end-end-radius:var(--badge-concave-depth, 8px)}.kaching-bundles .kaching-bundles__bar-container--badge-border-top .kaching-bundles__deal-bar-progressive-gift,.kaching-bundles .kaching-bundles__bar-container--badge-border-bottom .kaching-bundles__deal-bar-progressive-gift,.kaching-bundles .kaching-bundles__bar-container--badge-border-left .kaching-bundles__deal-bar-progressive-gift,.kaching-bundles .kaching-bundles__bar-container--badge-border-right .kaching-bundles__deal-bar-progressive-gift{margin-inline:0}.kaching-bundles .kaching-bundles__bar-container--badge-border-left .kaching-bundles__free-gift__divider{margin-inline-start:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__bar-container--badge-border-right .kaching-bundles__free-gift__divider{margin-inline-end:var(--badge-border-thickness, 22px)}.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__bar-container--badge-border-top .kaching-bundles__bar-wrapper,.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__bar-container--badge-border-bottom .kaching-bundles__bar-wrapper,.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__bar-container--badge-border-left .kaching-bundles__bar-wrapper,.kaching-bundles .kaching-bundles__bar--selected .kaching-bundles__bar-container--badge-border-right .kaching-bundles__bar-wrapper{background-color:var(--bar-selected-background-color)}`)), document.head.appendChild(Kt);
    }
  } catch (pn) {
    console.error("vite-plugin-css-injected-by-js", pn);
  }
})();
var $1 = Object.defineProperty, D1 = Object.getPrototypeOf, A1 = Reflect.get, _h = (Kt) => {
  throw TypeError(Kt);
}, T1 = (Kt, pn, On) => pn in Kt ? $1(Kt, pn, { enumerable: !0, configurable: !0, writable: !0, value: On }) : Kt[pn] = On, zn = (Kt, pn, On) => T1(Kt, typeof pn != "symbol" ? pn + "" : pn, On), Sc = (Kt, pn, On) => pn.has(Kt) || _h("Cannot " + On), Pe = (Kt, pn, On) => (Sc(Kt, pn, "read from private field"), On ? On.call(Kt) : pn.get(Kt)), St = (Kt, pn, On) => pn.has(Kt) ? _h("Cannot add the same private member more than once") : pn instanceof WeakSet ? pn.add(Kt) : pn.set(Kt, On), Mt = (Kt, pn, On, Us) => (Sc(Kt, pn, "write to private field"), pn.set(Kt, On), On), cn = (Kt, pn, On) => (Sc(Kt, pn, "access private method"), On), V1 = (Kt, pn, On) => A1(D1(Kt), On, pn);
(function(Kt) {
  var pn, On, Us, ol, cl, ri, Oa, ul, dl, gl, kr, Zs, ai, Js, Bc, ra, Dr, Ul, ma, zi, xa, Nr, mr, ya, ii, li, Fa, $i, si, Ys, Ks, Ar, Cc, Ic, Zl, Jl, Xs, Ea, La, ja, Yl, eo, oi, hl, Kl, to, Mc, Ra, Qr, pl, Xl, no, ro, zc, bl, aa, ci, ao, es, $c, Dc, wa, Pa, Na, io, Sa, fl, ts, ns, rs;
  String.prototype.replaceAll || (String.prototype.replaceAll = function(n, t) {
    if (typeof n == "string") {
      const r = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return this.replace(new RegExp(r, "g"), t);
    }
    if (n instanceof RegExp) {
      if (!n.global) throw new TypeError("replaceAll must be called with a global RegExp");
      return this.replace(n, t);
    }
    return this.replace(n, t);
  }), typeof window != "undefined" && ((Us = (On = (pn = window.__svelte) != null ? pn : window.__svelte = {}).v) != null ? Us : On.v = /* @__PURE__ */ new Set()).add("5");
  const as = "[!", ui = {}, Un = Symbol(), kh = !1;
  var vl = Array.isArray, mh = Array.prototype.indexOf, lo = Array.from, is = Object.keys, di = Object.defineProperty, gi = Object.getOwnPropertyDescriptor, Ac = Object.getOwnPropertyDescriptors, Tc = Object.prototype, xh = Array.prototype, ls = Object.getPrototypeOf, Vc = Object.isExtensible;
  const ia = () => {
  };
  function yh(n) {
    return n();
  }
  function so(n) {
    for (var t = 0; t < n.length; t++) n[t]();
  }
  function qc() {
    var n, t;
    return { promise: new Promise((r, a) => {
      n = r, t = a;
    }), resolve: n, reject: t };
  }
  const _l = 16, ss = 32, Gc = 64, oo = 128, Wr = 256, co = 512, lr = 1024, la = 2048, hi = 4096, sa = 8192, Di = 16384, uo = 32768, Ai = 65536, wh = 1 << 17, Oc = 1 << 19, go = 1 << 21, pi = 1 << 23, Ba = Symbol("$state"), Fc = Symbol("legacy props"), Ph = Symbol(""), Ti = new class extends Error {
    constructor() {
      super(...arguments), zn(this, "name", "StaleReactionError"), zn(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
    }
  }();
  function ho(n) {
    throw new Error("https://svelte.dev/e/lifecycle_outside_component");
  }
  function kl(n) {
    console.warn("https://svelte.dev/e/hydration_mismatch");
  }
  let Tt, vt = !1;
  function sr(n) {
    vt = n;
  }
  function En(n) {
    if (n === null) throw kl(), ui;
    return Tt = n;
  }
  function Tr() {
    return En(Hr(Tt));
  }
  function w(n) {
    if (vt) {
      if (Hr(Tt) !== null) throw kl(), ui;
      Tt = n;
    }
  }
  function Ca(n = 1) {
    if (vt) {
      for (var t = n, r = Tt; t--; ) r = Hr(r);
      Tt = r;
    }
  }
  function os(n = !0) {
    for (var t = 0, r = Tt; ; ) {
      if (r.nodeType === 8) {
        var a = r.data;
        if (a === "]") {
          if (t === 0) return r;
          t -= 1;
        } else a !== "[" && a !== as || (t += 1);
      }
      var s = Hr(r);
      n && r.remove(), r = s;
    }
  }
  function Ec(n) {
    if (!n || n.nodeType !== 8) throw kl(), ui;
    return n.data;
  }
  function Lc(n) {
    return n === this.v;
  }
  function po(n, t) {
    return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
  }
  function jc(n) {
    return !po(n, this.v);
  }
  let Vi = !1;
  const Sh = [];
  function Qa(n, t = !1, r = !1) {
    return cs(n, /* @__PURE__ */ new Map(), "", Sh, null, r);
  }
  function cs(n, t, r, a, s = null, o = !1) {
    if (typeof n == "object" && n !== null) {
      var c = t.get(n);
      if (c !== void 0) return c;
      if (n instanceof Map) return new Map(n);
      if (n instanceof Set) return new Set(n);
      if (vl(n)) {
        var l = Array(n.length);
        t.set(n, l), s !== null && t.set(s, l);
        for (var i = 0; i < n.length; i += 1) {
          var u = n[i];
          i in n && (l[i] = cs(u, t, r, a, null, o));
        }
        return l;
      }
      if (ls(n) === Tc) {
        for (var g in l = {}, t.set(n, l), s !== null && t.set(s, l), n) l[g] = cs(n[g], t, r, a, null, o);
        return l;
      }
      if (n instanceof Date) return structuredClone(n);
      if (typeof n.toJSON == "function" && !o) return cs(n.toJSON(), t, r, a, n);
    }
    if (n instanceof EventTarget) return n;
    try {
      return structuredClone(n);
    } catch {
      return n;
    }
  }
  let mn = null;
  function qi(n) {
    mn = n;
  }
  function Ia(n) {
    return Rc().get(n);
  }
  function Ma(n, t) {
    return Rc().set(n, t), t;
  }
  function nt(n, t = !1, r) {
    mn = { p: mn, c: null, e: null, s: n, x: null, l: Vi && !t ? { s: null, u: null, $: [] } : null };
  }
  function rt(n) {
    var t = mn, r = t.e;
    if (r !== null) for (var a of (t.e = null, r)) du(a);
    return n !== void 0 && (t.x = n), mn = t.p, n != null ? n : {};
  }
  function Gi() {
    return !Vi || mn !== null && mn.l === null;
  }
  function Rc(n) {
    var t;
    return mn === null && ho(), (t = mn.c) != null ? t : mn.c = new Map((function(r) {
      let a = r.p;
      for (; a !== null; ) {
        const s = a.c;
        if (s !== null) return s;
        a = a.p;
      }
      return null;
    })(mn) || void 0);
  }
  let bi = [];
  function Nc() {
    var n = bi;
    bi = [], so(n);
  }
  function Wa(n) {
    if (bi.length === 0 && !xl) {
      var t = bi;
      queueMicrotask(() => {
        t === bi && Nc();
      });
    }
    bi.push(n);
  }
  function Bh() {
    for (; bi.length > 0; ) Nc();
  }
  const Ch = /* @__PURE__ */ new WeakMap();
  function Qc(n) {
    var t = Zt;
    if (t === null) return Yt.f |= pi, n;
    if ((t.f & uo) === 0) {
      if ((t.f & oo) === 0) throw !t.parent && n instanceof Error && Wc(n), n;
      t.b.error(n);
    } else Oi(n, t);
  }
  function Oi(n, t) {
    for (; t !== null; ) {
      if ((t.f & oo) !== 0) try {
        return void t.b.error(n);
      } catch (r) {
        n = r;
      }
      t = t.parent;
    }
    throw n instanceof Error && Wc(n), n;
  }
  function Wc(n) {
    const t = Ch.get(n);
    t && (di(n, "message", { value: t.message }), di(n, "stack", { value: t.stack }));
  }
  const us = /* @__PURE__ */ new Set();
  let xn = null, ml = null, pr = null, bo = /* @__PURE__ */ new Set(), oa = [], ds = null, fo = !1, xl = !1;
  ol = /* @__PURE__ */ new WeakMap(), cl = /* @__PURE__ */ new WeakMap(), ri = /* @__PURE__ */ new WeakMap(), Oa = /* @__PURE__ */ new WeakMap(), ul = /* @__PURE__ */ new WeakMap(), dl = /* @__PURE__ */ new WeakMap(), gl = /* @__PURE__ */ new WeakMap(), kr = /* @__PURE__ */ new WeakSet(), Zs = function(n, t) {
    var r;
    n.f ^= lr;
    for (var a = n.first; a !== null; ) {
      var s = a.f, o = !!(96 & s), c = o && (s & lr) !== 0 || (s & sa) !== 0 || this.skipped_effects.has(a);
      if ((a.f & oo) !== 0 && ((r = a.b) != null && r.is_pending()) && (t = { parent: t, effect: a, effects: [], render_effects: [], block_effects: [] }), !c && a.fn !== null) {
        o ? a.f ^= lr : 4 & s ? t.effects.push(a) : ps(a) && ((a.f & _l) !== 0 && t.block_effects.push(a), fs(a));
        var l = a.first;
        if (l !== null) {
          a = l;
          continue;
        }
      }
      var i = a.parent;
      for (a = a.next; a === null && i !== null; ) i === t.effect && (cn(this, kr, ai).call(this, t.effects), cn(this, kr, ai).call(this, t.render_effects), cn(this, kr, ai).call(this, t.block_effects), t = t.parent), a = i.next, i = i.parent;
    }
  }, ai = function(n) {
    for (const t of n)
      ((t.f & la) !== 0 ? Pe(this, dl) : Pe(this, gl)).push(t), cr(t, lr);
  }, Js = function() {
    if (Pe(this, Oa) === 0) {
      for (const n of Pe(this, cl)) n();
      Pe(this, cl).clear();
    }
    Pe(this, ri) === 0 && cn(this, kr, Bc).call(this);
  }, Bc = function() {
    var n, t;
    if (us.size > 1) {
      Pe(this, ol).clear();
      var r = pr, a = !0, s = { parent: null, effect: null, effects: [], render_effects: [], block_effects: [] };
      for (const o of us) {
        if (o === this) {
          a = !1;
          continue;
        }
        const c = [];
        for (const [i, u] of this.current) {
          if (o.current.has(i)) {
            if (!a || u === o.current.get(i)) continue;
            o.current.set(i, u);
          }
          c.push(i);
        }
        if (c.length === 0) continue;
        const l = [...o.current.keys()].filter((i) => !this.current.has(i));
        if (l.length > 0) {
          for (const i of c) Zc(i, l);
          if (oa.length > 0) {
            xn = o, o.apply();
            for (const i of oa) cn(n = o, kr, Zs).call(n, i, s);
            oa = [], o.deactivate();
          }
        }
      }
      xn = null, pr = r;
    }
    this.committed = !0, us.delete(this), (t = Pe(this, ul)) == null || t.resolve();
  };
  let fi = class Pc {
    constructor() {
      St(this, kr), zn(this, "committed", !1), zn(this, "current", /* @__PURE__ */ new Map()), St(this, ol, /* @__PURE__ */ new Map()), St(this, cl, /* @__PURE__ */ new Set()), St(this, ri, 0), St(this, Oa, 0), St(this, ul, null), St(this, dl, []), St(this, gl, []), zn(this, "skipped_effects", /* @__PURE__ */ new Set());
    }
    process(t) {
      oa = [], ml = null, this.apply();
      var r = { parent: null, effect: null, effects: [], render_effects: [], block_effects: [] };
      for (const a of t) cn(this, kr, Zs).call(this, a, r);
      cn(this, kr, Js).call(this), Pe(this, Oa) > 0 ? (cn(this, kr, ai).call(this, r.effects), cn(this, kr, ai).call(this, r.render_effects), cn(this, kr, ai).call(this, r.block_effects)) : (ml = this, xn = null, Uc(r.render_effects), Uc(r.effects), ml = null), pr = null;
    }
    capture(t, r) {
      Pe(this, ol).has(t) || Pe(this, ol).set(t, r), this.current.set(t, t.v), pr == null || pr.set(t, t.v);
    }
    activate() {
      xn = this;
    }
    deactivate() {
      xn = null, pr = null;
    }
    flush() {
      if (oa.length > 0) {
        if (this.activate(), Hc(), xn !== null && xn !== this) return;
      } else cn(this, kr, Js).call(this);
      this.deactivate();
      for (const t of bo) if (bo.delete(t), t(), xn !== null) break;
    }
    increment(t) {
      Mt(this, ri, Pe(this, ri) + 1), t && Mt(this, Oa, Pe(this, Oa) + 1);
    }
    decrement(t) {
      Mt(this, ri, Pe(this, ri) - 1), t && Mt(this, Oa, Pe(this, Oa) - 1);
      for (const r of Pe(this, dl)) cr(r, la), vi(r);
      for (const r of Pe(this, gl)) cr(r, hi), vi(r);
      Mt(this, dl, []), Mt(this, gl, []), this.flush();
    }
    add_callback(t) {
      Pe(this, cl).add(t);
    }
    settled() {
      var t;
      return ((t = Pe(this, ul)) != null ? t : Mt(this, ul, qc())).promise;
    }
    static ensure() {
      if (xn === null) {
        const t = xn = new Pc();
        us.add(xn), xl || Pc.enqueue(() => {
          xn === t && t.flush();
        });
      }
      return xn;
    }
    static enqueue(t) {
      Wa(t);
    }
    apply() {
    }
  };
  function _(n) {
    var t = xl;
    xl = !0;
    try {
      for (; ; ) {
        if (Bh(), oa.length === 0 && (xn == null || xn.flush(), oa.length === 0)) return void (ds = null);
        Hc();
      }
    } finally {
      xl = t;
    }
  }
  function Hc() {
    var n = Li;
    fo = !0;
    try {
      var t = 0;
      for (ku(!0); oa.length > 0; ) {
        var r = fi.ensure();
        t++ > 1e3 && Ih(), r.process(oa), Ha.clear();
      }
    } finally {
      fo = !1, ku(n), ds = null;
    }
  }
  function Ih() {
    try {
      (function() {
        throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
      })();
    } catch (n) {
      Oi(n, ds);
    }
  }
  let ca = null;
  function Uc(n) {
    var t = n.length;
    if (t !== 0) {
      for (var r = 0; r < t; ) {
        var a = n[r++];
        if (!(24576 & a.f) && ps(a) && (ca = /* @__PURE__ */ new Set(), fs(a), a.deps === null && a.first === null && a.nodes_start === null && (a.teardown === null && a.ac === null ? bu(a) : a.fn = null), (ca == null ? void 0 : ca.size) > 0)) {
          Ha.clear();
          for (const s of ca) {
            if (24576 & s.f) continue;
            const o = [s];
            let c = s.parent;
            for (; c !== null; ) ca.has(c) && (ca.delete(c), o.push(c)), c = c.parent;
            for (let l = o.length - 1; l >= 0; l--) {
              const i = o[l];
              24576 & i.f || fs(i);
            }
          }
          ca.clear();
        }
      }
      ca = null;
    }
  }
  function Zc(n, t) {
    if (n.reactions !== null) for (const r of n.reactions) {
      const a = r.f;
      2 & a ? Zc(r, t) : 4194320 & a && Jc(r, t) && (cr(r, la), vi(r));
    }
  }
  function Jc(n, t) {
    if (n.deps !== null) {
      for (const r of n.deps)
        if (t.includes(r) || 2 & r.f && Jc(r, t)) return !0;
    }
    return !1;
  }
  function vi(n) {
    for (var t = ds = n; t.parent !== null; ) {
      var r = (t = t.parent).f;
      if (fo && t === Zt && (r & _l) !== 0) return;
      if (96 & r) {
        if ((r & lr) === 0) return;
        t.f ^= lr;
      }
    }
    oa.push(t);
  }
  function Yc(n) {
    let t, r = 0, a = za(0);
    return () => {
      Yt === null || Zr || (e(a), Sl(() => (r === 0 && (t = sn(() => n(() => xr(a)))), r += 1, () => {
        Wa(() => {
          r -= 1, r === 0 && (t == null || t(), t = void 0, xr(a));
        });
      })));
    };
  }
  class Mh {
    constructor(t, r, a) {
      St(this, Ar), zn(this, "parent"), St(this, ra, !1), St(this, Dr), St(this, Ul, vt ? Tt : null), St(this, ma), St(this, zi), St(this, xa), St(this, Nr, null), St(this, mr, null), St(this, ya, null), St(this, ii, null), St(this, li, 0), St(this, Fa, 0), St(this, $i, !1), St(this, si, null), St(this, Ys, () => {
        Pe(this, si) && Fi(Pe(this, si), Pe(this, li));
      }), St(this, Ks, Yc(() => (Mt(this, si, za(Pe(this, li))), () => {
        Mt(this, si, null);
      }))), Mt(this, Dr, t), Mt(this, ma, r), Mt(this, zi, a), this.parent = Zt.b, Mt(this, ra, !!Pe(this, ma).pending), Mt(this, xa, $a(() => {
        if (Zt.b = this, vt) {
          const s = Pe(this, Ul);
          Tr(), s.nodeType === 8 && s.data === as ? cn(this, Ar, Ic).call(this) : cn(this, Ar, Cc).call(this);
        } else {
          try {
            Mt(this, Nr, wr(() => a(Pe(this, Dr))));
          } catch (s) {
            this.error(s);
          }
          Pe(this, Fa) > 0 ? cn(this, Ar, Jl).call(this) : Mt(this, ra, !1);
        }
      }, 589952)), vt && Mt(this, Dr, Tt);
    }
    is_pending() {
      return Pe(this, ra) || !!this.parent && this.parent.is_pending();
    }
    has_pending_snippet() {
      return !!Pe(this, ma).pending;
    }
    update_pending_count(t) {
      cn(this, Ar, Xs).call(this, t), Mt(this, li, Pe(this, li) + t), bo.add(Pe(this, Ys));
    }
    get_effect_pending() {
      return Pe(this, Ks).call(this), e(Pe(this, si));
    }
    error(t) {
      var r = Pe(this, ma).onerror;
      let a = Pe(this, ma).failed;
      if (Pe(this, $i) || !r && !a) throw t;
      Pe(this, Nr) && (Qn(Pe(this, Nr)), Mt(this, Nr, null)), Pe(this, mr) && (Qn(Pe(this, mr)), Mt(this, mr, null)), Pe(this, ya) && (Qn(Pe(this, ya)), Mt(this, ya, null)), vt && (En(Pe(this, Ul)), Ca(), En(os()));
      var s = !1, o = !1;
      const c = () => {
        s ? console.warn("https://svelte.dev/e/svelte_boundary_reset_noop") : (s = !0, o && (function() {
          throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
        })(), fi.ensure(), Mt(this, li, 0), Pe(this, ya) !== null && Ei(Pe(this, ya), () => {
          Mt(this, ya, null);
        }), Mt(this, ra, this.has_pending_snippet()), Mt(this, Nr, cn(this, Ar, Zl).call(this, () => (Mt(this, $i, !1), wr(() => Pe(this, zi).call(this, Pe(this, Dr)))))), Pe(this, Fa) > 0 ? cn(this, Ar, Jl).call(this) : Mt(this, ra, !1));
      };
      var l = Yt;
      try {
        er(null), o = !0, r == null || r(t, c), o = !1;
      } catch (i) {
        Oi(i, Pe(this, xa) && Pe(this, xa).parent);
      } finally {
        er(l);
      }
      a && Wa(() => {
        Mt(this, ya, cn(this, Ar, Zl).call(this, () => {
          Mt(this, $i, !0);
          try {
            return wr(() => {
              a(Pe(this, Dr), () => t, () => c);
            });
          } catch (i) {
            return Oi(i, Pe(this, xa).parent), null;
          } finally {
            Mt(this, $i, !1);
          }
        }));
      });
    }
  }
  function Kc(n, t, r) {
    const a = Gi() ? yl : gs;
    if (t.length !== 0) {
      var s = xn, o = Zt, c = (function() {
        var i = Zt, u = Yt, g = mn, x = xn, h = vt;
        if (h) var b = Tt;
        return function() {
          ua(i), er(u), qi(g), x == null || x.activate(), h && (sr(!0), En(b));
        };
      })(), l = vt;
      Promise.all(t.map((i) => zh(i))).then((i) => {
        c();
        try {
          r([...n.map(a), ...i]);
        } catch (u) {
          (o.f & Di) === 0 && Oi(u, o);
        }
        l && sr(!1), s == null || s.deactivate(), vo();
      }).catch((i) => {
        Oi(i, o);
      });
    } else r(n.map(a));
  }
  function vo() {
    ua(null), er(null), qi(null);
  }
  function yl(n) {
    var t = 2050, r = Yt !== null && 2 & Yt.f ? Yt : null;
    return Zt === null || r !== null && (r.f & Wr) !== 0 ? t |= Wr : Zt.f |= Oc, { ctx: mn, deps: null, effects: null, equals: Lc, f: t, fn: n, reactions: null, rv: 0, v: Un, wv: 0, parent: r != null ? r : Zt, ac: null };
  }
  function zh(n, t) {
    let r = Zt;
    r === null && (function() {
      throw new Error("https://svelte.dev/e/async_derived_orphan");
    })();
    var a = r.b, s = void 0, o = za(Un), c = !Yt, l = /* @__PURE__ */ new Map();
    return (function(i) {
      Ur(4718592, i, !0);
    })(() => {
      var i, u = qc();
      s = u.promise;
      try {
        Promise.resolve(n()).then(u.resolve, u.reject).then(() => {
          g === xn && g.committed && g.deactivate(), vo();
        });
      } catch (b) {
        u.reject(b), vo();
      }
      var g = xn;
      if (c) {
        var x = !a.is_pending();
        a.update_pending_count(1), g.increment(x), (i = l.get(g)) == null || i.reject(Ti), l.delete(g), l.set(g, u);
      }
      const h = (b, f = void 0) => {
        if (g.activate(), f) f !== Ti && (o.f |= pi, Fi(o, f));
        else {
          (o.f & pi) !== 0 && (o.f ^= pi), Fi(o, b);
          for (const [y, m] of l) {
            if (l.delete(y), y === g) break;
            m.reject(Ti);
          }
        }
        c && (a.update_pending_count(-1), g.decrement(x));
      };
      u.promise.then(h, (b) => h(null, b || "unknown"));
    }), wl(() => {
      for (const i of l.values()) i.reject(Ti);
    }), new Promise((i) => {
      (function u(g) {
        function x() {
          g === s ? i(o) : u(s);
        }
        g.then(x, x);
      })(s);
    });
  }
  function d(n) {
    const t = yl(n);
    return xu(t), t;
  }
  function gs(n) {
    const t = yl(n);
    return t.equals = jc, t;
  }
  function Xc(n) {
    var t = n.effects;
    if (t !== null) {
      n.effects = null;
      for (var r = 0; r < t.length; r += 1) Qn(t[r]);
    }
  }
  function _o(n) {
    var t, r = Zt;
    ua((function(a) {
      for (var s = a.parent; s !== null; ) {
        if (!(2 & s.f)) return s;
        s = s.parent;
      }
      return null;
    })(n));
    try {
      Xc(n), t = Bu(n);
    } finally {
      ua(r);
    }
    return t;
  }
  function eu(n) {
    var t = _o(n);
    n.equals(t) || (n.v = t, n.wv = Pu()), _i || (pr !== null ? pr.set(n, n.v) : cr(n, !Ua && (n.f & Wr) === 0 || n.deps === null ? lr : hi));
  }
  ra = /* @__PURE__ */ new WeakMap(), Dr = /* @__PURE__ */ new WeakMap(), Ul = /* @__PURE__ */ new WeakMap(), ma = /* @__PURE__ */ new WeakMap(), zi = /* @__PURE__ */ new WeakMap(), xa = /* @__PURE__ */ new WeakMap(), Nr = /* @__PURE__ */ new WeakMap(), mr = /* @__PURE__ */ new WeakMap(), ya = /* @__PURE__ */ new WeakMap(), ii = /* @__PURE__ */ new WeakMap(), li = /* @__PURE__ */ new WeakMap(), Fa = /* @__PURE__ */ new WeakMap(), $i = /* @__PURE__ */ new WeakMap(), si = /* @__PURE__ */ new WeakMap(), Ys = /* @__PURE__ */ new WeakMap(), Ks = /* @__PURE__ */ new WeakMap(), Ar = /* @__PURE__ */ new WeakSet(), Cc = function() {
    try {
      Mt(this, Nr, wr(() => Pe(this, zi).call(this, Pe(this, Dr))));
    } catch (n) {
      this.error(n);
    }
    Mt(this, ra, !1);
  }, Ic = function() {
    const n = Pe(this, ma).pending;
    n && (Mt(this, mr, wr(() => n(Pe(this, Dr)))), fi.enqueue(() => {
      Mt(this, Nr, cn(this, Ar, Zl).call(this, () => (fi.ensure(), wr(() => Pe(this, zi).call(this, Pe(this, Dr)))))), Pe(this, Fa) > 0 ? cn(this, Ar, Jl).call(this) : (Ei(Pe(this, mr), () => {
        Mt(this, mr, null);
      }), Mt(this, ra, !1));
    }));
  }, Zl = function(n) {
    var t = Zt, r = Yt, a = mn;
    ua(Pe(this, xa)), er(Pe(this, xa)), qi(Pe(this, xa).ctx);
    try {
      return n();
    } catch (s) {
      return Qc(s), null;
    } finally {
      ua(t), er(r), qi(a);
    }
  }, Jl = function() {
    const n = Pe(this, ma).pending;
    Pe(this, Nr) !== null && (Mt(this, ii, document.createDocumentFragment()), _u(Pe(this, Nr), Pe(this, ii))), Pe(this, mr) === null && Mt(this, mr, wr(() => n(Pe(this, Dr))));
  }, Xs = function(n) {
    var t;
    this.has_pending_snippet() ? (Mt(this, Fa, Pe(this, Fa) + n), Pe(this, Fa) === 0 && (Mt(this, ra, !1), Pe(this, mr) && Ei(Pe(this, mr), () => {
      Mt(this, mr, null);
    }), Pe(this, ii) && (Pe(this, Dr).before(Pe(this, ii)), Mt(this, ii, null)))) : this.parent && cn(t = this.parent, Ar, Xs).call(t, n);
  };
  const Ha = /* @__PURE__ */ new Map();
  function za(n, t) {
    return { f: 0, v: n, reactions: null, equals: Lc, rv: 0, wv: 0 };
  }
  function Ge(n, t) {
    const r = za(n);
    return xu(r), r;
  }
  function ko(n, t = !1, r = !0) {
    var a, s;
    const o = za(n);
    return t || (o.equals = jc), Vi && r && mn !== null && mn.l !== null && ((s = (a = mn.l).s) != null ? s : a.s = []).push(o), o;
  }
  function te(n, t, r = !1) {
    return Yt !== null && (!Zr || (Yt.f & wh) !== 0) && Gi() && 4325394 & Yt.f && !(qr != null && qr.includes(n)) && (function() {
      throw new Error("https://svelte.dev/e/state_unsafe_mutation");
    })(), Fi(n, r ? ut(t) : t);
  }
  function Fi(n, t) {
    if (!n.equals(t)) {
      var r = n.v;
      _i ? Ha.set(n, t) : Ha.set(n, r), n.v = t, fi.ensure().capture(n, r), 2 & n.f && ((n.f & la) !== 0 && _o(n), cr(n, (n.f & Wr) === 0 ? lr : hi)), n.wv = Pu(), tu(n, la), !Gi() || Zt === null || (Zt.f & lr) === 0 || 96 & Zt.f || (Gr === null ? (function(a) {
        Gr = a;
      })([n]) : Gr.push(n));
    }
    return t;
  }
  function xr(n) {
    te(n, n.v + 1);
  }
  function tu(n, t) {
    var r = n.reactions;
    if (r !== null) for (var a = Gi(), s = r.length, o = 0; o < s; o++) {
      var c = r[o], l = c.f;
      if (a || c !== Zt) {
        var i = (l & la) === 0;
        i && cr(c, t), 2 & l ? tu(c, hi) : i && ((l & _l) !== 0 && ca !== null && ca.add(c), vi(c));
      }
    }
  }
  function ut(n) {
    if (typeof n != "object" || n === null || Ba in n) return n;
    const t = ls(n);
    if (t !== Tc && t !== xh) return n;
    var r = /* @__PURE__ */ new Map(), a = vl(n), s = Ge(0), o = Jr, c = (l) => {
      if (Jr === o) return l();
      var i = Yt, u = Jr;
      er(null), wu(o);
      var g = l();
      return er(i), wu(u), g;
    };
    return a && r.set("length", Ge(n.length)), new Proxy(n, { defineProperty(l, i, u) {
      "value" in u && u.configurable !== !1 && u.enumerable !== !1 && u.writable !== !1 || (function() {
        throw new Error("https://svelte.dev/e/state_descriptors_fixed");
      })();
      var g = r.get(i);
      return g === void 0 ? g = c(() => {
        var x = Ge(u.value);
        return r.set(i, x), x;
      }) : te(g, u.value, !0), !0;
    }, deleteProperty(l, i) {
      var u = r.get(i);
      if (u === void 0) {
        if (i in l) {
          const g = c(() => Ge(Un));
          r.set(i, g), xr(s);
        }
      } else te(u, Un), xr(s);
      return !0;
    }, get(l, i, u) {
      var g;
      if (i === Ba) return n;
      var x = r.get(i), h = i in l;
      if (x !== void 0 || h && !((g = gi(l, i)) != null && g.writable) || (x = c(() => Ge(ut(h ? l[i] : Un))), r.set(i, x)), x !== void 0) {
        var b = e(x);
        return b === Un ? void 0 : b;
      }
      return Reflect.get(l, i, u);
    }, getOwnPropertyDescriptor(l, i) {
      var u = Reflect.getOwnPropertyDescriptor(l, i);
      if (u && "value" in u) {
        var g = r.get(i);
        g && (u.value = e(g));
      } else if (u === void 0) {
        var x = r.get(i), h = x == null ? void 0 : x.v;
        if (x !== void 0 && h !== Un) return { enumerable: !0, configurable: !0, value: h, writable: !0 };
      }
      return u;
    }, has(l, i) {
      var u;
      if (i === Ba) return !0;
      var g = r.get(i), x = g !== void 0 && g.v !== Un || Reflect.has(l, i);
      return (g !== void 0 || Zt !== null && (!x || (u = gi(l, i)) != null && u.writable)) && (g === void 0 && (g = c(() => Ge(x ? ut(l[i]) : Un)), r.set(i, g)), e(g) === Un) ? !1 : x;
    }, set(l, i, u, g) {
      var x, h = r.get(i), b = i in l;
      if (a && i === "length") for (var f = u; f < h.v; f += 1) {
        var y = r.get(f + "");
        y !== void 0 ? te(y, Un) : f in l && (y = c(() => Ge(Un)), r.set(f + "", y));
      }
      h === void 0 ? b && !((x = gi(l, i)) != null && x.writable) || (te(h = c(() => Ge(void 0)), ut(u)), r.set(i, h)) : (b = h.v !== Un, te(h, c(() => ut(u))));
      var m = Reflect.getOwnPropertyDescriptor(l, i);
      if (m != null && m.set && m.set.call(g, u), !b) {
        if (a && typeof i == "string") {
          var z = r.get("length"), S = Number(i);
          Number.isInteger(S) && S >= z.v && te(z, S + 1);
        }
        xr(s);
      }
      return !0;
    }, ownKeys(l) {
      e(s);
      var i = Reflect.ownKeys(l).filter((x) => {
        var h = r.get(x);
        return h === void 0 || h.v !== Un;
      });
      for (var [u, g] of r) g.v === Un || u in l || i.push(u);
      return i;
    }, setPrototypeOf() {
      (function() {
        throw new Error("https://svelte.dev/e/state_prototype_fixed");
      })();
    } });
  }
  function nu(n) {
    try {
      if (n !== null && typeof n == "object" && Ba in n) return n[Ba];
    } catch {
    }
    return n;
  }
  function $h(n, t) {
    return Object.is(nu(n), nu(t));
  }
  var ru, au, iu, lu;
  function mo() {
    if (ru === void 0) {
      ru = window, au = /Firefox/.test(navigator.userAgent);
      var n = Element.prototype, t = Node.prototype, r = Text.prototype;
      iu = gi(t, "firstChild").get, lu = gi(t, "nextSibling").get, Vc(n) && (n.__click = void 0, n.__className = void 0, n.__attributes = null, n.__style = void 0, n.__e = void 0), Vc(r) && (r.__t = void 0);
    }
  }
  function Vr(n = "") {
    return document.createTextNode(n);
  }
  function Zn(n) {
    return iu.call(n);
  }
  function Hr(n) {
    return lu.call(n);
  }
  function P(n, t) {
    if (!vt) return Zn(n);
    var r = Zn(Tt);
    if (r === null) r = Tt.appendChild(Vr());
    else if (t && r.nodeType !== 3) {
      var a = Vr();
      return r == null || r.before(a), En(a), a;
    }
    return En(r), r;
  }
  function _e(n, t = !1) {
    if (!vt) {
      var r = Zn(n);
      return r instanceof Comment && r.data === "" ? Hr(r) : r;
    }
    if (t && (Tt == null ? void 0 : Tt.nodeType) !== 3) {
      var a = Vr();
      return Tt == null || Tt.before(a), En(a), a;
    }
    return Tt;
  }
  function V(n, t = 1, r = !1) {
    let a = vt ? Tt : n;
    for (var s; t--; ) s = a, a = Hr(a);
    if (!vt) return a;
    if (r && (a == null ? void 0 : a.nodeType) !== 3) {
      var o = Vr();
      return a === null ? s == null || s.after(o) : a.before(o), En(o), o;
    }
    return En(a), a;
  }
  function su(n) {
    n.textContent = "";
  }
  function Dh(n, t) {
    if (t) {
      const r = document.body;
      n.autofocus = !0, Wa(() => {
        document.activeElement === r && n.focus();
      });
    }
  }
  let ou = !1;
  function cu() {
    ou || (ou = !0, document.addEventListener("reset", (n) => {
      Promise.resolve().then(() => {
        var t;
        if (!n.defaultPrevented) for (const r of n.target.elements) (t = r.__on_r) == null || t.call(r);
      });
    }, { capture: !0 }));
  }
  function hs(n) {
    var t = Yt, r = Zt;
    er(null), ua(null);
    try {
      return n();
    } finally {
      er(t), ua(r);
    }
  }
  function uu(n) {
    Zt === null && Yt === null && (function() {
      throw new Error("https://svelte.dev/e/effect_orphan");
    })(), Yt !== null && (Yt.f & Wr) !== 0 && Zt === null && (function() {
      throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
    })(), _i && (function() {
      throw new Error("https://svelte.dev/e/effect_in_teardown");
    })();
  }
  function Ur(n, t, r, a = !0) {
    var s, o = Zt;
    o !== null && (o.f & sa) !== 0 && (n |= sa);
    var c = { ctx: mn, deps: null, nodes_start: null, nodes_end: null, f: n | la, first: null, fn: t, last: null, next: null, parent: o, b: o && o.b, prev: null, teardown: null, transitions: null, wv: 0, ac: null };
    if (r) try {
      fs(c), c.f |= uo;
    } catch (u) {
      throw Qn(c), u;
    }
    else t !== null && vi(c);
    if (a) {
      var l = c;
      if (r && l.deps === null && l.teardown === null && l.nodes_start === null && l.first === l.last && (l.f & Oc) === 0 && (l = l.first), l !== null && (l.parent = o, o !== null && (function(u, g) {
        var x = g.last;
        x === null ? g.last = g.first = u : (x.next = u, u.prev = x, g.last = u);
      })(l, o), Yt !== null && 2 & Yt.f && (n & Gc) === 0)) {
        var i = Yt;
        ((s = i.effects) != null ? s : i.effects = []).push(l);
      }
    }
    return c;
  }
  function wl(n) {
    const t = Ur(8, null, !1);
    return cr(t, lr), t.teardown = n, t;
  }
  function tt(n) {
    var t;
    uu();
    var r = Zt.f;
    if (!(!Yt && (r & ss) !== 0 && (r & uo) === 0)) return du(n);
    var a = mn;
    ((t = a.e) != null ? t : a.e = []).push(n);
  }
  function du(n) {
    return Ur(1048580, n, !1);
  }
  function yr(n) {
    return uu(), Ur(1048584, n, !0);
  }
  function Pl(n) {
    return Ur(4, n, !1);
  }
  function Sl(n, t = 0) {
    return Ur(8 | t, n, !0);
  }
  function ke(n, t = [], r = []) {
    Kc(t, r, (a) => {
      Ur(8, () => n(...a.map(e)), !0);
    });
  }
  function $a(n, t = 0) {
    return Ur(_l | t, n, !0);
  }
  function wr(n, t = !0) {
    return Ur(524320, n, !0, t);
  }
  function gu(n) {
    var t = n.teardown;
    if (t !== null) {
      const r = _i, a = Yt;
      mu(!0), er(null);
      try {
        t.call(null);
      } finally {
        mu(r), er(a);
      }
    }
  }
  function hu(n, t = !1) {
    var r = n.first;
    for (n.first = n.last = null; r !== null; ) {
      const s = r.ac;
      s !== null && hs(() => {
        s.abort(Ti);
      });
      var a = r.next;
      (r.f & Gc) !== 0 ? r.parent = null : Qn(r, t), r = a;
    }
  }
  function Qn(n, t = !0) {
    var r = !1;
    (t || 262144 & n.f) && n.nodes_start !== null && n.nodes_end !== null && (pu(n.nodes_start, n.nodes_end), r = !0), hu(n, t && !r), bs(n, 0), cr(n, Di);
    var a = n.transitions;
    if (a !== null) for (const o of a) o.stop();
    gu(n);
    var s = n.parent;
    s !== null && s.first !== null && bu(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes_start = n.nodes_end = n.ac = null;
  }
  function pu(n, t) {
    for (; n !== null; ) {
      var r = n === t ? null : Hr(n);
      n.remove(), n = r;
    }
  }
  function bu(n) {
    var t = n.parent, r = n.prev, a = n.next;
    r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === n && (t.first = a), t.last === n && (t.last = r));
  }
  function Ei(n, t, r = !0) {
    var a = [];
    xo(n, a, !0), fu(a, () => {
      r && Qn(n), t && t();
    });
  }
  function fu(n, t) {
    var r = n.length;
    if (r > 0) {
      var a = () => --r || t();
      for (var s of n) s.out(a);
    } else t();
  }
  function xo(n, t, r) {
    if ((n.f & sa) === 0) {
      if (n.f ^= sa, n.transitions !== null) for (const o of n.transitions) (o.is_global || r) && t.push(o);
      for (var a = n.first; a !== null; ) {
        var s = a.next;
        xo(a, t, ((a.f & Ai) !== 0 || (a.f & ss) !== 0) && r), a = s;
      }
    }
  }
  function yo(n) {
    vu(n, !0);
  }
  function vu(n, t) {
    if ((n.f & sa) !== 0) {
      n.f ^= sa, (n.f & lr) === 0 && (cr(n, la), vi(n));
      for (var r = n.first; r !== null; ) {
        var a = r.next;
        vu(r, ((r.f & Ai) !== 0 || (r.f & ss) !== 0) && t), r = a;
      }
      if (n.transitions !== null) for (const s of n.transitions) (s.is_global || t) && s.in();
    }
  }
  function _u(n, t) {
    for (var r = n.nodes_start, a = n.nodes_end; r !== null; ) {
      var s = r === a ? null : Hr(r);
      t.append(r), r = s;
    }
  }
  let Li = !1;
  function ku(n) {
    Li = n;
  }
  let _i = !1;
  function mu(n) {
    _i = n;
  }
  let Yt = null, Zr = !1;
  function er(n) {
    Yt = n;
  }
  let Zt = null;
  function ua(n) {
    Zt = n;
  }
  let qr = null;
  function xu(n) {
    Yt !== null && (qr === null ? qr = [n] : qr.push(n));
  }
  let or = null, Pr = 0, Gr = null, yu = 1, Bl = 0, Jr = Bl;
  function wu(n) {
    Jr = n;
  }
  let Ua = !1;
  function Pu() {
    return ++yu;
  }
  function ps(n) {
    var t, r, a = n.f;
    if ((a & la) !== 0) return !0;
    if ((a & hi) !== 0) {
      var s = n.deps, o = (a & Wr) !== 0;
      if (s !== null) {
        var c, l, i = (a & co) !== 0, u = o && Zt !== null && !Ua, g = s.length;
        if ((i || u) && (Zt === null || (Zt.f & Di) === 0)) {
          var x = n, h = x.parent;
          for (c = 0; c < g; c++) l = s[c], !i && ((t = l == null ? void 0 : l.reactions) != null && t.includes(x)) || ((r = l.reactions) != null ? r : l.reactions = []).push(x);
          i && (x.f ^= co), u && h !== null && (h.f & Wr) === 0 && (x.f ^= Wr);
        }
        for (c = 0; c < g; c++) if (ps(l = s[c]) && eu(l), l.wv > n.wv) return !0;
      }
      o && (Zt === null || Ua) || cr(n, lr);
    }
    return !1;
  }
  function Su(n, t, r = !0) {
    var a = n.reactions;
    if (a !== null && !(qr != null && qr.includes(n))) for (var s = 0; s < a.length; s++) {
      var o = a[s];
      2 & o.f ? Su(o, t, !1) : t === o && (r ? cr(o, la) : (o.f & lr) !== 0 && cr(o, hi), vi(o));
    }
  }
  function Bu(n) {
    var t, r, a = or, s = Pr, o = Gr, c = Yt, l = Ua, i = qr, u = mn, g = Zr, x = Jr, h = n.f;
    or = null, Pr = 0, Gr = null, Ua = (h & Wr) !== 0 && (Zr || !Li || Yt === null), Yt = 96 & h ? null : n, qr = null, qi(n.ctx), Zr = !1, Jr = ++Bl, n.ac !== null && (hs(() => {
      n.ac.abort(Ti);
    }), n.ac = null);
    try {
      n.f |= go;
      var b = (0, n.fn)(), f = n.deps;
      if (or !== null) {
        var y;
        if (bs(n, Pr), f !== null && Pr > 0) for (f.length = Pr + or.length, y = 0; y < or.length; y++) f[Pr + y] = or[y];
        else n.deps = f = or;
        if (!Ua || 2 & h && n.reactions !== null) for (y = Pr; y < f.length; y++) ((r = (t = f[y]).reactions) != null ? r : t.reactions = []).push(n);
      } else f !== null && Pr < f.length && (bs(n, Pr), f.length = Pr);
      if (Gi() && Gr !== null && !Zr && f !== null && !(6146 & n.f)) for (y = 0; y < Gr.length; y++) Su(Gr[y], n);
      return c !== null && c !== n && (Bl++, Gr !== null && (o === null ? o = Gr : o.push(...Gr))), (n.f & pi) !== 0 && (n.f ^= pi), b;
    } catch (m) {
      return Qc(m);
    } finally {
      n.f ^= go, or = a, Pr = s, Gr = o, Yt = c, Ua = l, qr = i, qi(u), Zr = g, Jr = x;
    }
  }
  function Ah(n, t) {
    let r = t.reactions;
    if (r !== null) {
      var a = mh.call(r, n);
      if (a !== -1) {
        var s = r.length - 1;
        s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
      }
    }
    r === null && 2 & t.f && (or === null || !or.includes(t)) && (cr(t, hi), 768 & t.f || (t.f ^= co), Xc(t), bs(t, 0));
  }
  function bs(n, t) {
    var r = n.deps;
    if (r !== null) for (var a = t; a < r.length; a++) Ah(n, r[a]);
  }
  function fs(n) {
    var t = n.f;
    if ((t & Di) === 0) {
      cr(n, lr);
      var r = Zt, a = Li;
      Zt = n, Li = !0;
      try {
        (t & _l) !== 0 ? (function(o) {
          for (var c = o.first; c !== null; ) {
            var l = c.next;
            (c.f & ss) === 0 && Qn(c), c = l;
          }
        })(n) : hu(n), gu(n);
        var s = Bu(n);
        n.teardown = typeof s == "function" ? s : null, n.wv = yu;
      } finally {
        Li = a, Zt = r;
      }
    }
  }
  async function vs() {
    await Promise.resolve(), _();
  }
  function e(n) {
    var t, r = !!(2 & n.f);
    if (Yt === null || Zr) {
      if (r && n.deps === null && n.effects === null) {
        var a = n, s = a.parent;
        s !== null && (s.f & Wr) === 0 && (a.f ^= Wr);
      }
    } else if (!(Zt !== null && (Zt.f & Di) !== 0) && !(qr != null && qr.includes(n))) {
      var o = Yt.deps;
      if ((Yt.f & go) !== 0) n.rv < Bl && (n.rv = Bl, or === null && o !== null && o[Pr] === n ? Pr++ : or === null ? or = [n] : Ua && or.includes(n) || or.push(n));
      else {
        ((t = Yt.deps) != null ? t : Yt.deps = []).push(n);
        var c = n.reactions;
        c === null ? n.reactions = [Yt] : c.includes(Yt) || c.push(Yt);
      }
    }
    if (_i) {
      if (Ha.has(n)) return Ha.get(n);
      if (r) {
        var l = (a = n).v;
        return ((a.f & lr) === 0 && a.reactions !== null || Cu(a)) && (l = _o(a)), Ha.set(a, l), l;
      }
    } else if (r) {
      if (a = n, pr == null ? void 0 : pr.has(a)) return pr.get(a);
      ps(a) && eu(a);
    }
    if (pr != null && pr.has(n)) return pr.get(n);
    if ((n.f & pi) !== 0) throw n.v;
    return n.v;
  }
  function Cu(n) {
    if (n.v === Un) return !0;
    if (n.deps === null) return !1;
    for (const t of n.deps)
      if (Ha.has(t) || 2 & t.f && Cu(t)) return !0;
    return !1;
  }
  function sn(n) {
    var t = Zr;
    try {
      return Zr = !0, n();
    } finally {
      Zr = t;
    }
  }
  const Th = -7169;
  function cr(n, t) {
    n.f = n.f & Th | t;
  }
  function Iu(n) {
    if (typeof n == "object" && n && !(n instanceof EventTarget)) {
      if (Ba in n) wo(n);
      else if (!Array.isArray(n)) for (let t in n) {
        const r = n[t];
        typeof r == "object" && r && Ba in r && wo(r);
      }
    }
  }
  function wo(n, t = /* @__PURE__ */ new Set()) {
    if (!(typeof n != "object" || n === null || n instanceof EventTarget || t.has(n))) {
      t.add(n), n instanceof Date && n.getTime();
      for (let a in n) try {
        wo(n[a], t);
      } catch {
      }
      const r = ls(n);
      if (r !== Object.prototype && r !== Array.prototype && r !== Map.prototype && r !== Set.prototype && r !== Date.prototype) {
        const a = Ac(r);
        for (let s in a) {
          const o = a[s].get;
          if (o) try {
            o.call(n);
          } catch {
          }
        }
      }
    }
  }
  const Mu = /* @__PURE__ */ new Set(), Po = /* @__PURE__ */ new Set();
  function So(n, t, r, a = {}) {
    function s(o) {
      if (a.capture || Cl.call(t, o), !o.cancelBubble) return hs(() => r == null ? void 0 : r.call(this, o));
    }
    return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Wa(() => {
      t.addEventListener(n, s, a);
    }) : t.addEventListener(n, s, a), s;
  }
  function _s(n, t, r, a, s) {
    var o = { capture: a, passive: s }, c = So(n, t, r, o);
    (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && wl(() => {
      t.removeEventListener(n, c, o);
    });
  }
  function Wn(n) {
    for (var t = 0; t < n.length; t++) Mu.add(n[t]);
    for (var r of Po) r(n);
  }
  let zu = null;
  function Cl(n) {
    var t, r = this, a = r.ownerDocument, s = n.type, o = ((t = n.composedPath) == null ? void 0 : t.call(n)) || [], c = o[0] || n.target;
    zu = n;
    var l = 0, i = zu === n && n.__root;
    if (i) {
      var u = o.indexOf(i);
      if (u !== -1 && (r === document || r === window)) return void (n.__root = r);
      var g = o.indexOf(r);
      if (g === -1) return;
      u <= g && (l = u);
    }
    if ((c = o[l] || n.target) !== r) {
      di(n, "currentTarget", { configurable: !0, get: () => c || a });
      var x = Yt, h = Zt;
      er(null), ua(null);
      try {
        for (var b, f = []; c !== null; ) {
          var y = c.assignedSlot || c.parentNode || c.host || null;
          try {
            var m = c["__" + s];
            if (m != null && (!c.disabled || n.target === c)) if (vl(m)) {
              var [z, ...S] = m;
              z.apply(c, [n, ...S]);
            } else m.call(c, n);
          } catch ($) {
            b ? f.push($) : b = $;
          }
          if (n.cancelBubble || y === r || y === null) break;
          c = y;
        }
        if (b) {
          for (let $ of f) queueMicrotask(() => {
            throw $;
          });
          throw b;
        }
      } finally {
        n.__root = r, delete n.currentTarget, er(x), ua(h);
      }
    }
  }
  function Bo(n) {
    var t = document.createElement("template");
    return t.innerHTML = n.replaceAll("<!>", "<!---->"), t.content;
  }
  function br(n, t) {
    var r = Zt;
    r.nodes_start === null && (r.nodes_start = n, r.nodes_end = t);
  }
  function M(n, t) {
    var r, a = !!(1 & t), s = !!(2 & t), o = !n.startsWith("<!>");
    return () => {
      if (vt) return br(Tt, null), Tt;
      r === void 0 && (r = Bo(o ? n : "<!>" + n), a || (r = Zn(r)));
      var c = s || au ? document.importNode(r, !0) : r.cloneNode(!0);
      return a ? br(Zn(c), c.lastChild) : br(c, c), c;
    };
  }
  function Vh(n, t, r = "svg") {
    var a, s = !n.startsWith("<!>"), o = !!(1 & t), c = `<${r}>${s ? n : "<!>" + n}</${r}>`;
    return () => {
      if (vt) return br(Tt, null), Tt;
      if (!a) {
        var l = Zn(Bo(c));
        if (o) for (a = document.createDocumentFragment(); Zn(l); ) a.appendChild(Zn(l));
        else a = Zn(l);
      }
      var i = a.cloneNode(!0);
      return o ? br(Zn(i), i.lastChild) : br(i, i), i;
    };
  }
  function Ln(n, t) {
    return Vh(n, t, "svg");
  }
  function tr(n = "") {
    if (!vt) {
      var t = Vr(n + "");
      return br(t, t), t;
    }
    var r = Tt;
    return r.nodeType !== 3 && (r.before(r = Vr()), En(r)), br(r, r), r;
  }
  function $e() {
    if (vt) return br(Tt, null), Tt;
    var n = document.createDocumentFragment(), t = document.createComment(""), r = Vr();
    return n.append(t, r), br(t, r), n;
  }
  function p(n, t) {
    if (vt) return Zt.nodes_end = Tt, void Tr();
    n !== null && n.before(t);
  }
  function qh(n) {
    return n.endsWith("capture") && n !== "gotpointercapture" && n !== "lostpointercapture";
  }
  const Gh = ["beforeinput", "click", "change", "dblclick", "contextmenu", "focusin", "focusout", "input", "keydown", "keyup", "mousedown", "mousemove", "mouseout", "mouseover", "mouseup", "pointerdown", "pointermove", "pointerout", "pointerover", "pointerup", "touchend", "touchmove", "touchstart"];
  function Oh(n) {
    return Gh.includes(n);
  }
  const Fh = { formnovalidate: "formNoValidate", ismap: "isMap", nomodule: "noModule", playsinline: "playsInline", readonly: "readOnly", defaultvalue: "defaultValue", defaultchecked: "defaultChecked", srcobject: "srcObject", novalidate: "noValidate", allowfullscreen: "allowFullscreen", disablepictureinpicture: "disablePictureInPicture", disableremoteplayback: "disableRemotePlayback" };
  function Eh(n) {
    var t;
    return n = n.toLowerCase(), (t = Fh[n]) != null ? t : n;
  }
  const Lh = ["touchstart", "touchmove"];
  function jh(n) {
    return Lh.includes(n);
  }
  const Rh = ["textarea", "script", "style", "title"];
  function pt(n, t) {
    var r, a = t == null ? "" : typeof t == "object" ? t + "" : t;
    a !== ((r = n.__t) != null ? r : n.__t = n.nodeValue) && (n.__t = a, n.nodeValue = a + "");
  }
  function $u(n, t) {
    return Du(n, t);
  }
  function Nh(n, t) {
    var r;
    mo(), t.intro = (r = t.intro) != null && r;
    const a = t.target, s = vt, o = Tt;
    try {
      for (var c = Zn(a); c && (c.nodeType !== 8 || c.data !== "["); ) c = Hr(c);
      if (!c) throw ui;
      sr(!0), En(c);
      const l = Du(n, { ...t, anchor: c });
      return sr(!1), l;
    } catch (l) {
      if (l instanceof Error && l.message.split(`
`).some((i) => i.startsWith("https://svelte.dev/e/"))) throw l;
      return l !== ui && console.warn("Failed to hydrate: ", l), t.recover === !1 && (function() {
        throw new Error("https://svelte.dev/e/hydration_failed");
      })(), mo(), su(a), sr(!1), $u(n, t);
    } finally {
      sr(s), En(o);
    }
  }
  const ji = /* @__PURE__ */ new Map();
  function Du(n, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: c = !0 }) {
    mo();
    var l = /* @__PURE__ */ new Set(), i = (x) => {
      for (var h = 0; h < x.length; h++) {
        var b = x[h];
        if (!l.has(b)) {
          l.add(b);
          var f = jh(b);
          t.addEventListener(b, Cl, { passive: f });
          var y = ji.get(b);
          y === void 0 ? (document.addEventListener(b, Cl, { passive: f }), ji.set(b, 1)) : ji.set(b, y + 1);
        }
      }
    };
    i(lo(Mu)), Po.add(i);
    var u = void 0, g = (function(x) {
      fi.ensure();
      const h = Ur(524352, x, !0);
      return (b = {}) => new Promise((f) => {
        b.outro ? Ei(h, () => {
          Qn(h), f(void 0);
        }) : (Qn(h), f(void 0));
      });
    })(() => {
      var x = r != null ? r : t.appendChild(Vr());
      return (function(h, b, f) {
        new Mh(h, b, f);
      })(x, { pending: () => {
      } }, (h) => {
        if (o && (nt({}), mn.c = o), s && (a.$$events = s), vt && br(h, null), u = n(h, a) || {}, vt && (Zt.nodes_end = Tt, Tt === null || Tt.nodeType !== 8 || Tt.data !== "]")) throw kl(), ui;
        o && rt();
      }), () => {
        var h;
        for (var b of l) {
          t.removeEventListener(b, Cl);
          var f = ji.get(b);
          --f === 0 ? (document.removeEventListener(b, Cl), ji.delete(b)) : ji.set(b, f);
        }
        Po.delete(i), x !== r && ((h = x.parentNode) == null || h.removeChild(x));
      };
    });
    return Co.set(u, g), u;
  }
  let Co = /* @__PURE__ */ new WeakMap();
  class Il {
    constructor(t, r = !0) {
      zn(this, "anchor"), St(this, Ea, /* @__PURE__ */ new Map()), St(this, La, /* @__PURE__ */ new Map()), St(this, ja, /* @__PURE__ */ new Map()), St(this, Yl, !0), St(this, eo, () => {
        var a = xn;
        if (Pe(this, Ea).has(a)) {
          var s = Pe(this, Ea).get(a), o = Pe(this, La).get(s);
          if (o) yo(o);
          else {
            var c = Pe(this, ja).get(s);
            c && (Pe(this, La).set(s, c.effect), Pe(this, ja).delete(s), c.fragment.lastChild.remove(), this.anchor.before(c.fragment), o = c.effect);
          }
          for (const [l, i] of Pe(this, Ea)) {
            if (Pe(this, Ea).delete(l), l === a) break;
            const u = Pe(this, ja).get(i);
            u && (Qn(u.effect), Pe(this, ja).delete(i));
          }
          for (const [l, i] of Pe(this, La)) {
            if (l === s) continue;
            const u = () => {
              if (Array.from(Pe(this, Ea).values()).includes(l)) {
                var g = document.createDocumentFragment();
                _u(i, g), g.append(Vr()), Pe(this, ja).set(l, { effect: i, fragment: g });
              } else Qn(i);
              Pe(this, La).delete(l);
            };
            Pe(this, Yl) || !o ? Ei(i, u, !1) : u();
          }
        }
      }), this.anchor = t, Mt(this, Yl, r);
    }
    ensure(t, r) {
      var a = xn;
      !r || Pe(this, La).has(t) || Pe(this, ja).has(t) || Pe(this, La).set(t, wr(() => r(this.anchor))), Pe(this, Ea).set(a, t), vt && (this.anchor = Tt), Pe(this, eo).call(this);
    }
  }
  function ks(n, t, ...r) {
    var a = new Il(n);
    $a(() => {
      var s;
      const o = (s = t()) != null ? s : null;
      a.ensure(o, o && ((c) => o(c, ...r)));
    }, Ai);
  }
  function Za(n) {
    var t, r, a;
    mn === null && ho(), Vi && mn.l !== null ? (t = mn, a = t.l, (r = a.u) != null ? r : a.u = { a: [], b: [], m: [] }).m.push(n) : tt(() => {
      const s = sn(n);
      if (typeof s == "function") return s;
    });
  }
  function T(n, t, r = !1) {
    vt && Tr();
    var a = new Il(n);
    function s(o, c) {
      if (vt && o === (Ec(n) === as)) {
        var l = os();
        return En(l), a.anchor = l, sr(!1), a.ensure(o, c), void sr(!0);
      }
      a.ensure(o, c);
    }
    $a(() => {
      var o = !1;
      t((c, l = !0) => {
        o = !0, s(l, c);
      }), o || s(!1, null);
    }, r ? Ai : 0);
  }
  function it(n, t, r) {
    vt && Tr();
    var a = new Il(n), s = !Gi();
    $a(() => {
      var o = t();
      s && o !== null && typeof o == "object" && (o = {}), a.ensure(o, r);
    });
  }
  function Yr(n, t) {
    return t;
  }
  function Lt(n, t, r, a, s, o = null) {
    var c = n, l = { flags: t, items: /* @__PURE__ */ new Map(), first: null };
    if (4 & t) {
      var i = n;
      c = vt ? En(Zn(i)) : i.appendChild(Vr());
    }
    vt && Tr();
    var u, g, x = null, h = !1, b = /* @__PURE__ */ new Map(), f = gs(() => {
      var m = r();
      return vl(m) ? m : m == null ? [] : lo(m);
    });
    function y() {
      (function(m, z, S, $, E, q, W, Q, C) {
        var L, I, N, Y, oe, j, v, B, Z, F, O = !!(8 & W), ie = !!(3 & W), G = z.length, A = S.items, ce = S.first, ue = ce, H = null, ee = [], ve = [];
        if (O) for (F = 0; F < G; F += 1) B = Q(v = z[F], F), (Z = A.get(B)) !== void 0 && ((L = Z.a) == null || L.measure(), (j != null ? j : j = /* @__PURE__ */ new Set()).add(Z));
        for (F = 0; F < G; F += 1) if (B = Q(v = z[F], F), (Z = A.get(B)) !== void 0) {
          if (ie && Qh(Z, v, F, W), (Z.e.f & sa) !== 0 && (yo(Z.e), O && ((I = Z.a) == null || I.unfix(), (j != null ? j : j = /* @__PURE__ */ new Set()).delete(Z))), Z !== ue) {
            if (oe !== void 0 && oe.has(Z)) {
              if (ee.length < ve.length) {
                var D, R = ve[0];
                H = R.prev;
                var de = ee[0], pe = ee[ee.length - 1];
                for (D = 0; D < ee.length; D += 1) Io(ee[D], R, E);
                for (D = 0; D < ve.length; D += 1) oe.delete(ve[D]);
                da(S, de.prev, pe.next), da(S, H, de), da(S, pe, R), ue = R, H = pe, F -= 1, ee = [], ve = [];
              } else oe.delete(Z), Io(Z, ue, E), da(S, Z.prev, Z.next), da(S, Z, H === null ? S.first : H.next), da(S, H, Z), H = Z;
              continue;
            }
            for (ee = [], ve = []; ue !== null && ue.k !== B; ) (ue.e.f & sa) === 0 && (oe != null ? oe : oe = /* @__PURE__ */ new Set()).add(ue), ve.push(ue), ue = ue.next;
            if (ue === null) continue;
            Z = ue;
          }
          ee.push(Z), H = Z, ue = Z.next;
        } else {
          var ne = $.get(B);
          if (ne !== void 0) {
            $.delete(B), A.set(B, ne);
            var J = H ? H.next : ue;
            da(S, H, ne), da(S, ne, J), Io(ne, J, E), H = ne;
          } else
            H = Au(ue ? ue.e.nodes_start : E, S, H, H === null ? S.first : H.next, v, B, F, q, W, C);
          A.set(B, H), ee = [], ve = [], ue = H.next;
        }
        if (ue !== null || oe !== void 0) {
          for (var K = oe === void 0 ? [] : lo(oe); ue !== null; ) (ue.e.f & sa) === 0 && K.push(ue), ue = ue.next;
          var ae = K.length;
          if (ae > 0) {
            var xe = 4 & W && G === 0 ? E : null;
            if (O) {
              for (F = 0; F < ae; F += 1) (N = K[F].a) == null || N.measure();
              for (F = 0; F < ae; F += 1) (Y = K[F].a) == null || Y.fix();
            }
            (function(we, ge, U) {
              for (var X = we.items, se = [], me = ge.length, ye = 0; ye < me; ye++) xo(ge[ye].e, se, !0);
              var ze = me > 0 && se.length === 0 && U !== null;
              if (ze) {
                var Te = U.parentNode;
                su(Te), Te.append(U), X.clear(), da(we, ge[0].prev, ge[me - 1].next);
              }
              fu(se, () => {
                for (var Re = 0; Re < me; Re++) {
                  var Ve = ge[Re];
                  ze || (X.delete(Ve.k), da(we, Ve.prev, Ve.next)), Qn(Ve.e, !ze);
                }
              });
            })(S, K, xe);
          }
        }
        O && Wa(() => {
          var we;
          if (j !== void 0) for (Z of j) (we = Z.a) == null || we.apply();
        });
        for (var fe of (m.first = S.first && S.first.e, m.last = H && H.e, $.values())) Qn(fe.e);
        $.clear();
      })(g, u, l, b, c, s, t, a, r), o !== null && (u.length === 0 ? x ? yo(x) : x = wr(() => o(c)) : x !== null && Ei(x, () => {
        x = null;
      }));
    }
    $a(() => {
      g != null || (g = Zt);
      var m = (u = e(f)).length;
      if (h && m === 0) return;
      h = m === 0;
      let z = !1;
      if (vt && Ec(c) === as != (m === 0) && (En(c = os()), sr(!1), z = !0), vt) {
        for (var S, $ = null, E = 0; E < m; E++) {
          if (Tt.nodeType === 8 && Tt.data === "]") {
            c = Tt, z = !0, sr(!1);
            break;
          }
          var q = u[E], W = a(q, E);
          S = Au(Tt, l, $, null, q, W, E, s, t, r), l.items.set(W, S), $ = S;
        }
        m > 0 && En(os());
      }
      vt ? m === 0 && o && (x = wr(() => o(c))) : y(), z && sr(!0), e(f);
    }), vt && (c = Tt);
  }
  function Qh(n, t, r, a) {
    1 & a && Fi(n.v, t), 2 & a ? Fi(n.i, r) : n.i = r;
  }
  function Au(n, t, r, a, s, o, c, l, i, u, g) {
    var x = 1 & i ? 16 & i ? za(s) : ko(s, !1, !1) : s, h = 2 & i ? za(c) : c, b = { i: h, v: x, k: o, a: null, e: null, prev: r, next: a };
    try {
      return n === null && document.createDocumentFragment().append(n = Vr()), b.e = wr(() => l(n, x, h, u), vt), b.e.prev = r && r.e, b.e.next = a && a.e, r === null ? g || (t.first = b) : (r.next = b, r.e.next = b.e), a !== null && (a.prev = b, a.e.prev = b.e), b;
    } finally {
    }
  }
  function Io(n, t, r) {
    for (var a = n.next ? n.next.e.nodes_start : r, s = t ? t.e.nodes_start : r, o = n.e.nodes_start; o !== null && o !== a; ) {
      var c = Hr(o);
      s.before(o), o = c;
    }
  }
  function da(n, t, r) {
    t === null ? n.first = r : (t.next = r, t.e.next = r && r.e), r !== null && (r.prev = t, r.e.prev = t && t.e);
  }
  function Ee(n, t, r = !1, a = !1, s = !1) {
    var o = n, c = "";
    ke(() => {
      var l, i = Zt;
      if (c !== (c = (l = t()) != null ? l : "")) {
        if (i.nodes_start !== null && (pu(i.nodes_start, i.nodes_end), i.nodes_start = i.nodes_end = null), c !== "") {
          if (vt) {
            Tt.data;
            for (var u = Tr(), g = u; u !== null && (u.nodeType !== 8 || u.data !== ""); ) g = u, u = Hr(u);
            if (u === null) throw kl(), ui;
            return br(Tt, g), void (o = En(u));
          }
          var x = c + "";
          r ? x = `<svg>${x}</svg>` : a && (x = `<math>${x}</math>`);
          var h = Bo(x);
          if ((r || a) && (h = Zn(h)), br(Zn(h), h.lastChild), r || a) for (; Zn(h); ) o.before(Zn(h));
          else o.before(h);
        }
      } else vt && Tr();
    });
  }
  function Tu(n, t, r, a, s) {
    var o;
    vt && Tr();
    var c = (o = t.$$slots) == null ? void 0 : o[r], l = !1;
    c === !0 && (c = t.children, l = !0), c === void 0 || c(n, l ? () => a : a);
  }
  function Vu(n, t, r) {
    vt && Tr();
    var a = new Il(n);
    $a(() => {
      var s, o = (s = t()) != null ? s : null;
      a.ensure(o, o && ((c) => r(c, o)));
    }, Ai);
  }
  function qu(n, t, r, a, s, o) {
    let c = vt;
    vt && Tr();
    var l = null;
    vt && Tt.nodeType === 1 && (l = Tt, Tr());
    var i = vt ? Tt : n, u = new Il(i, !1);
    $a(() => {
      const g = t() || null;
      var x = g === "svg" ? "http://www.w3.org/2000/svg" : null;
      if (g !== null) return u.ensure(g, (h) => {
        if (g) {
          if (br(l = vt ? l : x ? document.createElementNS(x, g) : document.createElement(g), l), a) {
            vt && (f = g, Rh.includes(f)) && l.append(document.createComment(""));
            var b = vt ? Zn(l) : l.appendChild(Vr());
            vt && (b === null ? sr(!1) : En(b)), a(l, b);
          }
          Zt.nodes_end = l, h.before(l);
        }
        var f;
        vt && En(h);
      }), () => {
      };
      u.ensure(null, null);
    }, Ai), wl(() => {
    }), c && (sr(!0), En(i));
  }
  function Mo(n, t, r) {
    Pl(() => {
      var a = sn(() => t(n, r == null ? void 0 : r()) || {});
      if (r && (a != null && a.update)) {
        var s = !1, o = {};
        Sl(() => {
          var c = r();
          Iu(c), s && po(o, c) && (o = c, a.update(c));
        }), s = !0;
      }
      if (a != null && a.destroy) return () => a.destroy();
    });
  }
  function Wh(n, t) {
    var r, a = void 0;
    $a(() => {
      a !== (a = t()) && (r && (Qn(r), r = null), a && (r = wr(() => {
        Pl(() => a(n));
      })));
    });
  }
  function Gu(n) {
    var t, r, a = "";
    if (typeof n == "string" || typeof n == "number") a += n;
    else if (typeof n == "object") if (Array.isArray(n)) {
      var s = n.length;
      for (t = 0; t < s; t++) n[t] && (r = Gu(n[t])) && (a && (a += " "), a += r);
    } else for (r in n) n[r] && (a && (a += " "), a += r);
    return a;
  }
  function Ri(n) {
    return typeof n == "object" ? (function() {
      for (var t, r, a = 0, s = "", o = arguments.length; a < o; a++) (t = arguments[a]) && (r = Gu(t)) && (s && (s += " "), s += r);
      return s;
    })(n) : n != null ? n : "";
  }
  Ea = /* @__PURE__ */ new WeakMap(), La = /* @__PURE__ */ new WeakMap(), ja = /* @__PURE__ */ new WeakMap(), Yl = /* @__PURE__ */ new WeakMap(), eo = /* @__PURE__ */ new WeakMap();
  const Ou = [...` 	
\r\f \v\uFEFF`];
  function Fu(n, t = !1) {
    var r = t ? " !important;" : ";", a = "";
    for (var s in n) {
      var o = n[s];
      o != null && o !== "" && (a += " " + s + ": " + o + r);
    }
    return a;
  }
  function zo(n) {
    return n[0] !== "-" || n[1] !== "-" ? n.toLowerCase() : n;
  }
  function Rt(n, t, r, a, s, o) {
    var c = n.__className;
    if (vt || c !== r || c === void 0) {
      var l = (function(g, x, h) {
        var b = g == null ? "" : "" + g;
        if (x && (b = b ? b + " " + x : x), h) {
          for (var f in h) if (h[f]) b = b ? b + " " + f : f;
          else if (b.length) for (var y = f.length, m = 0; (m = b.indexOf(f, m)) >= 0; ) {
            var z = m + y;
            m !== 0 && !Ou.includes(b[m - 1]) || z !== b.length && !Ou.includes(b[z]) ? m = z : b = (m === 0 ? "" : b.substring(0, m)) + b.substring(z + 1);
          }
        }
        return b === "" ? null : b;
      })(r, a, o);
      vt && l === n.getAttribute("class") || (l == null ? n.removeAttribute("class") : t ? n.className = l : n.setAttribute("class", l)), n.__className = r;
    } else if (o && s !== o) for (var i in o) {
      var u = !!o[i];
      s != null && u === !!s[i] || n.classList.toggle(i, u);
    }
    return o;
  }
  function $o(n, t = {}, r, a) {
    for (var s in r) {
      var o = r[s];
      t[s] !== o && (r[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, a));
    }
  }
  function Nt(n, t, r, a) {
    var s = n.__style;
    if (vt || s !== t) {
      var o = (function(c, l) {
        if (l) {
          var i, u, g = "";
          if (Array.isArray(l) ? (i = l[0], u = l[1]) : i = l, c) {
            c = String(c).replaceAll(/\s*\/\*.*?\*\/\s*/g, "").trim();
            var x = !1, h = 0, b = !1, f = [];
            i && f.push(...Object.keys(i).map(zo)), u && f.push(...Object.keys(u).map(zo));
            var y = 0, m = -1;
            const E = c.length;
            for (var z = 0; z < E; z++) {
              var S = c[z];
              if (b ? S === "/" && c[z - 1] === "*" && (b = !1) : x ? x === S && (x = !1) : S === "/" && c[z + 1] === "*" ? b = !0 : S === '"' || S === "'" ? x = S : S === "(" ? h++ : S === ")" && h--, !b && x === !1 && h === 0) {
                if (S === ":" && m === -1) m = z;
                else if (S === ";" || z === E - 1) {
                  if (m !== -1) {
                    var $ = zo(c.substring(y, m).trim());
                    f.includes($) || (S !== ";" && z++, g += " " + c.substring(y, z).trim() + ";");
                  }
                  y = z + 1, m = -1;
                }
              }
            }
          }
          return i && (g += Fu(i)), u && (g += Fu(u, !0)), (g = g.trim()) === "" ? null : g;
        }
        return c == null ? null : String(c);
      })(t, a);
      vt && o === n.getAttribute("style") || (o == null ? n.removeAttribute("style") : n.style.cssText = o), n.__style = t;
    } else a && (Array.isArray(a) ? ($o(n, r == null ? void 0 : r[0], a[0]), $o(n, r == null ? void 0 : r[1], a[1], "important")) : $o(n, r, a));
    return a;
  }
  function Ml(n, t, r = !1) {
    if (n.multiple) {
      if (t == null) return;
      if (!vl(t)) return void console.warn("https://svelte.dev/e/select_multiple_invalid_value");
      for (var a of n.options) a.selected = t.includes(Eu(a));
    } else {
      for (a of n.options)
        if ($h(Eu(a), t)) return void (a.selected = !0);
      r && t === void 0 || (n.selectedIndex = -1);
    }
  }
  function Do(n) {
    var t = new MutationObserver(() => {
      Ml(n, n.__value);
    });
    t.observe(n, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["value"] }), wl(() => {
      t.disconnect();
    });
  }
  function Eu(n) {
    return "__value" in n ? n.__value : n.value;
  }
  const Ni = Symbol("class"), Qi = Symbol("style"), Lu = Symbol("is custom element"), ju = Symbol("is html");
  function Da(n) {
    if (vt) {
      var t = !1, r = () => {
        if (!t) {
          if (t = !0, n.hasAttribute("value")) {
            var a = n.value;
            Ie(n, "value", null), n.value = a;
          }
          if (n.hasAttribute("checked")) {
            var s = n.checked;
            Ie(n, "checked", null), n.checked = s;
          }
        }
      };
      n.__on_r = r, Wa(r), cu();
    }
  }
  function ki(n, t) {
    var r = ms(n);
    r.value !== (r.value = t != null ? t : void 0) && (n.value !== t || t === 0 && n.nodeName === "PROGRESS") && (n.value = t != null ? t : "");
  }
  function zl(n, t) {
    var r = ms(n);
    r.checked !== (r.checked = t != null ? t : void 0) && (n.checked = t);
  }
  function Ru(n, t) {
    t ? n.hasAttribute("selected") || n.setAttribute("selected", "") : n.removeAttribute("selected");
  }
  function Ie(n, t, r, a) {
    var s = ms(n);
    vt && (s[t] = n.getAttribute(t), t === "src" || t === "srcset" || t === "href" && n.nodeName === "LINK") || s[t] !== (s[t] = r) && (t === "loading" && (n[Ph] = r), r == null ? n.removeAttribute(t) : typeof r != "string" && Wu(n).includes(t) ? n[t] = r : n.setAttribute(t, r));
  }
  function Nu(n, t, r = [], a = [], s, o = !1, c = !1) {
    Kc(r, a, (l) => {
      var i = void 0, u = {}, g = n.nodeName === "SELECT", x = !1;
      if ($a(() => {
        var b = t(...l.map(e)), f = (function(m, z, S, $, E = !1) {
          if (vt && E && m.tagName === "INPUT") {
            var q = m;
            (q.type === "checkbox" ? "defaultChecked" : "defaultValue") in S || Da(q);
          }
          var W = ms(m), Q = W[Lu], C = !W[ju];
          let L = vt && Q;
          L && sr(!1);
          var I = z || {}, N = m.tagName === "OPTION";
          for (var Y in z) Y in S || (S[Y] = null);
          S.class ? S.class = Ri(S.class) : S[Ni] && (S.class = null), S[Qi] && (S.style != null || (S.style = null));
          var oe = Wu(m);
          for (const O in S) {
            let ie = S[O];
            if (N && O === "value" && ie == null) m.value = m.__value = "", I[O] = ie;
            else if (O !== "class") if (O !== "style") {
              var j = I[O];
              if (ie !== j || ie === void 0 && m.hasAttribute(O)) {
                I[O] = ie;
                var v = O[0] + O[1];
                if (v !== "$$") if (v === "on") {
                  const G = {}, A = "$$" + O;
                  let ce = O.slice(2);
                  var B = Oh(ce);
                  if (qh(ce) && (ce = ce.slice(0, -7), G.capture = !0), !B && j) {
                    if (ie != null) continue;
                    m.removeEventListener(ce, I[A], G), I[A] = null;
                  }
                  if (ie != null) if (B) m[`__${ce}`] = ie, Wn([ce]);
                  else {
                    let ue = function(H) {
                      I[O].call(this, H);
                    };
                    I[A] = So(ce, m, ue, G);
                  }
                  else B && (m[`__${ce}`] = void 0);
                } else if (O === "style") Ie(m, O, ie);
                else if (O === "autofocus") Dh(m, !!ie);
                else if (Q || O !== "__value" && (O !== "value" || ie == null)) if (O === "selected" && N) Ru(m, ie);
                else {
                  var Z = O;
                  C || (Z = Eh(Z));
                  var F = Z === "defaultValue" || Z === "defaultChecked";
                  if (ie != null || Q || F) F || oe.includes(Z) && (Q || typeof ie != "string") ? (m[Z] = ie, Z in W && (W[Z] = Un)) : typeof ie != "function" && Ie(m, Z, ie);
                  else if (W[O] = null, Z === "value" || Z === "checked") {
                    let G = m;
                    const A = z === void 0;
                    if (Z === "value") {
                      let ce = G.defaultValue;
                      G.removeAttribute(Z), G.defaultValue = ce, G.value = G.__value = A ? ce : null;
                    } else {
                      let ce = G.defaultChecked;
                      G.removeAttribute(Z), G.defaultChecked = ce, G.checked = !!A && ce;
                    }
                  } else m.removeAttribute(O);
                }
                else m.value = m.__value = ie;
              }
            } else Nt(m, ie, z == null ? void 0 : z[Qi], S[Qi]), I[O] = ie, I[Qi] = S[Qi];
            else Rt(m, m.namespaceURI === "http://www.w3.org/1999/xhtml", ie, $, z == null ? void 0 : z[Ni], S[Ni]), I[O] = ie, I[Ni] = S[Ni];
          }
          return L && sr(!0), I;
        })(n, i, b, s, o, c);
        x && g && "value" in b && Ml(n, b.value);
        for (let m of Object.getOwnPropertySymbols(u)) b[m] || Qn(u[m]);
        for (let m of Object.getOwnPropertySymbols(b)) {
          var y = b[m];
          m.description !== "@attach" || i && y === i[m] || (u[m] && Qn(u[m]), u[m] = wr(() => Wh(n, () => y))), f[m] = y;
        }
        i = f;
      }), g) {
        var h = n;
        Pl(() => {
          Ml(h, i.value, !0), Do(h);
        });
      }
      x = !0;
    });
  }
  function ms(n) {
    var t;
    return (t = n.__attributes) != null ? t : n.__attributes = { [Lu]: n.nodeName.includes("-"), [ju]: n.namespaceURI === "http://www.w3.org/1999/xhtml" };
  }
  var Qu = /* @__PURE__ */ new Map();
  function Wu(n) {
    var t, r = n.getAttribute("is") || n.nodeName, a = Qu.get(r);
    if (a) return a;
    Qu.set(r, a = []);
    for (var s = n, o = Element.prototype; o !== s; ) {
      for (var c in t = Ac(s)) t[c].set && a.push(c);
      s = ls(s);
    }
    return a;
  }
  function Hh(n, t, r = t) {
    var a = /* @__PURE__ */ new WeakSet();
    (function(s, o, c, l = c) {
      s.addEventListener(o, () => hs(c));
      const i = s.__on_r;
      s.__on_r = i ? () => {
        i(), l(!0);
      } : () => l(!0), cu();
    })(n, "input", async (s) => {
      var o = s ? n.defaultValue : n.value;
      if (o = Ao(n) ? To(o) : o, r(o), xn !== null && a.add(xn), await vs(), o !== (o = t())) {
        var c = n.selectionStart, l = n.selectionEnd, i = n.value.length;
        if (n.value = o != null ? o : "", l !== null) {
          var u = n.value.length;
          c === l && l === i && u > i ? (n.selectionStart = u, n.selectionEnd = u) : (n.selectionStart = c, n.selectionEnd = Math.min(l, u));
        }
      }
    }), (vt && n.defaultValue !== n.value || sn(t) == null && n.value) && (r(Ao(n) ? To(n.value) : n.value), xn !== null && a.add(xn)), Sl(() => {
      var s = t();
      if (n === document.activeElement) {
        var o = ml != null ? ml : xn;
        if (a.has(o)) return;
      }
      Ao(n) && s === To(n.value) || (n.type !== "date" || s || n.value) && s !== n.value && (n.value = s != null ? s : "");
    });
  }
  function Ao(n) {
    var t = n.type;
    return t === "number" || t === "range";
  }
  function To(n) {
    return n === "" ? null : +n;
  }
  const Vo = class {
    constructor(n) {
      St(this, to), St(this, oi, /* @__PURE__ */ new WeakMap()), St(this, hl), St(this, Kl), Mt(this, Kl, n);
    }
    observe(n, t) {
      var r = Pe(this, oi).get(n) || /* @__PURE__ */ new Set();
      return r.add(t), Pe(this, oi).set(n, r), cn(this, to, Mc).call(this).observe(n, Pe(this, Kl)), () => {
        var a = Pe(this, oi).get(n);
        a.delete(t), a.size === 0 && (Pe(this, oi).delete(n), Pe(this, hl).unobserve(n));
      };
    }
  };
  oi = /* @__PURE__ */ new WeakMap(), hl = /* @__PURE__ */ new WeakMap(), Kl = /* @__PURE__ */ new WeakMap(), to = /* @__PURE__ */ new WeakSet(), Mc = function() {
    var n;
    return (n = Pe(this, hl)) != null ? n : Mt(this, hl, new ResizeObserver((t) => {
      for (var r of t) for (var a of (Vo.entries.set(r.target, r), Pe(this, oi).get(r.target) || [])) a(r);
    }));
  }, zn(Vo, "entries", /* @__PURE__ */ new WeakMap());
  var Uh = new Vo({ box: "border-box" });
  function xs(n, t, r) {
    var a = Uh.observe(n, () => r(n[t]));
    Pl(() => (sn(() => r(n[t])), a));
  }
  function Hu(n, t) {
    return n === t || (n == null ? void 0 : n[Ba]) === t;
  }
  function Wi(n = {}, t, r, a) {
    return Pl(() => {
      var s, o;
      return Sl(() => {
        s = o, o = [], sn(() => {
          n !== r(...o) && (t(n, ...o), s && Hu(r(...s), n) && t(null, ...s));
        });
      }), () => {
        Wa(() => {
          o && Hu(r(...o), n) && t(null, ...o);
        });
      };
    }), n;
  }
  function Uu(n, t) {
    if (n.l.s) for (const r of n.l.s) e(r);
    t();
  }
  function Zu(n, t, r) {
    if (n == null) return t(void 0), ia;
    const a = sn(() => n.subscribe(t, r));
    return a.unsubscribe ? () => a.unsubscribe() : a;
  }
  const Hi = [];
  function Kr(n, t = ia) {
    let r = null;
    const a = /* @__PURE__ */ new Set();
    function s(c) {
      if (po(n, c) && (n = c, r)) {
        const l = !Hi.length;
        for (const i of a) i[1](), Hi.push(i, n);
        if (l) {
          for (let i = 0; i < Hi.length; i += 2) Hi[i][0](Hi[i + 1]);
          Hi.length = 0;
        }
      }
    }
    function o(c) {
      s(c(n));
    }
    return { set: s, update: o, subscribe: function(c, l = ia) {
      const i = [c, l];
      return a.add(i), a.size === 1 && (r = t(s, o) || ia), c(n), () => {
        a.delete(i), a.size === 0 && r && (r(), r = null);
      };
    } };
  }
  let Ju, ys = !1, qo = Symbol();
  function De(n, t, r) {
    var a;
    const s = (a = r[t]) != null ? a : r[t] = { store: null, source: ko(void 0), unsubscribe: ia };
    if (s.store !== n && !(qo in r)) if (s.unsubscribe(), s.store = n != null ? n : null, n == null) s.source.v = void 0, s.unsubscribe = ia;
    else {
      var o = !0;
      s.unsubscribe = Zu(n, (c) => {
        o ? s.source.v = c : te(s.source, c);
      }), o = !1;
    }
    return n && qo in r ? (function(c) {
      let l;
      return Zu(c, (i) => l = i)(), l;
    })(n) : e(s.source);
  }
  function _t() {
    const n = {};
    return [n, function() {
      wl(() => {
        for (var t in n)
          n[t].unsubscribe();
        di(n, qo, { enumerable: !1, value: !0 });
      });
    }];
  }
  function k(n, t, r, a) {
    var s, o, c, l, i = !Vi || !!(2 & r), u = !!(8 & r), g = !!(16 & r), x = a, h = !0, b = () => (h && (h = !1, x = g ? sn(a) : a), x);
    if (u) {
      var f = Ba in n || Fc in n;
      c = (o = (s = gi(n, t)) == null ? void 0 : s.set) != null ? o : f && t in n ? (q) => n[t] = q : void 0;
    }
    var y, m = !1;
    if (u ? [l, m] = (function(q) {
      var W = ys;
      try {
        return ys = !1, [q(), ys];
      } finally {
        ys = W;
      }
    })(() => n[t]) : l = n[t], l === void 0 && a !== void 0 && (l = b(), c && (i && (function() {
      throw new Error("https://svelte.dev/e/props_invalid_value");
    })(), c(l))), y = i ? () => {
      var q = n[t];
      return q === void 0 ? b() : (h = !0, q);
    } : () => {
      var q = n[t];
      return q !== void 0 && (x = void 0), q === void 0 ? x : q;
    }, i && !(4 & r)) return y;
    if (c) {
      var z = n.$$legacy;
      return function(q, W) {
        return arguments.length > 0 ? (i && W && !z && !m || c(W ? y() : q), q) : y();
      };
    }
    var S = !1, $ = (1 & r ? yl : gs)(() => (S = !1, y()));
    u && e($);
    var E = Zt;
    return function(q, W) {
      if (arguments.length > 0) {
        const Q = W ? e($) : i && u ? ut(q) : q;
        return te($, Q), S = !0, x !== void 0 && (x = Q), q;
      }
      return _i && S || (E.f & Di) !== 0 ? $.v : e($);
    };
  }
  class Zh {
    constructor(t) {
      var r, a;
      St(this, Ra), St(this, Qr);
      var s = /* @__PURE__ */ new Map(), o = (l, i) => {
        var u = ko(i, !1, !1);
        return s.set(l, u), u;
      };
      const c = new Proxy({ ...t.props || {}, $$events: {} }, { get(l, i) {
        var u;
        return e((u = s.get(i)) != null ? u : o(i, Reflect.get(l, i)));
      }, has(l, i) {
        var u;
        return i === Fc || (e((u = s.get(i)) != null ? u : o(i, Reflect.get(l, i))), Reflect.has(l, i));
      }, set(l, i, u) {
        var g;
        return te((g = s.get(i)) != null ? g : o(i, u), u), Reflect.set(l, i, u);
      } });
      Mt(this, Qr, (t.hydrate ? Nh : $u)(t.component, { target: t.target, anchor: t.anchor, props: c, context: t.context, intro: (r = t.intro) != null && r, recover: t.recover })), (a = t == null ? void 0 : t.props) != null && a.$$host && t.sync !== !1 || _(), Mt(this, Ra, c.$$events);
      for (const l of Object.keys(Pe(this, Qr))) l !== "$set" && l !== "$destroy" && l !== "$on" && di(this, l, { get() {
        return Pe(this, Qr)[l];
      }, set(i) {
        Pe(this, Qr)[l] = i;
      }, enumerable: !0 });
      Pe(this, Qr).$set = (l) => {
        Object.assign(c, l);
      }, Pe(this, Qr).$destroy = () => {
        (function(l, i) {
          const u = Co.get(l);
          u ? (Co.delete(l), u(i)) : Promise.resolve();
        })(Pe(this, Qr));
      };
    }
    $set(t) {
      Pe(this, Qr).$set(t);
    }
    $on(t, r) {
      Pe(this, Ra)[t] = Pe(this, Ra)[t] || [];
      const a = (...s) => r.call(this, ...s);
      return Pe(this, Ra)[t].push(a), () => {
        Pe(this, Ra)[t] = Pe(this, Ra)[t].filter((s) => s !== a);
      };
    }
    $destroy() {
      Pe(this, Qr).$destroy();
    }
  }
  function ws(n, t, r, a) {
    var s;
    const o = (s = r[n]) == null ? void 0 : s.type;
    if (t = o === "Boolean" && typeof t != "boolean" ? t != null : t, !a || !r[n]) return t;
    if (a === "toAttribute") switch (o) {
      case "Object":
      case "Array":
        return t == null ? null : JSON.stringify(t);
      case "Boolean":
        return t ? "" : null;
      case "Number":
        return t == null ? null : t;
      default:
        return t;
    }
    else switch (o) {
      case "Object":
      case "Array":
        return t && JSON.parse(t);
      case "Boolean":
      default:
        return t;
      case "Number":
        return t != null ? +t : t;
    }
  }
  function Ye(n, t, r, a, s, o) {
    let c = class extends Ju {
      constructor() {
        super(n, r, s), this.$$p_d = t;
      }
      static get observedAttributes() {
        return is(t).map((l) => (t[l].attribute || l).toLowerCase());
      }
    };
    return is(t).forEach((l) => {
      di(c.prototype, l, { get() {
        return this.$$c && l in this.$$c ? this.$$c[l] : this.$$d[l];
      }, set(i) {
        var u;
        i = ws(l, i, t), this.$$d[l] = i;
        var g = this.$$c;
        g && ((u = gi(g, l)) != null && u.get ? g[l] = i : g.$set({ [l]: i }));
      } });
    }), a.forEach((l) => {
      di(c.prototype, l, { get() {
        var i;
        return (i = this.$$c) == null ? void 0 : i[l];
      } });
    }), o && (c = o(c)), n.element = c, c;
  }
  Ra = /* @__PURE__ */ new WeakMap(), Qr = /* @__PURE__ */ new WeakMap(), typeof HTMLElement == "function" && (Ju = class extends HTMLElement {
    constructor(n, t, r) {
      super(), zn(this, "$$ctor"), zn(this, "$$s"), zn(this, "$$c"), zn(this, "$$cn", !1), zn(this, "$$d", {}), zn(this, "$$r", !1), zn(this, "$$p_d", {}), zn(this, "$$l", {}), zn(this, "$$l_u", /* @__PURE__ */ new Map()), zn(this, "$$me"), this.$$ctor = n, this.$$s = t, r && this.attachShadow({ mode: "open" });
    }
    addEventListener(n, t, r) {
      if (this.$$l[n] = this.$$l[n] || [], this.$$l[n].push(t), this.$$c) {
        const a = this.$$c.$on(n, t);
        this.$$l_u.set(t, a);
      }
      super.addEventListener(n, t, r);
    }
    removeEventListener(n, t, r) {
      if (super.removeEventListener(n, t, r), this.$$c) {
        const a = this.$$l_u.get(t);
        a && (a(), this.$$l_u.delete(t));
      }
    }
    async connectedCallback() {
      if (this.$$cn = !0, !this.$$c) {
        let t = function(s) {
          return (o) => {
            const c = document.createElement("slot");
            s !== "default" && (c.name = s), p(o, c);
          };
        };
        if (await Promise.resolve(), !this.$$cn || this.$$c) return;
        const r = {}, a = (function(s) {
          const o = {};
          return s.childNodes.forEach((c) => {
            o[c.slot || "default"] = !0;
          }), o;
        })(this);
        for (const s of this.$$s) s in a && (s !== "default" || this.$$d.children ? r[s] = t(s) : (this.$$d.children = t(s), r.default = !0));
        for (const s of this.attributes) {
          const o = this.$$g_p(s.name);
          o in this.$$d || (this.$$d[o] = ws(o, s.value, this.$$p_d, "toProp"));
        }
        for (const s in this.$$p_d) s in this.$$d || this[s] === void 0 || (this.$$d[s] = this[s], delete this[s]);
        this.$$c = (n = { component: this.$$ctor, target: this.shadowRoot || this, props: { ...this.$$d, $$slots: r, $$host: this } }, new Zh(n)), this.$$me = (function(s) {
          fi.ensure();
          const o = Ur(524352, s, !0);
          return () => {
            Qn(o);
          };
        })(() => {
          Sl(() => {
            var s;
            this.$$r = !0;
            for (const o of is(this.$$c)) {
              if (!((s = this.$$p_d[o]) != null && s.reflect)) continue;
              this.$$d[o] = this.$$c[o];
              const c = ws(o, this.$$d[o], this.$$p_d, "toAttribute");
              c == null ? this.removeAttribute(this.$$p_d[o].attribute || o) : this.setAttribute(this.$$p_d[o].attribute || o, c);
            }
            this.$$r = !1;
          });
        });
        for (const s in this.$$l) for (const o of this.$$l[s]) {
          const c = this.$$c.$on(s, o);
          this.$$l_u.set(o, c);
        }
        this.$$l = {};
      }
      var n;
    }
    attributeChangedCallback(n, t, r) {
      var a;
      this.$$r || (n = this.$$g_p(n), this.$$d[n] = ws(n, r, this.$$p_d, "toProp"), (a = this.$$c) == null || a.$set({ [n]: this.$$d[n] }));
    }
    disconnectedCallback() {
      this.$$cn = !1, Promise.resolve().then(() => {
        !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
      });
    }
    $$g_p(n) {
      return is(this.$$p_d).find((t) => this.$$p_d[t].attribute === n || !this.$$p_d[t].attribute && t.toLowerCase() === n) || n;
    }
  });
  const Jh = ["primaryBackground", "secondaryBackground", "primaryText", "secondaryText", "border", "overlay", "primaryAccent", "primaryAccentText", "badgeBackground", "badgeText", "error"].map((n) => `brand_${n}`), Yh = { primaryBackground: "#EDEDED", secondaryBackground: "#FFFFFF", primaryText: "#000000", secondaryText: "#555555", border: "#0000004D", overlay: "#000000", primaryAccent: "#000000", primaryAccentText: "#FFFFFF", badgeBackground: "#000000", badgeText: "#FFFFFF", error: "#D72C2C" };
  function Yu(n) {
    return typeof n == "string" && Jh.includes(n);
  }
  function Kh(n, t) {
    return Yu(n) ? (function(r) {
      const a = r.slice(1).match(/../g).map((s) => parseInt(s, 16));
      return { red: a[0], green: a[1], blue: a[2], alpha: a.length > 3 ? a[3] / 255 : 1 };
    })((function(r, a) {
      var s;
      const o = (function(c) {
        return c.slice(6);
      })(r);
      return (s = a == null ? void 0 : a[o]) != null ? s : Yh[o];
    })(n, t)) : n;
  }
  var rn = ((n) => (n.QuantityBreak = "quantity-break", n.Bxgy = "bxgy", n.Bundle = "bundle", n.MixAndMatch = "mix-and-match", n.Sku = "sku", n))(rn || {});
  function Sr(n, t) {
    return Yu(n) ? Kh(n, t) : Array.isArray(n) ? n.map((r) => Sr(r, t)) : n && typeof n == "object" ? Object.fromEntries(Object.entries(n).map(([r, a]) => [r, Sr(a, t)])) : n;
  }
  const Ku = "config", mi = (n) => {
    const t = Kr(n);
    return Ma(Ku, t), { config: t, setConfig: (r) => {
      t.set(r);
    } };
  }, $n = () => {
    const n = Ia(Ku);
    if (!n) throw new Error("getConfig must be called within a component tree that has setupConfig initialized");
    return n;
  };
  async function Br(n, t, r = {}, a = !0) {
    a && await vs();
    const s = new CustomEvent(t, { detail: r, bubbles: !0, cancelable: !0, composed: !0 });
    n.dispatchEvent(s);
  }
  function xi(n, t) {
    for (const [a, { get: s, set: o }] of Object.entries(Object.getOwnPropertyDescriptors(t.prototype))) o && Object.defineProperty(n.prototype, a, { get: s, set(c) {
      const { type: l } = this.$$p_d[a];
      typeof c == "string" && (l === "Object" || l === "Array") ? ed(c) ? o.call(this, JSON.parse(c)) : Xu(this, a, c, "property", new Error().stack) : o.call(this, c);
    } });
    const { attributeChangedCallback: r } = n.prototype;
    return n.prototype.attributeChangedCallback = function(a, s, o) {
      const c = this.$$g_p(a), { type: l } = this.$$p_d[c];
      if ((l === "Object" || l === "Array") && o && !ed(o)) return c in this.$$d || (this.$$d[c] = void 0), void Xu(this, a, o, "attribute", new Error().stack);
      r.call(this, a, s, o);
    }, n;
  }
  const Or = (n) => {
    typeof document != "undefined" && document.dispatchEvent(new CustomEvent("kaching-bundles-amount-discount-exceeds-price", { detail: n }));
  }, Xu = (n, t, r, a, s) => {
    (n.isConnected ? n : n.ownerDocument).dispatchEvent(new CustomEvent("kaching-bundles-invalid-json-attribute", { bubbles: !0, composed: !0, detail: { tag: n.localName, attribute: t, valuePrefix: r.slice(0, 20), source: a, valueLength: r.length, stack: (s != null ? s : "").slice(0, 2e3) } }));
  }, ed = (n) => {
    try {
      return JSON.parse(n), !0;
    } catch {
      return !1;
    }
  };
  function Xt(n) {
    return typeof n == "number" ? n : Number(n.split("/").pop());
  }
  function td(n, t) {
    return n.find((r) => r.options.every((a, s) => a === t[s]));
  }
  function Fr(n) {
    const t = n.variants.filter((r) => r.availableForSale);
    return t.length > 0 ? { ...n, variants: t } : n;
  }
  function nd(n) {
    const t = n.options.join(" / ");
    if (t && t !== "Default Title") return t;
  }
  var Xh = M("<span> </span>"), ep = M("<div></div>");
  function $l(n, t) {
    nt(t, !0);
    const [r, a] = _t(), s = k(t, "product", 7), o = k(t, "class", 7, ""), c = $n(), l = d(() => De(c, "$config", r).featureFlags.show_single_variant_name ? (function(b) {
      if (b.variants.length !== 1) return;
      const f = b.variants[0];
      return nd(f) ? b.options.map((y, m) => ({ name: y.name, value: f.options[m] })) : void 0;
    })(s()) : void 0);
    var i = { get product() {
      return s();
    }, set product(b) {
      s(b), _();
    }, get class() {
      return o();
    }, set class(b = "") {
      o(b), _();
    } }, u = $e(), g = _e(u), x = (b) => {
      var f = ep();
      Lt(f, 21, () => e(l), (y) => y.name, (y, m) => {
        var z = Xh(), S = P(z);
        w(z), ke(() => {
          var $, E;
          return pt(S, `${($ = e(m).name) != null ? $ : ""}: ${(E = e(m).value) != null ? E : ""}`);
        }), p(y, z);
      }), w(f), ke(() => Rt(f, 1, Ri(["kaching-bundles__single-variant-name", o()]))), p(b, f);
    };
    T(g, (b) => {
      var f;
      (f = e(l)) != null && f.length && b(x);
    }), p(n, u);
    var h = rt(i);
    return a(), h;
  }
  Ye($l, { product: {}, class: {} }, [], [], !0);
  const rd = "swatchSettings", Dl = (n) => {
    const t = Kr(n);
    return Ma(rd, t), { swatchSettings: t, setSwatchSettings: (r) => {
      t.set(r);
    } };
  }, ad = () => {
    const n = Ia(rd);
    if (!n) throw new Error("getSwatchSettings must be called within a component tree that has setupSwatchSettings initialized");
    return n;
  };
  var tp = M("<span> </span>"), np = M("<div></div>");
  function Aa(n, t) {
    nt(t, !0);
    const [r, a] = _t(), s = k(t, "product", 7), o = k(t, "class", 7, ""), c = ad(), l = d(() => De(c, "$swatchSettings", r).showSelectedSwatchName ? [] : s().options.map((b) => b.name));
    var i = { get product() {
      return s();
    }, set product(b) {
      s(b), _();
    }, get class() {
      return o();
    }, set class(b = "") {
      o(b), _();
    } }, u = $e(), g = _e(u), x = (b) => {
      var f = np();
      Lt(f, 21, () => e(l), Yr, (y, m) => {
        var z = tp(), S = P(z, !0);
        w(z), ke(() => pt(S, e(m))), p(y, z);
      }), w(f), ke(() => Rt(f, 1, Ri(["kaching-bundles__bar-variant-names", o()]))), p(b, f);
    };
    T(g, (b) => {
      e(l).length && b(x);
    }), p(n, u);
    var h = rt(i);
    return a(), h;
  }
  Ye(Aa, { product: {}, class: {} }, [], [], !0);
  const Ps = Math.min, yi = Math.max, Ss = Math.round, Bs = Math.floor, ga = (n) => ({ x: n, y: n }), rp = { left: "right", right: "left", bottom: "top", top: "bottom" }, ap = { start: "end", end: "start" };
  function id(n, t, r) {
    return yi(n, Ps(t, r));
  }
  function Cs(n, t) {
    return typeof n == "function" ? n(t) : n;
  }
  function wi(n) {
    return n.split("-")[0];
  }
  function Is(n) {
    return n.split("-")[1];
  }
  function ld(n) {
    return n === "x" ? "y" : "x";
  }
  function sd(n) {
    return n === "y" ? "height" : "width";
  }
  const ip = /* @__PURE__ */ new Set(["top", "bottom"]);
  function Ja(n) {
    return ip.has(wi(n)) ? "y" : "x";
  }
  function od(n) {
    return ld(Ja(n));
  }
  function Go(n) {
    return n.replace(/start|end/g, (t) => ap[t]);
  }
  const cd = ["left", "right"], ud = ["right", "left"], lp = ["top", "bottom"], sp = ["bottom", "top"];
  function op(n, t, r, a) {
    const s = Is(n);
    let o = (function(c, l, i) {
      switch (c) {
        case "top":
        case "bottom":
          return i ? l ? ud : cd : l ? cd : ud;
        case "left":
        case "right":
          return l ? lp : sp;
        default:
          return [];
      }
    })(wi(n), r === "start", a);
    return s && (o = o.map((c) => c + "-" + s), t && (o = o.concat(o.map(Go)))), o;
  }
  function Ms(n) {
    return n.replace(/left|right|bottom|top/g, (t) => rp[t]);
  }
  function zs(n) {
    const { x: t, y: r, width: a, height: s } = n;
    return { width: a, height: s, top: r, left: t, right: t + a, bottom: r + s, x: t, y: r };
  }
  function dd(n, t, r) {
    let { reference: a, floating: s } = n;
    const o = Ja(t), c = od(t), l = sd(c), i = wi(t), u = o === "y", g = a.x + a.width / 2 - s.width / 2, x = a.y + a.height / 2 - s.height / 2, h = a[l] / 2 - s[l] / 2;
    let b;
    switch (i) {
      case "top":
        b = { x: g, y: a.y - s.height };
        break;
      case "bottom":
        b = { x: g, y: a.y + a.height };
        break;
      case "right":
        b = { x: a.x + a.width, y: x };
        break;
      case "left":
        b = { x: a.x - s.width, y: x };
        break;
      default:
        b = { x: a.x, y: a.y };
    }
    switch (Is(t)) {
      case "start":
        b[c] -= h * (r && u ? -1 : 1);
        break;
      case "end":
        b[c] += h * (r && u ? -1 : 1);
    }
    return b;
  }
  async function gd(n, t) {
    var r;
    t === void 0 && (t = {});
    const { x: a, y: s, platform: o, rects: c, elements: l, strategy: i } = n, { boundary: u = "clippingAncestors", rootBoundary: g = "viewport", elementContext: x = "floating", altBoundary: h = !1, padding: b = 0 } = Cs(t, n), f = (function(q) {
      return typeof q != "number" ? (function(W) {
        return { top: 0, right: 0, bottom: 0, left: 0, ...W };
      })(q) : { top: q, right: q, bottom: q, left: q };
    })(b), y = l[h ? x === "floating" ? "reference" : "floating" : x], m = zs(await o.getClippingRect({ element: (r = await (o.isElement == null ? void 0 : o.isElement(y))) == null || r ? y : y.contextElement || await (o.getDocumentElement == null ? void 0 : o.getDocumentElement(l.floating)), boundary: u, rootBoundary: g, strategy: i })), z = x === "floating" ? { x: a, y: s, width: c.floating.width, height: c.floating.height } : c.reference, S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l.floating)), $ = await (o.isElement == null ? void 0 : o.isElement(S)) && await (o.getScale == null ? void 0 : o.getScale(S)) || { x: 1, y: 1 }, E = zs(o.convertOffsetParentRelativeRectToViewportRelativeRect ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({ elements: l, rect: z, offsetParent: S, strategy: i }) : z);
    return { top: (m.top - E.top + f.top) / $.y, bottom: (E.bottom - m.bottom + f.bottom) / $.y, left: (m.left - E.left + f.left) / $.x, right: (E.right - m.right + f.right) / $.x };
  }
  const cp = /* @__PURE__ */ new Set(["left", "top"]);
  function $s() {
    return typeof window != "undefined";
  }
  function Ui(n) {
    return hd(n) ? (n.nodeName || "").toLowerCase() : "#document";
  }
  function Cr(n) {
    var t;
    return (n == null || (t = n.ownerDocument) == null ? void 0 : t.defaultView) || window;
  }
  function ha(n) {
    var t;
    return (t = (hd(n) ? n.ownerDocument : n.document) || window.document) == null ? void 0 : t.documentElement;
  }
  function hd(n) {
    return !!$s() && (n instanceof Node || n instanceof Cr(n).Node);
  }
  function Xr(n) {
    return !!$s() && (n instanceof Element || n instanceof Cr(n).Element);
  }
  function pa(n) {
    return !!$s() && (n instanceof HTMLElement || n instanceof Cr(n).HTMLElement);
  }
  function pd(n) {
    return !(!$s() || typeof ShadowRoot == "undefined") && (n instanceof ShadowRoot || n instanceof Cr(n).ShadowRoot);
  }
  const up = /* @__PURE__ */ new Set(["inline", "contents"]);
  function Al(n) {
    const { overflow: t, overflowX: r, overflowY: a, display: s } = ea(n);
    return /auto|scroll|overlay|hidden|clip/.test(t + a + r) && !up.has(s);
  }
  const dp = /* @__PURE__ */ new Set(["table", "td", "th"]);
  function gp(n) {
    return dp.has(Ui(n));
  }
  const hp = [":popover-open", ":modal"];
  function Ds(n) {
    return hp.some((t) => {
      try {
        return n.matches(t);
      } catch {
        return !1;
      }
    });
  }
  const pp = ["transform", "translate", "scale", "rotate", "perspective"], bp = ["transform", "translate", "scale", "rotate", "perspective", "filter"], fp = ["paint", "layout", "strict", "content"];
  function Oo(n) {
    const t = Fo(), r = Xr(n) ? ea(n) : n;
    return pp.some((a) => !!r[a] && r[a] !== "none") || !!r.containerType && r.containerType !== "normal" || !t && !!r.backdropFilter && r.backdropFilter !== "none" || !t && !!r.filter && r.filter !== "none" || bp.some((a) => (r.willChange || "").includes(a)) || fp.some((a) => (r.contain || "").includes(a));
  }
  function Fo() {
    return !(typeof CSS == "undefined" || !CSS.supports) && CSS.supports("-webkit-backdrop-filter", "none");
  }
  const vp = /* @__PURE__ */ new Set(["html", "body", "#document"]);
  function Zi(n) {
    return vp.has(Ui(n));
  }
  function ea(n) {
    return Cr(n).getComputedStyle(n);
  }
  function As(n) {
    return Xr(n) ? { scrollLeft: n.scrollLeft, scrollTop: n.scrollTop } : { scrollLeft: n.scrollX, scrollTop: n.scrollY };
  }
  function Ya(n) {
    if (Ui(n) === "html") return n;
    const t = n.assignedSlot || n.parentNode || pd(n) && n.host || ha(n);
    return pd(t) ? t.host : t;
  }
  function bd(n) {
    const t = Ya(n);
    return Zi(t) ? n.ownerDocument ? n.ownerDocument.body : n.body : pa(t) && Al(t) ? t : bd(t);
  }
  function Tl(n, t, r) {
    var a;
    t === void 0 && (t = []), r === void 0 && (r = !0);
    const s = bd(n), o = s === ((a = n.ownerDocument) == null ? void 0 : a.body), c = Cr(s);
    if (o) {
      const l = Eo(c);
      return t.concat(c, c.visualViewport || [], Al(s) ? s : [], l && r ? Tl(l) : []);
    }
    return t.concat(s, Tl(s, [], r));
  }
  function Eo(n) {
    return n.parent && Object.getPrototypeOf(n.parent) ? n.frameElement : null;
  }
  function fd(n) {
    const t = ea(n);
    let r = parseFloat(t.width) || 0, a = parseFloat(t.height) || 0;
    const s = pa(n), o = s ? n.offsetWidth : r, c = s ? n.offsetHeight : a, l = Ss(r) !== o || Ss(a) !== c;
    return l && (r = o, a = c), { width: r, height: a, $: l };
  }
  function Lo(n) {
    return Xr(n) ? n : n.contextElement;
  }
  function Ji(n) {
    const t = Lo(n);
    if (!pa(t)) return ga(1);
    const r = t.getBoundingClientRect(), { width: a, height: s, $: o } = fd(t);
    let c = (o ? Ss(r.width) : r.width) / a, l = (o ? Ss(r.height) : r.height) / s;
    return c && Number.isFinite(c) || (c = 1), l && Number.isFinite(l) || (l = 1), { x: c, y: l };
  }
  const _p = ga(0);
  function vd(n) {
    const t = Cr(n);
    return Fo() && t.visualViewport ? { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop } : _p;
  }
  function Pi(n, t, r, a) {
    t === void 0 && (t = !1), r === void 0 && (r = !1);
    const s = n.getBoundingClientRect(), o = Lo(n);
    let c = ga(1);
    t && (a ? Xr(a) && (c = Ji(a)) : c = Ji(n));
    const l = (function(h, b, f) {
      return b === void 0 && (b = !1), !(!f || b && f !== Cr(h)) && b;
    })(o, r, a) ? vd(o) : ga(0);
    let i = (s.left + l.x) / c.x, u = (s.top + l.y) / c.y, g = s.width / c.x, x = s.height / c.y;
    if (o) {
      const h = Cr(o), b = a && Xr(a) ? Cr(a) : a;
      let f = h, y = Eo(f);
      for (; y && a && b !== f; ) {
        const m = Ji(y), z = y.getBoundingClientRect(), S = ea(y), $ = z.left + (y.clientLeft + parseFloat(S.paddingLeft)) * m.x, E = z.top + (y.clientTop + parseFloat(S.paddingTop)) * m.y;
        i *= m.x, u *= m.y, g *= m.x, x *= m.y, i += $, u += E, f = Cr(y), y = Eo(f);
      }
    }
    return zs({ width: g, height: x, x: i, y: u });
  }
  function Ts(n, t) {
    const r = As(n).scrollLeft;
    return t ? t.left + r : Pi(ha(n)).left + r;
  }
  function _d(n, t) {
    const r = n.getBoundingClientRect();
    return { x: r.left + t.scrollLeft - Ts(n, r), y: r.top + t.scrollTop };
  }
  const kp = /* @__PURE__ */ new Set(["absolute", "fixed"]);
  function kd(n, t, r) {
    let a;
    if (t === "viewport") a = (function(s, o) {
      const c = Cr(s), l = ha(s), i = c.visualViewport;
      let u = l.clientWidth, g = l.clientHeight, x = 0, h = 0;
      if (i) {
        u = i.width, g = i.height;
        const f = Fo();
        (!f || f && o === "fixed") && (x = i.offsetLeft, h = i.offsetTop);
      }
      const b = Ts(l);
      if (b <= 0) {
        const f = l.ownerDocument, y = f.body, m = getComputedStyle(y), z = f.compatMode === "CSS1Compat" && parseFloat(m.marginLeft) + parseFloat(m.marginRight) || 0, S = Math.abs(l.clientWidth - y.clientWidth - z);
        S <= 25 && (u -= S);
      } else b <= 25 && (u += b);
      return { width: u, height: g, x, y: h };
    })(n, r);
    else if (t === "document") a = (function(s) {
      const o = ha(s), c = As(s), l = s.ownerDocument.body, i = yi(o.scrollWidth, o.clientWidth, l.scrollWidth, l.clientWidth), u = yi(o.scrollHeight, o.clientHeight, l.scrollHeight, l.clientHeight);
      let g = -c.scrollLeft + Ts(s);
      const x = -c.scrollTop;
      return ea(l).direction === "rtl" && (g += yi(o.clientWidth, l.clientWidth) - i), { width: i, height: u, x: g, y: x };
    })(ha(n));
    else if (Xr(t)) a = (function(s, o) {
      const c = Pi(s, !0, o === "fixed"), l = c.top + s.clientTop, i = c.left + s.clientLeft, u = pa(s) ? Ji(s) : ga(1);
      return { width: s.clientWidth * u.x, height: s.clientHeight * u.y, x: i * u.x, y: l * u.y };
    })(t, r);
    else {
      const s = vd(n);
      a = { x: t.x - s.x, y: t.y - s.y, width: t.width, height: t.height };
    }
    return zs(a);
  }
  function md(n, t) {
    const r = Ya(n);
    return !(r === t || !Xr(r) || Zi(r)) && (ea(r).position === "fixed" || md(r, t));
  }
  function mp(n, t, r) {
    const a = pa(t), s = ha(t), o = r === "fixed", c = Pi(n, !0, o, t);
    let l = { scrollLeft: 0, scrollTop: 0 };
    const i = ga(0);
    function u() {
      i.x = Ts(s);
    }
    if (a || !a && !o) if ((Ui(t) !== "body" || Al(s)) && (l = As(t)), a) {
      const x = Pi(t, !0, o, t);
      i.x = x.x + t.clientLeft, i.y = x.y + t.clientTop;
    } else s && u();
    o && !a && s && u();
    const g = !s || a || o ? ga(0) : _d(s, l);
    return { x: c.left + l.scrollLeft - i.x - g.x, y: c.top + l.scrollTop - i.y - g.y, width: c.width, height: c.height };
  }
  function jo(n) {
    return ea(n).position === "static";
  }
  function xd(n, t) {
    if (!pa(n) || ea(n).position === "fixed") return null;
    if (t) return t(n);
    let r = n.offsetParent;
    return ha(n) === r && (r = r.ownerDocument.body), r;
  }
  function yd(n, t) {
    const r = Cr(n);
    if (Ds(n)) return r;
    if (!pa(n)) {
      let s = Ya(n);
      for (; s && !Zi(s); ) {
        if (Xr(s) && !jo(s)) return s;
        s = Ya(s);
      }
      return r;
    }
    let a = xd(n, t);
    for (; a && gp(a) && jo(a); ) a = xd(a, t);
    return a && Zi(a) && jo(a) && !Oo(a) ? r : a || (function(s) {
      let o = Ya(s);
      for (; pa(o) && !Zi(o); ) {
        if (Oo(o)) return o;
        if (Ds(o)) return null;
        o = Ya(o);
      }
      return null;
    })(n) || r;
  }
  const xp = { convertOffsetParentRelativeRectToViewportRelativeRect: function(n) {
    let { elements: t, rect: r, offsetParent: a, strategy: s } = n;
    const o = s === "fixed", c = ha(a), l = !!t && Ds(t.floating);
    if (a === c || l && o) return r;
    let i = { scrollLeft: 0, scrollTop: 0 }, u = ga(1);
    const g = ga(0), x = pa(a);
    if ((x || !x && !o) && ((Ui(a) !== "body" || Al(c)) && (i = As(a)), pa(a))) {
      const b = Pi(a);
      u = Ji(a), g.x = b.x + a.clientLeft, g.y = b.y + a.clientTop;
    }
    const h = !c || x || o ? ga(0) : _d(c, i);
    return { width: r.width * u.x, height: r.height * u.y, x: r.x * u.x - i.scrollLeft * u.x + g.x + h.x, y: r.y * u.y - i.scrollTop * u.y + g.y + h.y };
  }, getDocumentElement: ha, getClippingRect: function(n) {
    let { element: t, boundary: r, rootBoundary: a, strategy: s } = n;
    const o = [...r === "clippingAncestors" ? Ds(t) ? [] : (function(i, u) {
      const g = u.get(i);
      if (g) return g;
      let x = Tl(i, [], !1).filter((y) => Xr(y) && Ui(y) !== "body"), h = null;
      const b = ea(i).position === "fixed";
      let f = b ? Ya(i) : i;
      for (; Xr(f) && !Zi(f); ) {
        const y = ea(f), m = Oo(f);
        m || y.position !== "fixed" || (h = null), (b ? !m && !h : !m && y.position === "static" && h && kp.has(h.position) || Al(f) && !m && md(i, f)) ? x = x.filter((z) => z !== f) : h = y, f = Ya(f);
      }
      return u.set(i, x), x;
    })(t, this._c) : [].concat(r), a], c = o[0], l = o.reduce((i, u) => {
      const g = kd(t, u, s);
      return i.top = yi(g.top, i.top), i.right = Ps(g.right, i.right), i.bottom = Ps(g.bottom, i.bottom), i.left = yi(g.left, i.left), i;
    }, kd(t, c, s));
    return { width: l.right - l.left, height: l.bottom - l.top, x: l.left, y: l.top };
  }, getOffsetParent: yd, getElementRects: async function(n) {
    const t = this.getOffsetParent || yd, r = this.getDimensions, a = await r(n.floating);
    return { reference: mp(n.reference, await t(n.floating), n.strategy), floating: { x: 0, y: 0, width: a.width, height: a.height } };
  }, getClientRects: function(n) {
    return Array.from(n.getClientRects());
  }, getDimensions: function(n) {
    const { width: t, height: r } = fd(n);
    return { width: t, height: r };
  }, getScale: Ji, isElement: Xr, isRTL: function(n) {
    return ea(n).direction === "rtl";
  } };
  function wd(n, t) {
    return n.x === t.x && n.y === t.y && n.width === t.width && n.height === t.height;
  }
  function yp(n, t, r, a) {
    a === void 0 && (a = {});
    const { ancestorScroll: s = !0, ancestorResize: o = !0, elementResize: c = typeof ResizeObserver == "function", layoutShift: l = typeof IntersectionObserver == "function", animationFrame: i = !1 } = a, u = Lo(n), g = s || o ? [...u ? Tl(u) : [], ...Tl(t)] : [];
    g.forEach((m) => {
      s && m.addEventListener("scroll", r, { passive: !0 }), o && m.addEventListener("resize", r);
    });
    const x = u && l ? (function(m, z) {
      let S, $ = null;
      const E = ha(m);
      function q() {
        var W;
        clearTimeout(S), (W = $) == null || W.disconnect(), $ = null;
      }
      return (function W(Q, C) {
        Q === void 0 && (Q = !1), C === void 0 && (C = 1), q();
        const L = m.getBoundingClientRect(), { left: I, top: N, width: Y, height: oe } = L;
        if (Q || z(), !Y || !oe) return;
        const j = { rootMargin: -Bs(N) + "px " + -Bs(E.clientWidth - (I + Y)) + "px " + -Bs(E.clientHeight - (N + oe)) + "px " + -Bs(I) + "px", threshold: yi(0, Ps(1, C)) || 1 };
        let v = !0;
        function B(Z) {
          const F = Z[0].intersectionRatio;
          if (F !== C) {
            if (!v) return W();
            F ? W(!1, F) : S = setTimeout(() => {
              W(!1, 1e-7);
            }, 1e3);
          }
          F !== 1 || wd(L, m.getBoundingClientRect()) || W(), v = !1;
        }
        try {
          $ = new IntersectionObserver(B, { ...j, root: E.ownerDocument });
        } catch {
          $ = new IntersectionObserver(B, j);
        }
        $.observe(m);
      })(!0), q;
    })(u, r) : null;
    let h, b = -1, f = null;
    c && (f = new ResizeObserver((m) => {
      let [z] = m;
      z && z.target === u && f && (f.unobserve(t), cancelAnimationFrame(b), b = requestAnimationFrame(() => {
        var S;
        (S = f) == null || S.observe(t);
      })), r();
    }), u && !i && f.observe(u), f.observe(t));
    let y = i ? Pi(n) : null;
    return i && (function m() {
      const z = Pi(n);
      y && !wd(y, z) && r(), y = z, h = requestAnimationFrame(m);
    })(), r(), () => {
      var m;
      g.forEach((z) => {
        s && z.removeEventListener("scroll", r), o && z.removeEventListener("resize", r);
      }), x == null || x(), (m = f) == null || m.disconnect(), f = null, i && cancelAnimationFrame(h);
    };
  }
  const wp = function(n) {
    return { name: "offset", options: n, async fn(t) {
      var r, a;
      const { x: s, y: o, placement: c, middlewareData: l } = t, i = await (async function(u, g) {
        const { placement: x, platform: h, elements: b } = u, f = await (h.isRTL == null ? void 0 : h.isRTL(b.floating)), y = wi(x), m = Is(x), z = Ja(x) === "y", S = cp.has(y) ? -1 : 1, $ = f && z ? -1 : 1, E = Cs(g, u);
        let { mainAxis: q, crossAxis: W, alignmentAxis: Q } = typeof E == "number" ? { mainAxis: E, crossAxis: 0, alignmentAxis: null } : { mainAxis: E.mainAxis || 0, crossAxis: E.crossAxis || 0, alignmentAxis: E.alignmentAxis };
        return m && typeof Q == "number" && (W = m === "end" ? -1 * Q : Q), z ? { x: W * $, y: q * S } : { x: q * S, y: W * $ };
      })(t, n);
      return c === ((r = l.offset) == null ? void 0 : r.placement) && (a = l.arrow) != null && a.alignmentOffset ? {} : { x: s + i.x, y: o + i.y, data: { ...i, placement: c } };
    } };
  }, Pp = function(n) {
    return n === void 0 && (n = {}), { name: "shift", options: n, async fn(t) {
      const { x: r, y: a, placement: s } = t, { mainAxis: o = !0, crossAxis: c = !1, limiter: l = { fn: (m) => {
        let { x: z, y: S } = m;
        return { x: z, y: S };
      } }, ...i } = Cs(n, t), u = { x: r, y: a }, g = await gd(t, i), x = Ja(wi(s)), h = ld(x);
      let b = u[h], f = u[x];
      if (o) {
        const m = h === "y" ? "bottom" : "right";
        b = id(b + g[h === "y" ? "top" : "left"], b, b - g[m]);
      }
      if (c) {
        const m = x === "y" ? "bottom" : "right";
        f = id(f + g[x === "y" ? "top" : "left"], f, f - g[m]);
      }
      const y = l.fn({ ...t, [h]: b, [x]: f });
      return { ...y, data: { x: y.x - r, y: y.y - a, enabled: { [h]: o, [x]: c } } };
    } };
  }, Sp = function(n) {
    return n === void 0 && (n = {}), { name: "flip", options: n, async fn(t) {
      var r, a;
      const { placement: s, middlewareData: o, rects: c, initialPlacement: l, platform: i, elements: u } = t, { mainAxis: g = !0, crossAxis: x = !0, fallbackPlacements: h, fallbackStrategy: b = "bestFit", fallbackAxisSideDirection: f = "none", flipAlignment: y = !0, ...m } = Cs(n, t);
      if ((r = o.arrow) != null && r.alignmentOffset) return {};
      const z = wi(s), S = Ja(l), $ = wi(l) === l, E = await (i.isRTL == null ? void 0 : i.isRTL(u.floating)), q = h || ($ || !y ? [Ms(l)] : (function(j) {
        const v = Ms(j);
        return [Go(j), v, Go(v)];
      })(l)), W = f !== "none";
      !h && W && q.push(...op(l, y, f, E));
      const Q = [l, ...q], C = await gd(t, m), L = [];
      let I = ((a = o.flip) == null ? void 0 : a.overflows) || [];
      if (g && L.push(C[z]), x) {
        const j = (function(v, B, Z) {
          Z === void 0 && (Z = !1);
          const F = Is(v), O = od(v), ie = sd(O);
          let G = O === "x" ? F === (Z ? "end" : "start") ? "right" : "left" : F === "start" ? "bottom" : "top";
          return B.reference[ie] > B.floating[ie] && (G = Ms(G)), [G, Ms(G)];
        })(s, c, E);
        L.push(C[j[0]], C[j[1]]);
      }
      if (I = [...I, { placement: s, overflows: L }], !L.every((j) => j <= 0)) {
        var N, Y;
        const j = (((N = o.flip) == null ? void 0 : N.index) || 0) + 1, v = Q[j];
        if (v && (!(x === "alignment" && S !== Ja(v)) || I.every((Z) => Ja(Z.placement) !== S || Z.overflows[0] > 0)))
          return { data: { index: j, overflows: I }, reset: { placement: v } };
        let B = (Y = I.filter((Z) => Z.overflows[0] <= 0).sort((Z, F) => Z.overflows[1] - F.overflows[1])[0]) == null ? void 0 : Y.placement;
        if (!B) switch (b) {
          case "bestFit": {
            var oe;
            const Z = (oe = I.filter((F) => {
              if (W) {
                const O = Ja(F.placement);
                return O === S || O === "y";
              }
              return !0;
            }).map((F) => [F.placement, F.overflows.filter((O) => O > 0).reduce((O, ie) => O + ie, 0)]).sort((F, O) => F[1] - O[1])[0]) == null ? void 0 : oe[0];
            Z && (B = Z);
            break;
          }
          case "initialPlacement":
            B = l;
        }
        if (s !== B) return { reset: { placement: B } };
      }
      return {};
    } };
  }, Bp = (n, t, r) => {
    const a = /* @__PURE__ */ new Map(), s = { platform: xp, ...r }, o = { ...s.platform, _c: a };
    return (async (c, l, i) => {
      const { placement: u = "bottom", strategy: g = "absolute", middleware: x = [], platform: h } = i, b = x.filter(Boolean), f = await (h.isRTL == null ? void 0 : h.isRTL(l));
      let y = await h.getElementRects({ reference: c, floating: l, strategy: g }), { x: m, y: z } = dd(y, u, f), S = u, $ = {}, E = 0;
      for (let q = 0; q < b.length; q++) {
        const { name: W, fn: Q } = b[q], { x: C, y: L, data: I, reset: N } = await Q({ x: m, y: z, initialPlacement: u, placement: S, strategy: g, middlewareData: $, rects: y, platform: h, elements: { reference: c, floating: l } });
        m = C != null ? C : m, z = L != null ? L : z, $ = { ...$, [W]: { ...$[W], ...I } }, N && E <= 50 && (E++, typeof N == "object" && (N.placement && (S = N.placement), N.rects && (y = N.rects === !0 ? await h.getElementRects({ reference: c, floating: l, strategy: g }) : N.rects), { x: m, y: z } = dd(y, S, f)), q = -1);
      }
      return { x: m, y: z, placement: S, strategy: g, middlewareData: $ };
    })(n, t, { ...s, platform: o });
  };
  function fr(n) {
    const t = { bold: "bold", light: "300", medium: "500", regular: "normal" };
    for (const r in t) if (n.includes(r)) return t[r];
    return "normal";
  }
  function vr(n) {
    return n.includes("italic") ? "italic" : "normal";
  }
  function Ne(n) {
    return n ? `rgba(${n.red}, ${n.green}, ${n.blue}, ${n.alpha})` : "";
  }
  function Pd(n) {
    return n && n.text && n.background ? `--bar-most-popular-background-color: ${Ne(n.background)}; --bar-most-popular-color: ${Ne(n.text)};` : "";
  }
  const Cp = { "SF Mono": '"SF Mono", ui-monospace, Menlo, monospace', Helvetica: '"Helvetica Neue", Helvetica, -apple-system, sans-serif', "New York": '"New York", ui-serif, Georgia, serif', "System UI": "system-ui, -apple-system, BlinkMacSystemFont, sans-serif" };
  function Ip(n) {
    var t;
    return (t = Cp[n]) != null ? t : `"${n}"`;
  }
  function Sn(n) {
    return Object.entries(n).reduce((t, [r, a]) => (a && t.push(`--${r}:${a}`), t), []).join(";");
  }
  function Sd(n) {
    var t, r;
    const { colors: a, fonts: s, cornerRadius: o, spacing: c, imageSize: l, imageCornerRadius: i, bundleBarsPerRow: u, dealBars: g } = n, x = a.border || a.primary, h = Math.min(g.length, u ? parseInt(u) : 3).toString();
    return Sn({ "block-font-family": s.fontFamily ? Ip(s.fontFamily) : null, "block-title-color": Ne(a.title), "block-title-font-size": s.blockTitle.size + "px", "block-title-font-weight": fr(s.blockTitle.style), "block-title-font-style": vr(s.blockTitle.style), "block-spacing": c == null ? void 0 : c.toString(), "bar-border-radius": (o || 0) + "px", "badge-concave-depth": Math.min(o || 0, 12) + "px", "bar-background-color": Ne(a.background), "bar-selected-background-color": Ne(a.selectedBackground || a.background), "bar-border-color": Ne({ ...x, alpha: 0.3 * x.alpha }), "bar-selected-border-color": Ne(x), "block-block-title-color": Ne(a.blockTitle || a.title), "bar-title-color": Ne(a.title), "bar-title-font-size": s.title.size + "px", "bar-title-font-weight": fr(s.title.style), "bar-title-font-style": vr(s.title.style), "bar-subtitle-color": Ne(a.subtitle), "bar-subtitle-font-size": s.subtitle.size + "px", "bar-subtitle-font-weight": fr(s.subtitle.style), "bar-subtitle-font-style": vr(s.subtitle.style), "bar-price-color": Ne(a.price || a.title), "bar-full-price-color": Ne(a.fullPrice || a.subtitle), "bar-label-border-top-radius": (o ? o - 1 : 0) + "px", "bar-label-background-color": Ne(a.labelBackground), "bar-label-color": Ne(a.label), "bar-label-font-size": s.label.size + "px", "bar-label-font-weight": fr(s.label.style), "bar-label-font-style": vr(s.label.style), "bar-most-popular-background-color": Ne(a.badgeBackground), "bar-most-popular-color": Ne(a.badgeText), "bar-variant-select-border-radius": (o || 0) / 2 + "px", "bar-image-size": (l || 48) + "px", "bar-image-border-radius": (i || 0) + "px", "kaching-bundle-products-image-border-radius": (o || 0) / 2 + "px", "kaching-bundles-unit-label-font-size": s.unitLabel ? s.unitLabel.size + "px" : null, "kaching-bundles-unit-label-font-weight": s.unitLabel ? fr(s.unitLabel.style) : null, "kaching-bundles-unit-label-font-style": s.unitLabel ? vr(s.unitLabel.style) : null, "bundle-bars-per-row": h, "kaching-collection-breaks-require-selection-background-color": ((t = n.collectionBreaks) == null ? void 0 : t.requireItemSelectionAlert) && Ne(n.collectionBreaks.requireItemSelectionAlert.backgroundColor), "kaching-collection-breaks-require-selection-text-color": ((r = n.collectionBreaks) == null ? void 0 : r.requireItemSelectionAlert) && Ne(n.collectionBreaks.requireItemSelectionAlert.textColor) });
  }
  const Bd = { aliceblue: [240, 248, 255], antiquewhite: [250, 235, 215], aqua: [0, 255, 255], aquamarine: [127, 255, 212], azure: [240, 255, 255], beige: [245, 245, 220], bisque: [255, 228, 196], black: [0, 0, 0], blanchedalmond: [255, 235, 205], blue: [0, 0, 255], blueviolet: [138, 43, 226], brown: [165, 42, 42], burlywood: [222, 184, 135], cadetblue: [95, 158, 160], chartreuse: [127, 255, 0], chocolate: [210, 105, 30], coral: [255, 127, 80], cornflowerblue: [100, 149, 237], cornsilk: [255, 248, 220], crimson: [220, 20, 60], cyan: [0, 255, 255], darkblue: [0, 0, 139], darkcyan: [0, 139, 139], darkgoldenrod: [184, 134, 11], darkgray: [169, 169, 169], darkgreen: [0, 100, 0], darkgrey: [169, 169, 169], darkkhaki: [189, 183, 107], darkmagenta: [139, 0, 139], darkolivegreen: [85, 107, 47], darkorange: [255, 140, 0], darkorchid: [153, 50, 204], darkred: [139, 0, 0], darksalmon: [233, 150, 122], darkseagreen: [143, 188, 143], darkslateblue: [72, 61, 139], darkslategray: [47, 79, 79], darkslategrey: [47, 79, 79], darkturquoise: [0, 206, 209], darkviolet: [148, 0, 211], deeppink: [255, 20, 147], deepskyblue: [0, 191, 255], dimgray: [105, 105, 105], dimgrey: [105, 105, 105], dodgerblue: [30, 144, 255], firebrick: [178, 34, 34], floralwhite: [255, 250, 240], forestgreen: [34, 139, 34], fuchsia: [255, 0, 255], gainsboro: [220, 220, 220], ghostwhite: [248, 248, 255], gold: [255, 215, 0], goldenrod: [218, 165, 32], gray: [128, 128, 128], green: [0, 128, 0], greenyellow: [173, 255, 47], grey: [128, 128, 128], honeydew: [240, 255, 240], hotpink: [255, 105, 180], indianred: [205, 92, 92], indigo: [75, 0, 130], ivory: [255, 255, 240], khaki: [240, 230, 140], lavender: [230, 230, 250], lavenderblush: [255, 240, 245], lawngreen: [124, 252, 0], lemonchiffon: [255, 250, 205], lightblue: [173, 216, 230], lightcoral: [240, 128, 128], lightcyan: [224, 255, 255], lightgoldenrodyellow: [250, 250, 210], lightgray: [211, 211, 211], lightgreen: [144, 238, 144], lightgrey: [211, 211, 211], lightpink: [255, 182, 193], lightsalmon: [255, 160, 122], lightseagreen: [32, 178, 170], lightskyblue: [135, 206, 250], lightslategray: [119, 136, 153], lightslategrey: [119, 136, 153], lightsteelblue: [176, 196, 222], lightyellow: [255, 255, 224], lime: [0, 255, 0], limegreen: [50, 205, 50], linen: [250, 240, 230], magenta: [255, 0, 255], maroon: [128, 0, 0], mediumaquamarine: [102, 205, 170], mediumblue: [0, 0, 205], mediumorchid: [186, 85, 211], mediumpurple: [147, 112, 219], mediumseagreen: [60, 179, 113], mediumslateblue: [123, 104, 238], mediumspringgreen: [0, 250, 154], mediumturquoise: [72, 209, 204], mediumvioletred: [199, 21, 133], midnightblue: [25, 25, 112], mintcream: [245, 255, 250], mistyrose: [255, 228, 225], moccasin: [255, 228, 181], navajowhite: [255, 222, 173], navy: [0, 0, 128], oldlace: [253, 245, 230], olive: [128, 128, 0], olivedrab: [107, 142, 35], orange: [255, 165, 0], orangered: [255, 69, 0], orchid: [218, 112, 214], palegoldenrod: [238, 232, 170], palegreen: [152, 251, 152], paleturquoise: [175, 238, 238], palevioletred: [219, 112, 147], papayawhip: [255, 239, 213], peachpuff: [255, 218, 185], peru: [205, 133, 63], pink: [255, 192, 203], plum: [221, 160, 221], powderblue: [176, 224, 230], purple: [128, 0, 128], rebeccapurple: [102, 51, 153], red: [255, 0, 0], rosybrown: [188, 143, 143], royalblue: [65, 105, 225], saddlebrown: [139, 69, 19], salmon: [250, 128, 114], sandybrown: [244, 164, 96], seagreen: [46, 139, 87], seashell: [255, 245, 238], sienna: [160, 82, 45], silver: [192, 192, 192], skyblue: [135, 206, 235], slateblue: [106, 90, 205], slategray: [112, 128, 144], slategrey: [112, 128, 144], snow: [255, 250, 250], springgreen: [0, 255, 127], steelblue: [70, 130, 180], tan: [210, 180, 140], teal: [0, 128, 128], thistle: [216, 191, 216], tomato: [255, 99, 71], turquoise: [64, 224, 208], violet: [238, 130, 238], wheat: [245, 222, 179], white: [255, 255, 255], whitesmoke: [245, 245, 245], yellow: [255, 255, 0], yellowgreen: [154, 205, 50] }, Mp = (n) => {
    const t = n.replace(/[^a-zA-Z]+/g, "").toLowerCase();
    if (!(t in Bd)) return;
    const r = Bd[t];
    return { red: r[0], green: r[1], blue: r[2], alpha: 1 };
  }, zp = (n, t) => ({ red: Math.max(0, n.red - Math.round(n.red * t)), green: Math.max(0, n.green - Math.round(n.green * t)), blue: Math.max(0, n.blue - Math.round(n.blue * t)), alpha: n.alpha });
  var $p = M("<div></div>");
  function Vs(n, t) {
    nt(t, !0);
    let r = k(t, "color", 7), a = k(t, "image", 7), s = k(t, "size", 7), o = k(t, "shape", 7), c = k(t, "unavailable", 7, !1);
    const l = d(() => r() ? (function(h) {
      h = h.replace(/^#/, "");
      let b = parseInt(h, 16);
      return { red: b >> 16 & 255, green: b >> 8 & 255, blue: 255 & b, alpha: 1 };
    })(r()) : null), i = d(() => {
      let h = { "kaching-swatch-size": `${s() - 2}px` };
      const b = { rounded: 20, circle: 50 }[o()];
      return b && (h = { ...h, "kaching-swatch-border-radius": `${b}%` }), a() ? h = { ...h, "kaching-swatch-image-url": `url(${a()})` } : e(l) && (h = { ...h, "kaching-swatch-color": Ne(e(l)), "kaching-swatch-border-color": Ne(zp(e(l), 0.1)) }), Sn(h);
    });
    var u = { get color() {
      return r();
    }, set color(h) {
      r(h), _();
    }, get image() {
      return a();
    }, set image(h) {
      a(h), _();
    }, get size() {
      return s();
    }, set size(h) {
      s(h), _();
    }, get shape() {
      return o();
    }, set shape(h) {
      o(h), _();
    }, get unavailable() {
      return c();
    }, set unavailable(h = !1) {
      c(h), _();
    } }, g = $p();
    let x;
    return ke((h) => {
      x = Rt(g, 1, "kaching-bundles__swatch", null, x, h), Nt(g, e(i));
    }, [() => ({ "kaching-bundles__swatch--unavailable": c() })]), p(n, g), rt(u);
  }
  function an(n, t) {
    nt(t, !0);
    let r = k(t, "element", 7, "button"), a = k(t, "class", 7), s = k(t, "onclick", 7), o = k(t, "onkeydown", 7), c = k(t, "data-value", 7), l = k(t, "title", 7), i = k(t, "id", 7), u = k(t, "role", 7), g = k(t, "aria-label", 7), x = k(t, "aria-expanded", 7), h = k(t, "aria-haspopup", 7), b = k(t, "aria-selected", 7), f = k(t, "aria-checked", 7), y = k(t, "aria-activedescendant", 7), m = k(t, "aria-controls", 7), z = k(t, "tabindex", 7), S = k(t, "disabled", 7, !1), $ = k(t, "ref", 15);
    function E(C) {
      o() && (o()(C), C.defaultPrevented) || S() || C.key !== "Enter" && C.key !== " " || (C.preventDefault(), C.currentTarget.click());
    }
    function q(C) {
      var L;
      if (S()) return C.preventDefault(), void C.stopPropagation();
      (L = s()) == null || L(C);
    }
    var W = { get element() {
      return r();
    }, set element(C = "button") {
      r(C), _();
    }, get class() {
      return a();
    }, set class(C) {
      a(C), _();
    }, get onclick() {
      return s();
    }, set onclick(C) {
      s(C), _();
    }, get onkeydown() {
      return o();
    }, set onkeydown(C) {
      o(C), _();
    }, get "data-value"() {
      return c();
    }, set "data-value"(C) {
      c(C), _();
    }, get title() {
      return l();
    }, set title(C) {
      l(C), _();
    }, get id() {
      return i();
    }, set id(C) {
      i(C), _();
    }, get role() {
      return u();
    }, set role(C) {
      u(C), _();
    }, get "aria-label"() {
      return g();
    }, set "aria-label"(C) {
      g(C), _();
    }, get "aria-expanded"() {
      return x();
    }, set "aria-expanded"(C) {
      x(C), _();
    }, get "aria-haspopup"() {
      return h();
    }, set "aria-haspopup"(C) {
      h(C), _();
    }, get "aria-selected"() {
      return b();
    }, set "aria-selected"(C) {
      b(C), _();
    }, get "aria-checked"() {
      return f();
    }, set "aria-checked"(C) {
      f(C), _();
    }, get "aria-activedescendant"() {
      return y();
    }, set "aria-activedescendant"(C) {
      y(C), _();
    }, get "aria-controls"() {
      return m();
    }, set "aria-controls"(C) {
      m(C), _();
    }, get tabindex() {
      return z();
    }, set tabindex(C) {
      z(C), _();
    }, get disabled() {
      return S();
    }, set disabled(C = !1) {
      S(C), _();
    }, get ref() {
      return $();
    }, set ref(C) {
      $(C), _();
    } }, Q = $e();
    return qu(_e(Q), r, 0, (C, L) => {
      Wi(C, (N) => $(N), () => $()), Nu(C, () => {
        var N, Y;
        return { role: (N = u()) != null ? N : "button", tabindex: (Y = z()) != null ? Y : S() ? -1 : 0, class: a(), onclick: q, "data-value": c(), title: l(), id: i(), "aria-label": g(), "aria-expanded": x(), "aria-haspopup": h(), "aria-selected": b(), "aria-checked": f(), "aria-activedescendant": y(), "aria-controls": m(), "aria-disabled": S() ? "true" : void 0, onkeydown: E };
      });
      var I = $e();
      Tu(_e(I), t, "default", {}), p(L, I);
    }), p(n, Q), rt(W);
  }
  Ye(Vs, { color: {}, image: {}, size: {}, shape: {}, unavailable: {} }, [], [], !0), Ye(an, { element: {}, class: {}, onclick: {}, onkeydown: {}, "data-value": {}, title: {}, id: {}, role: {}, "aria-label": {}, "aria-expanded": {}, "aria-haspopup": {}, "aria-selected": {}, "aria-checked": {}, "aria-activedescendant": {}, "aria-controls": {}, tabindex: {}, disabled: {}, ref: {} }, ["default"], [], !0);
  const Cd = "translations", Si = (n = {}, t) => {
    const r = Kr(Id(n, t));
    return Ma(Cd, r), { translate: r, setTranslations: (a, s) => {
      r.set(Id(a, s));
    } };
  }, Ot = () => {
    const n = Ia(Cd);
    if (!n) throw new Error("getTranslations must be called within a component tree that has setupTranslations initialized");
    return n;
  }, Id = (n, t) => (r, a) => {
    if (a === void 0) return n[r] || r;
    const s = `${r}_other`;
    return n[`${r}_${((o, c) => {
      try {
        return new Intl.PluralRules(o).select(c);
      } catch {
        return "other";
      }
    })(t, a)}`] || n[s] || s;
  };
  var Dp = M("<span> <!></span>"), Ap = M("<span> </span>"), Tp = M("<!> <!>", 1), Vp = M("<span> </span>"), qp = M("<span> <!></span>"), Gp = M("<span> </span>"), Op = M("<!> <!>", 1), Fp = M('<div class="kaching-bundles__swatch-dropdown__options" role="listbox"></div>'), Ep = M('<div class="kaching-bundles__swatch-dropdown kaching-bundles-option"><!> <!></div>');
  function Md(n, t) {
    nt(t, !0);
    const r = () => De(S, "$translate", a), [a, s] = _t();
    let o = k(t, "option", 7), c = k(t, "swatchSize", 7), l = k(t, "swatchShape", 7), i = k(t, "value", 7), u = k(t, "placeholderText", 7, void 0), g = k(t, "onChange", 7), x = Ge(!1), h = Ge(-1), b = Ge(void 0), f = Ge(void 0), y = d(() => o().optionValues.find((j) => j.name === i()) || (u() != null ? null : o().optionValues[0]));
    const m = `swatch-dropdown-${Math.random().toString(16).slice(2)}`;
    function z(j) {
      return `${m}-option-${j}`;
    }
    const S = Ot();
    function $() {
      te(x, !0), te(h, o().optionValues.findIndex((j) => j.name === i()), !0), e(h) === -1 && te(h, 0);
    }
    function E() {
      te(x, !1), te(h, -1);
    }
    function q() {
      var j;
      E(), (j = e(b)) == null || j.focus();
    }
    function W(j) {
      i(j), q();
      try {
        const v = o().optionValues.find((B) => B.name === j);
        v != null && v.unavailable && Br(document.body, "kaching-unavailable-option-value-selected", { swatch: "dropdown" });
      } catch (v) {
        console.error(v);
      }
      g()(i());
    }
    function Q(j, v) {
      const B = (Z) => {
        j.contains(Z.target) || v();
      };
      return document.addEventListener("click", B, !0), { destroy() {
        document.removeEventListener("click", B, !0);
      } };
    }
    tt(() => {
      if (e(x) && e(b) && e(f)) return yp(e(b), e(f), async () => {
        if (!e(b) || !e(f)) return;
        const j = e(f), { x: v, y: B } = await Bp(e(b), j, { placement: "bottom-start", strategy: "fixed", middleware: [wp(2), Sp(), Pp({ padding: 8 })] });
        j.style.left = `${v}px`, j.style.top = `${B}px`;
      });
    });
    var C = { get option() {
      return o();
    }, set option(j) {
      o(j), _();
    }, get swatchSize() {
      return c();
    }, set swatchSize(j) {
      c(j), _();
    }, get swatchShape() {
      return l();
    }, set swatchShape(j) {
      l(j), _();
    }, get value() {
      return i();
    }, set value(j) {
      i(j), _();
    }, get placeholderText() {
      return u();
    }, set placeholderText(j = void 0) {
      u(j), _();
    }, get onChange() {
      return g();
    }, set onChange(j) {
      g(j), _();
    } }, L = Ep(), I = P(L);
    {
      let j = d(() => e(x) && e(h) >= 0 ? z(e(h)) : void 0);
      an(I, { element: "span", class: "kaching-bundles__bar-variant-select", role: "combobox", get "aria-label"() {
        return o().name;
      }, onclick: function(v) {
        e(x) ? (te(x, !1), te(h, -1)) : $(), v.preventDefault();
      }, onkeydown: function(v) {
        if (!e(x)) return void (v.key !== "ArrowDown" && v.key !== "ArrowUp" && v.key !== "Enter" && v.key !== " " || (v.preventDefault(), $()));
        const B = o().optionValues.length;
        switch (v.key) {
          case "Escape":
            v.preventDefault(), q();
            break;
          case "ArrowDown":
            v.preventDefault(), te(h, e(h) < B - 1 ? e(h) + 1 : 0, !0);
            break;
          case "ArrowUp":
            v.preventDefault(), te(h, e(h) > 0 ? e(h) - 1 : B - 1, !0);
            break;
          case "Home":
            v.preventDefault(), te(h, 0);
            break;
          case "End":
            v.preventDefault(), te(h, B - 1);
            break;
          case "Enter":
          case " ":
            v.preventDefault(), e(h) >= 0 && W(o().optionValues[e(h)].name);
        }
      }, get "aria-expanded"() {
        return e(x);
      }, "aria-haspopup": "listbox", get "aria-controls"() {
        return m;
      }, get "aria-activedescendant"() {
        return e(j);
      }, get ref() {
        return e(b);
      }, set ref(v) {
        te(b, v, !0);
      }, children: (v, B) => {
        var Z = $e(), F = _e(Z), O = (G) => {
          var A = Tp(), ce = _e(A);
          Vs(ce, { get color() {
            return e(y).swatch.color;
          }, get image() {
            return e(y).swatch.image;
          }, get size() {
            return c();
          }, get shape() {
            return l();
          }, get unavailable() {
            return e(y).unavailable;
          } }), it(V(ce, 2), () => e(y).name, (ue) => {
            var H = $e(), ee = _e(H), ve = (R) => {
              var de = Dp(), pe = P(de);
              Ee(V(pe), () => r()("system.unavailable_option_value")), w(de), ke(() => {
                var ne;
                return pt(pe, `${(ne = e(y).name) != null ? ne : ""} - `);
              }), p(R, de);
            }, D = (R) => {
              var de = Ap(), pe = P(de, !0);
              w(de), ke(() => pt(pe, e(y).name)), p(R, de);
            };
            T(ee, (R) => {
              e(y).unavailable ? R(ve) : R(D, !1);
            }), p(ue, H);
          }), p(G, A);
        }, ie = (G) => {
          var A = Vp(), ce = P(A, !0);
          w(A), ke(() => pt(ce, u())), p(G, A);
        };
        T(F, (G) => {
          e(y) ? G(O) : G(ie, !1);
        }), p(v, Z);
      }, $$slots: { default: !0 } });
    }
    var N = V(I, 2), Y = (j) => {
      var v = Fp();
      Lt(v, 23, () => o().optionValues, (B) => B.name, (B, Z, F) => {
        {
          let O = d(() => ["kaching-bundles__swatch-dropdown__option", "kaching-bundles-option-value", e(F) === e(h) && "kaching-bundles__swatch-dropdown__option--focused"]), ie = d(() => z(e(F))), G = d(() => e(Z).name === i());
          an(B, { element: "span", get class() {
            return e(O);
          }, get id() {
            return e(ie);
          }, role: "option", tabindex: -1, get "aria-selected"() {
            return e(G);
          }, get "data-value"() {
            return e(Z).name;
          }, onclick: () => W(e(Z).name), children: (A, ce) => {
            var ue = Op(), H = _e(ue);
            {
              let R = d(() => 1.333 * c());
              Vs(H, { get color() {
                return e(Z).swatch.color;
              }, get image() {
                return e(Z).swatch.image;
              }, get size() {
                return e(R);
              }, get shape() {
                return l();
              }, get unavailable() {
                return e(Z).unavailable;
              } });
            }
            var ee = V(H, 2), ve = (R) => {
              var de = qp(), pe = P(de);
              Ee(V(pe), () => r()("system.unavailable_option_value")), w(de), ke(() => {
                var ne;
                return pt(pe, `${(ne = e(Z).name) != null ? ne : ""} - `);
              }), p(R, de);
            }, D = (R) => {
              var de = Gp(), pe = P(de, !0);
              w(de), ke(() => pt(pe, e(Z).name)), p(R, de);
            };
            T(ee, (R) => {
              e(Z).unavailable ? R(ve) : R(D, !1);
            }), p(A, ue);
          }, $$slots: { default: !0 } });
        }
      }), w(v), Wi(v, (B) => te(f, B), () => e(f)), ke(() => Ie(v, "id", m)), p(j, v);
    };
    T(N, (j) => {
      e(x) && j(Y);
    }), w(L), Mo(L, (j, v) => Q == null ? void 0 : Q(j, v), () => E), ke(() => {
      var j;
      Ie(L, "data-name", o().name), Ie(L, "data-value", (j = i()) != null ? j : "");
    }), p(n, L);
    var oe = rt(C);
    return s(), oe;
  }
  function Lp(n, t, r) {
    try {
      const a = t().optionValues.find((s) => s.name === n.target.value);
      a != null && a.unavailable && Br(document.body, "kaching-unavailable-option-value-selected", { swatch: "default" });
    } catch (a) {
      console.error(a);
    }
    r()(n.target.value);
  }
  Ye(Md, { option: {}, swatchSize: {}, swatchShape: {}, value: {}, placeholderText: {}, onChange: {} }, [], [], !0);
  var jp = M('<option class="kaching-bundles-option-value" disabled> </option>'), Rp = M(" <!>", 1), Np = M('<option class="kaching-bundles-option-value"><!></option>'), Qp = M('<select class="kaching-bundles__bar-variant-select kaching-bundles-option"><!><!></select>');
  function zd(n, t) {
    nt(t, !0);
    const [r, a] = _t();
    let s = k(t, "option", 7), o = k(t, "value", 7), c = k(t, "placeholderText", 7, void 0), l = k(t, "onChange", 7);
    const i = Ot();
    var u = { get option() {
      return s();
    }, set option(y) {
      s(y), _();
    }, get value() {
      return o();
    }, set value(y) {
      o(y), _();
    }, get placeholderText() {
      return c();
    }, set placeholderText(y = void 0) {
      c(y), _();
    }, get onChange() {
      return l();
    }, set onChange(y) {
      l(y), _();
    } }, g = Qp();
    g.__change = [Lp, s, l];
    var x, h = P(g), b = (y) => {
      var m = jp(), z = P(m, !0);
      w(m), m.value = m.__value = "", ke(() => {
        Ru(m, o() == null), Ie(m, "hidden", o() != null), pt(z, c());
      }), p(y, m);
    };
    T(h, (y) => {
      c() != null && y(b);
    }), Lt(V(h), 17, () => s().optionValues, (y) => y.name, (y, m) => {
      var z = Np(), S = P(z), $ = (W) => {
        var Q = Rp(), C = _e(Q);
        Ee(V(C), () => De(i, "$translate", r)("system.unavailable_option_value")), ke(() => {
          var L;
          return pt(C, `${(L = e(m).name) != null ? L : ""} - `);
        }), p(W, Q);
      }, E = (W) => {
        var Q = tr();
        ke(() => pt(Q, e(m).name)), p(W, Q);
      };
      T(S, (W) => {
        e(m).unavailable ? W($) : W(E, !1);
      }), w(z);
      var q = {};
      ke(() => {
        var W;
        Ie(z, "data-value", e(m).name), q !== (q = e(m).name) && (z.value = (W = z.__value = e(m).name) != null ? W : "");
      }), p(y, z);
    }), w(g), Do(g), ke(() => {
      var y, m, z, S, $;
      Ie(g, "aria-label", s().name), Ie(g, "data-name", s().name), Ie(g, "data-value", (y = o()) != null ? y : ""), x !== (x = (m = o()) != null ? m : "") && (g.value = (S = g.__value = (z = o()) != null ? z : "") != null ? S : "", Ml(g, ($ = o()) != null ? $ : ""));
    }), p(n, g);
    var f = rt(u);
    return a(), f;
  }
  Wn(["change"]), Ye(zd, { option: {}, value: {}, placeholderText: {}, onChange: {} }, [], [], !0);
  var Wp = M('<div class="kaching-bundles__swatch-buttons kaching-bundles-option"></div>');
  function $d(n, t) {
    nt(t, !0);
    const [r, a] = _t();
    let s = k(t, "option", 7), o = k(t, "swatchSize", 7), c = k(t, "swatchShape", 7), l = k(t, "value", 7), i = k(t, "onChange", 7);
    const u = Ot();
    var g = { get option() {
      return s();
    }, set option(b) {
      s(b), _();
    }, get swatchSize() {
      return o();
    }, set swatchSize(b) {
      o(b), _();
    }, get swatchShape() {
      return c();
    }, set swatchShape(b) {
      c(b), _();
    }, get value() {
      return l();
    }, set value(b) {
      l(b), _();
    }, get onChange() {
      return i();
    }, set onChange(b) {
      i(b), _();
    } }, x = Wp();
    Lt(x, 21, () => s().optionValues, (b) => b.name, (b, f) => {
      {
        let y = d(() => ["kaching-bundles__swatch-buttons__button", "kaching-bundles-option-value", e(f).name === l() && "kaching-bundles__swatch-buttons__button--selected"]), m = d(() => e(f).unavailable ? `${e(f).name} - ${De(u, "$translate", r)("system.unavailable_option_value")}` : e(f).name);
        an(b, { element: "span", get class() {
          return e(y);
        }, get title() {
          return e(f).name;
        }, get "aria-label"() {
          return e(m);
        }, get "data-value"() {
          return e(f).name;
        }, onclick: () => (function(z) {
          l(z);
          try {
            const S = s().optionValues.find(($) => $.name === z);
            S != null && S.unavailable && Br(document.body, "kaching-unavailable-option-value-selected", { swatch: "buttons" });
          } catch (S) {
            console.error(S);
          }
          i()(l());
        })(e(f).name), children: (z, S) => {
          Vs(z, { get color() {
            return e(f).swatch.color;
          }, get image() {
            return e(f).swatch.image;
          }, get size() {
            return o();
          }, get shape() {
            return c();
          }, get unavailable() {
            return e(f).unavailable;
          } });
        }, $$slots: { default: !0 } });
      }
    }), w(x), ke(() => {
      Ie(x, "data-name", s().name), Ie(x, "data-value", l());
    }), p(n, x);
    var h = rt(g);
    return a(), h;
  }
  Ye($d, { option: {}, swatchSize: {}, swatchShape: {}, value: {}, onChange: {} }, [], [], !0);
  const ba = (n) => {
    if (!n) return;
    const { colors: t, fonts: r, cornerRadius: a, pillCornerRadius: s } = n;
    return { cornerRadius: s != null ? s : a, font: r == null ? void 0 : r.pill, background: t == null ? void 0 : t.pillBackground, text: t == null ? void 0 : t.pillText, border: t == null ? void 0 : t.pillBorder, selectedBackground: t == null ? void 0 : t.pillSelectedBackground, selectedText: t == null ? void 0 : t.pillSelectedText, selectedBorder: t == null ? void 0 : t.pillSelectedBorder };
  };
  var Hp = M('<div class="kaching-bundles__pill-buttons kaching-bundles-option"></div>');
  function Dd(n, t) {
    nt(t, !0);
    const [r, a] = _t();
    let s = k(t, "option", 7), o = k(t, "pillStyle", 7), c = k(t, "value", 7), l = k(t, "onChange", 7);
    const i = Ot(), u = d(() => ((b) => {
      if (!b) return "";
      const { cornerRadius: f, font: y } = b;
      return Sn({ "kaching-pill-corner-radius": f == null ? null : `${f}px`, "kaching-pill-font-size": y && `${y.size}px`, "kaching-pill-font-weight": y && fr(y.style), "kaching-pill-font-style": y && vr(y.style), "kaching-pill-background-color": Ne(b.background), "kaching-pill-text-color": Ne(b.text), "kaching-pill-border-color": Ne(b.border), "kaching-pill-selected-background-color": Ne(b.selectedBackground), "kaching-pill-selected-text-color": Ne(b.selectedText), "kaching-pill-selected-border-color": Ne(b.selectedBorder) });
    })(o()));
    var g = { get option() {
      return s();
    }, set option(b) {
      s(b), _();
    }, get pillStyle() {
      return o();
    }, set pillStyle(b) {
      o(b), _();
    }, get value() {
      return c();
    }, set value(b) {
      c(b), _();
    }, get onChange() {
      return l();
    }, set onChange(b) {
      l(b), _();
    } }, x = Hp();
    Lt(x, 21, () => s().optionValues, (b) => b.name, (b, f) => {
      {
        let y = d(() => ["kaching-bundles__pill-buttons__button", "kaching-bundles-option-value", e(f).name === c() && "kaching-bundles__pill-buttons__button--selected", e(f).unavailable && "kaching-bundles__pill-buttons__button--unavailable"]), m = d(() => e(f).unavailable ? `${e(f).name} - ${De(i, "$translate", r)("system.unavailable_option_value")}` : e(f).name);
        an(b, { element: "span", get class() {
          return e(y);
        }, get title() {
          return e(f).name;
        }, get "aria-label"() {
          return e(m);
        }, get "data-value"() {
          return e(f).name;
        }, onclick: () => (function(z) {
          c(z);
          try {
            const S = s().optionValues.find(($) => $.name === z);
            S != null && S.unavailable && Br(document.body, "kaching-unavailable-option-value-selected", { swatch: "pills" });
          } catch (S) {
            console.error(S);
          }
          l()(c());
        })(e(f).name), children: (z, S) => {
          Ca();
          var $ = tr();
          ke(() => pt($, e(f).name)), p(z, $);
        }, $$slots: { default: !0 } });
      }
    }), w(x), ke(() => {
      Ie(x, "data-name", s().name), Ie(x, "data-value", c()), Nt(x, e(u));
    }), p(n, x);
    var h = rt(g);
    return a(), h;
  }
  function Ad(n, t) {
    nt(t, !0);
    let r = k(t, "value", 7), a = k(t, "option", 7), s = k(t, "swatchSize", 7, 18), o = k(t, "swatchShape", 7, "circle"), c = k(t, "swatchType", 7), l = k(t, "pillStyle", 7, void 0), i = k(t, "placeholderText", 7, void 0), u = k(t, "onChange", 7);
    function g(m) {
      u()({ position: a().position, value: m });
    }
    var x = { get value() {
      return r();
    }, set value(m) {
      r(m), _();
    }, get option() {
      return a();
    }, set option(m) {
      a(m), _();
    }, get swatchSize() {
      return s();
    }, set swatchSize(m = 18) {
      s(m), _();
    }, get swatchShape() {
      return o();
    }, set swatchShape(m = "circle") {
      o(m), _();
    }, get swatchType() {
      return c();
    }, set swatchType(m) {
      c(m), _();
    }, get pillStyle() {
      return l();
    }, set pillStyle(m = void 0) {
      l(m), _();
    }, get placeholderText() {
      return i();
    }, set placeholderText(m = void 0) {
      i(m), _();
    }, get onChange() {
      return u();
    }, set onChange(m) {
      u(m), _();
    } }, h = $e(), b = _e(h), f = (m) => {
      Md(m, { get option() {
        return a();
      }, get swatchSize() {
        return s();
      }, get swatchShape() {
        return o();
      }, get value() {
        return r();
      }, get placeholderText() {
        return i();
      }, onChange: g });
    }, y = (m) => {
      var z = $e(), S = _e(z), $ = (q) => {
        Dd(q, { get option() {
          return a();
        }, get pillStyle() {
          return l();
        }, get value() {
          return r();
        }, onChange: g });
      }, E = (q) => {
        var W = $e(), Q = _e(W), C = (I) => {
          $d(I, { get option() {
            return a();
          }, get swatchSize() {
            return s();
          }, get swatchShape() {
            return o();
          }, get value() {
            return r();
          }, onChange: g });
        }, L = (I) => {
          zd(I, { get option() {
            return a();
          }, get value() {
            return r();
          }, get placeholderText() {
            return i();
          }, onChange: g });
        };
        T(Q, (I) => {
          c() === "colorButtons" || c() === "imageButtons" || c() === "productImageButtons" ? I(C) : I(L, !1);
        }, !0), p(q, W);
      };
      T(S, (q) => {
        c() === "pillButtons" ? q($) : q(E, !1);
      }, !0), p(m, z);
    };
    return T(b, (m) => {
      c() === "colorDropdown" || c() === "imageDropdown" || c() === "productImageDropdown" || c() === "mixedDropdown" ? m(f) : m(y, !1);
    }), p(n, h), rt(x);
  }
  Ye(Dd, { option: {}, pillStyle: {}, value: {}, onChange: {} }, [], [], !0), Ye(Ad, { value: {}, option: {}, swatchSize: {}, swatchShape: {}, swatchType: {}, pillStyle: {}, placeholderText: {}, onChange: {} }, [], [], !0);
  const Td = "mediaImages", Vl = (n = []) => {
    const t = Kr(Vd(n));
    return Ma(Td, t), { getMediaImageUrl: t, setMediaImages: (r) => {
      t.set(Vd(r));
    } };
  }, jn = () => {
    const n = Ia(Td);
    if (!n) throw new Error("getMediaImages must be called within a component tree that has setupMediaImages initialized");
    return n;
  }, Vd = (n) => (t) => {
    if (!t) return;
    const r = n.find((a) => a.gid === t);
    return r == null ? void 0 : r.url;
  };
  var Up = M('<img alt="" class="kaching-bundles__bar-variant-image"/>'), Zp = M("<div><span>#</span> <span> </span></div>"), Jp = M('<span class="kaching-bundles__bar-variant-option__name-value"> </span>'), Yp = M('<span class="kaching-bundles__bar-variant-option__name"><span class="kaching-bundles__bar-variant-option__name-label"> </span> <!></span>'), Kp = M('<div class="kaching-bundles__bar-variant-option"><!> <!></div>'), Xp = M('<div class="kaching-bundles__invalid-variant-error"><!></div>'), eb = M('<div><div><!> <div class="kaching-bundles__bar-variant-main"><div class="kaching-bundles__bar-variant-selects"></div> <!></div></div></div>');
  function nr(n, t) {
    nt(t, !0);
    const r = () => De(S, "$config", s), a = () => De($, "$swatchSettings", s), [s, o] = _t(), c = (J, K = ia) => {
      {
        let ae = d(() => {
          var xe;
          return (xe = e(q)[K().position - 1]) != null ? xe : null;
        });
        Ad(J, { get option() {
          return K();
        }, get swatchSize() {
          return a().swatchSize;
        }, get swatchShape() {
          return a().swatchShape;
        }, get swatchType() {
          return K().swatchType;
        }, get pillStyle() {
          return a().pillStyle;
        }, get value() {
          return e(ae);
        }, get placeholderText() {
          return u();
        }, onChange: j });
      }
    };
    let l = k(t, "product", 7), i = k(t, "selectedVariantId", 7), u = k(t, "placeholderText", 7, void 0), g = k(t, "number", 7, void 0), x = k(t, "numberHidden", 7, !1), h = k(t, "showImage", 7, !1), b = k(t, "forceDropdown", 7, !1), f = k(t, "onChange", 7), y = k(t, "onOptionChange", 7);
    const m = Ot(), z = jn(), S = $n(), $ = ad();
    let E = d(() => l().variants.find((J) => J.id === i())), q = Ge(ut([])), W = [], Q = null;
    tt(() => {
      if (e(E)) return Q = i(), void te(q, [...e(E).options], !0);
      if (i() && r().featureFlags.hide_missing_variants && l().variants.length > 0) {
        const J = O(l().variants, 0, e(q));
        if (J) return te(q, [...J.options], !0), void sn(() => f()(J.id));
      }
      if (u() != null) {
        const J = l().options.map((xe) => xe.name), K = W.length === J.length && W.every((xe, fe) => xe === J[fe]), ae = Q != null;
        return Q = null, void (K && !ae || (W = J, te(q, J.map(() => null), !0)));
      }
      te(q, [], !0);
    });
    let C = d(() => e(q).length > 0 && e(q).every((J) => J != null)), L = d(() => u() != null ? e(C) && (!e(E) || !e(E).availableForSale) : !e(E) || !e(E).availableForSale), I = d(() => {
      return J = l(), K = e(q), ae = a().swatchOptions, xe = De(z, "$getMediaImageUrl", s), fe = b(), J.options.map((we) => ({ name: we.name, position: we.position, swatchType: v(we, ae, fe), optionValues: we.optionValues.map((ge) => {
        const U = F(we.position, ge.name, K, J);
        if (r().featureFlags.hide_missing_variants && U.length === 0) return null;
        const X = !U.some((se) => se.availableForSale);
        return { name: ge.name, unavailable: X, swatch: B(we, ge, ae, xe, K, J) };
      }).filter((ge) => ge !== null) }));
      var J, K, ae, xe, fe;
    }), N = d(() => a().showSelectedSwatchName && !b());
    const Y = ["colorButtons", "imageButtons", "productImageButtons", "pillButtons"];
    let oe = d(() => {
      var J;
      return h() ? ((J = e(E)) == null ? void 0 : J.image) || l().image : null;
    });
    function j({ position: J, value: K }) {
      const ae = e(q)[J - 1];
      if (e(q)[J - 1] = K, u() != null && e(q).some((fe) => fe == null)) return;
      let xe = l().variants.find((fe) => e(q).every((we, ge) => fe.options[ge] === we));
      if (!xe && r().featureFlags.hide_missing_variants) {
        const fe = O(F(J, K, e(q), l()), J, e(q));
        fe && (xe = fe, te(q, [...xe.options], !0));
      }
      xe && (f()(xe.id), y() && y()(J, K, ae));
    }
    function v(J, K, ae) {
      var xe;
      const fe = (xe = K.find((we) => we.name === J.defaultName)) == null ? void 0 : xe.swatchType;
      if (fe && fe !== "default") return ae ? (function(we) {
        switch (we) {
          case "colorButtons":
            return "colorDropdown";
          case "imageButtons":
            return "imageDropdown";
          case "productImageButtons":
            return "productImageDropdown";
          case "pillButtons":
            return "default";
          default:
            return we;
        }
      })(fe) : fe;
      if (!r().featureFlags.native_swatches_disabled) {
        for (const we of J.optionValues) if (we.swatch.image || we.swatch.color) return "mixedDropdown";
      }
      return "default";
    }
    function B(J, K, ae, xe, fe, we) {
      var ge, U;
      const X = r().featureFlags.native_swatches_disabled ? null : K.swatch, se = ae.find((me) => me.name === J.defaultName);
      if (!se || se.swatchType === "default") return X || { color: null, image: null };
      if (se.swatchType === "pillButtons") return { color: null, image: null };
      if (se.swatchType === "colorButtons" || se.swatchType === "colorDropdown")
        return { color: Z((ge = se.colors.find((me) => me.name === K.defaultName)) == null ? void 0 : ge.color) || (X == null ? void 0 : X.color) || Z(Mp(K.defaultName)) || null, image: null };
      if (se.swatchType === "imageButtons" || se.swatchType === "imageDropdown") {
        const me = xe(((U = se.images.find((ye) => ye.name === K.defaultName)) == null ? void 0 : U.mediaImageGID) || null);
        return { color: (X == null ? void 0 : X.color) || null, image: me || (X == null ? void 0 : X.image) || null };
      }
      if (se.swatchType === "productImageDropdown" || se.swatchType === "productImageButtons") {
        const me = J.position - 1, ye = we.variants.filter((Re) => Re.image && Re.options[me] === K.name);
        let ze = ye[0], Te = 0;
        for (const Re of ye) {
          let Ve = 0;
          for (let He = 0; He < me; He++) Re.options[He] === fe[He] && Ve++;
          Ve > Te && (Te = Ve, ze = Re);
        }
        return { color: null, image: (ze == null ? void 0 : ze.image) || null };
      }
      return { color: null, image: null };
    }
    function Z(J) {
      if (!J) return;
      const { red: K, green: ae, blue: xe } = J;
      return `#${K.toString(16).padStart(2, "0")}${ae.toString(16).padStart(2, "0")}${xe.toString(16).padStart(2, "0")}`;
    }
    function F(J, K, ae, xe) {
      const fe = J - 1, we = ae.slice(0, fe);
      return xe.variants.filter((ge) => ge.options[fe] === K && we.every((U, X) => U == null || ge.options[X] === U));
    }
    function O(J, K, ae) {
      if (J.length === 0) return null;
      let xe = J[0], fe = -1;
      const we = ae.slice(K);
      for (const ge of J) {
        let U = 0;
        for (let X = 0; X < we.length; X++) ge.options[K + X] === we[X] && (U += we.length - X);
        U > fe && (fe = U, xe = ge);
      }
      return xe;
    }
    var ie = { get product() {
      return l();
    }, set product(J) {
      l(J), _();
    }, get selectedVariantId() {
      return i();
    }, set selectedVariantId(J) {
      i(J), _();
    }, get placeholderText() {
      return u();
    }, set placeholderText(J = void 0) {
      u(J), _();
    }, get number() {
      return g();
    }, set number(J = void 0) {
      g(J), _();
    }, get numberHidden() {
      return x();
    }, set numberHidden(J = !1) {
      x(J), _();
    }, get showImage() {
      return h();
    }, set showImage(J = !1) {
      h(J), _();
    }, get forceDropdown() {
      return b();
    }, set forceDropdown(J = !1) {
      b(J), _();
    }, get onChange() {
      return f();
    }, set onChange(J) {
      f(J), _();
    }, get onOptionChange() {
      return y();
    }, set onOptionChange(J) {
      y(J), _();
    } }, G = eb();
    let A;
    var ce = P(G);
    let ue;
    var H = P(ce), ee = (J) => {
      var K = Up();
      ke(() => Ie(K, "src", e(oe))), p(J, K);
    }, ve = (J) => {
      var K = $e(), ae = _e(K), xe = (fe) => {
        var we = Zp();
        let ge;
        var U = V(P(we), 2), X = P(U, !0);
        w(U), w(we), ke((se) => {
          ge = Rt(we, 1, "kaching-bundles__bar-variant-number", null, ge, se), pt(X, g());
        }, [() => ({ "kaching-bundles__bar-variant-number--hidden": x() })]), p(fe, we);
      };
      T(ae, (fe) => {
        g() && fe(xe);
      }, !0), p(J, K);
    };
    T(H, (J) => {
      e(oe) ? J(ee) : J(ve, !1);
    });
    var D = V(H, 2), R = P(D);
    Lt(R, 21, () => e(I), (J) => J.name, (J, K) => {
      var ae = $e(), xe = _e(ae), fe = (ge) => {
        var U = Kp(), X = P(U), se = (ye) => {
          var ze = Yp(), Te = P(ze), Re = P(Te);
          w(Te);
          var Ve = V(Te, 2), He = (Je) => {
            var qe = Jp(), re = P(qe, !0);
            w(qe), ke(() => {
              var Ce, Me;
              return pt(re, (Me = (Ce = e(q)[e(K).position - 1]) != null ? Ce : u()) != null ? Me : "");
            }), p(Je, qe);
          };
          T(Ve, (Je) => {
            Y.includes(e(K).swatchType) && Je(He);
          }), w(ze), ke(() => {
            var Je;
            return pt(Re, `${(Je = e(K).name) != null ? Je : ""}:`);
          }), p(ye, ze);
        };
        T(X, (ye) => {
          e(K).swatchType !== "pillButtons" && ye(se);
        });
        var me = V(X, 2);
        c(me, () => e(K)), w(U), p(ge, U);
      }, we = (ge) => {
        c(ge, () => e(K));
      };
      T(xe, (ge) => {
        e(N) ? ge(fe) : ge(we, !1);
      }), p(J, ae);
    }), w(R);
    var de = V(R, 2), pe = (J) => {
      var K = Xp();
      Ee(P(K), () => De(m, "$translate", s)("system.invalid_variant")), w(K), p(J, K);
    };
    T(de, (J) => {
      e(L) && J(pe);
    }), w(D), w(ce), w(G), ke((J, K) => {
      A = Rt(G, 1, "kaching-bundles__bar-variant", null, A, J), ue = Rt(ce, 1, "kaching-bundles__bar-variant__content", null, ue, K);
    }, [() => ({ "kaching-bundles__bar-variant--invalid": e(L) }), () => ({ "kaching-bundles__bar-variant__content--with-option-names": e(N) })]), p(n, G);
    var ne = rt(ie);
    return o(), ne;
  }
  Ye(nr, { product: {}, selectedVariantId: {}, placeholderText: {}, number: {}, numberHidden: {}, showImage: {}, forceDropdown: {}, onChange: {}, onOptionChange: {} }, [], [], !0);
  var tb = M('<a target="_blank"><!></a>'), nb = M("<div><!></div>");
  function ur(n, t) {
    nt(t, !0);
    const r = k(t, "url", 7), a = k(t, "children", 7), s = k(t, "class", 7);
    var o = { get url() {
      return r();
    }, set url(g) {
      r(g), _();
    }, get children() {
      return a();
    }, set children(g) {
      a(g), _();
    }, get class() {
      return s();
    }, set class(g) {
      s(g), _();
    } }, c = $e(), l = _e(c), i = (g) => {
      var x = tb();
      ks(P(x), a), w(x), ke(() => {
        Ie(x, "href", r()), Rt(x, 1, Ri(s()));
      }), p(g, x);
    }, u = (g) => {
      var x = nb();
      ks(P(x), a), w(x), ke(() => Rt(x, 1, Ri(s()))), p(g, x);
    };
    return T(l, (g) => {
      r() ? g(i) : g(u, !1);
    }), p(n, c), rt(o);
  }
  Ye(ur, { url: {}, children: {}, class: {} }, [], [], !0);
  const qd = "priceFormatter", Yi = (n = "{{amount}}", t) => {
    const r = Kr(Gd(n, t));
    return Ma(qd, r), { formatPrice: r, setMoneyFormat: (a, s) => {
      r.set(Gd(a, s));
    } };
  }, Bn = () => {
    const n = Ia(qd);
    if (!n) throw new Error("getPriceFormatter must be called within a component tree that has setupPriceFormatter initialized");
    return n;
  }, Gd = (n, t) => (r, a) => rb(r, n, (!(a != null && a.preserveDecimals) || Math.round(r) % 100 == 0) && t), rb = (n, t, r) => {
    const a = ((i, u) => u ? i.includes("amount_no_decimals") ? i : i.replace(/\{\{.+\}\}/g, "{{ amount_no_decimals }}") : i)(t, r), s = { amount: (i) => i.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), amount_no_decimal: (i) => i.toLocaleString("en-US", { maximumFractionDigits: 0 }), amount_no_decimals: (i) => i.toLocaleString("en-US", { maximumFractionDigits: 0 }), amount_with_comma_separator: (i) => i.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), amount_no_decimals_with_comma_separator: (i) => i.toLocaleString("de-DE", { maximumFractionDigits: 0 }), amount_with_apostrophe_separator: (i) => i.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/,/g, "'"), amount_no_decimals_with_space_separator: (i) => i.toLocaleString("fr-FR", { maximumFractionDigits: 0 }).replace(/\s/g, " "), amount_with_space_separator: (i) => i.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\s/g, " "), amount_with_period_and_space_separator: (i) => i.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\s/g, " ").replace(",", ".") }, o = /{{\s*(\w+)\s*}}/, c = a.match(o), l = (s[c ? c[1] : "amount"] || s.amount)(n / 100);
    return a.replace(o, l);
  }, Od = "data:image/svg+xml,%3csvg%20width='10'%20height='10'%20viewBox='0%200%2010%2010'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M2.08398%205H7.91732'%20stroke='%23344054'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e", Fd = "data:image/svg+xml,%3csvg%20width='10'%20height='10'%20viewBox='0%200%2010%2010'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M5.00065%202.08337V7.91671M2.08398%205.00004H7.91732'%20stroke='%23344054'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e", ab = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "small", "span", "br", "sup", "sub", "p"]), ib = /* @__PURE__ */ new Set(["script", "style", "iframe", "object", "embed", "template", "noscript", "svg", "math", "title", "textarea"]), lb = { "<": "&lt;", ">": "&gt;", '"': "&quot;" }, Ed = (n) => ({ html: n, droppedTags: [], unwrappedTags: [], removedAttributes: [] }), Ro = (n, t, r) => {
    for (const a of n.childNodes) a.nodeType === Node.TEXT_NODE ? t.appendChild(a.cloneNode()) : a instanceof Element && sb(a, t, r);
  }, sb = (n, t, r) => {
    const a = n.localName;
    if (ib.has(a)) return void r.droppedTags.add(a);
    if (!ab.has(a)) return r.unwrappedTags.add(a), void Ro(n, t, r);
    for (const c of n.getAttributeNames()) c !== "style" && r.removedAttributes.add(c);
    const s = n.ownerDocument.createElement(a), o = n.getAttribute("style");
    o !== null && s.setAttribute("style", o), Ro(n, s, r), t.appendChild(s);
  }, ob = { new_price: ({ totalDiscountedPrice: n, quantity: t }) => ({ value: n / t, type: "price" }), new_total: ({ totalDiscountedPrice: n }) => ({ value: n, type: "price" }), original_price: ({ totalFullPrice: n, quantity: t }) => ({ value: n / t, type: "price" }), original_total: ({ totalFullPrice: n }) => ({ value: n, type: "price" }), saved_total: ({ totalCompareAtPrice: n, totalDiscountedPrice: t }) => ({ value: n - t, type: "price" }), saved_amount: ({ totalCompareAtPrice: n, totalDiscountedPrice: t, quantity: r }) => ({ value: (n - t) / r, type: "price" }), quantity: ({ quantity: n }) => ({ value: n, type: "number" }), gifts_count: ({ freeGiftsCount: n }) => {
    if (n !== void 0) return { value: n, type: "number" };
  }, buy_quantity: ({ dealBar: n, quantity: t }) => {
    if ((n == null ? void 0 : n.dealBarType) !== rn.Bxgy) return;
    const r = n.buyQuantity + n.getQuantity;
    return { value: t - Math.floor(t / r) * n.getQuantity, type: "number" };
  }, get_quantity: ({ dealBar: n, quantity: t }) => {
    if ((n == null ? void 0 : n.dealBarType) !== rn.Bxgy) return;
    const r = n.buyQuantity + n.getQuantity;
    return { value: Math.floor(t / r) * n.getQuantity, type: "number" };
  }, saved_percentage: ({ totalCompareAtPrice: n, totalDiscountedPrice: t, dealBar: r, legacySavedPercentage: a }) => {
    if (a && r && (r.dealBarType === rn.QuantityBreak || !r.dealBarType) && r.discountType === "percentage") return { value: Math.round(Number(r.discountValue)), type: "percentage" };
    if (n <= 0) return { value: 0, type: "percentage" };
    let s = (n - t) / n * 100;
    return s = Math.round(100 * s) / 100, { value: Math.round(s), type: "percentage" };
  }, new_unit_price: ({ totalDiscountedPrice: n, unitQuantity: t }) => {
    if (t) return { value: n / t, type: "price", preserveDecimals: !0 };
  }, saved_per_unit: ({ totalCompareAtPrice: n, totalDiscountedPrice: t, unitQuantity: r }) => {
    if (r) return { value: (n - t) / r, type: "price", preserveDecimals: !0 };
  }, original_unit_price: ({ totalFullPrice: n, unitQuantity: t }) => {
    if (t) return { value: n / t, type: "price", preserveDecimals: !0 };
  }, unit_quantity: ({ unitQuantity: n }) => {
    if (n) return { value: n, type: "number" };
  }, selling_plan_discount: ({ sellingPlan: n, totalFullPrice: t, quantity: r }) => {
    const a = n == null ? void 0 : n.priceAdjustment;
    if (a) switch (a.type) {
      case "percentage":
        return a.value <= 0 ? void 0 : { value: a.value, type: "percentage" };
      case "fixed_amount":
        return a.value <= 0 ? void 0 : { value: a.value, type: "price" };
      case "price": {
        const s = t / r - a.value;
        return s <= 0 ? void 0 : { value: s, type: "price" };
      }
    }
  } }, cb = ({ variable: n, product: t, products: r, selectedProductTitles: a, selectedVariants: s, sellingPlan: o }) => {
    var c, l;
    const i = n.match(/^product_(\d+)$/);
    if (i) {
      const u = Number(i[1]);
      return (c = r == null ? void 0 : r.get(u)) == null ? void 0 : c.title;
    }
    switch (n) {
      case "product":
        return (l = t == null ? void 0 : t.title) != null ? l : a && a.length > 0 ? a.join(", ") : void 0;
      case "variant_title":
        return ((u) => {
          if (!u) return;
          const g = [];
          for (const { variant: x, quantity: h } of u) {
            const b = nd(x);
            if (!b) continue;
            const f = g.find((y) => y.title === b);
            f ? f.count += h : g.push({ title: b, count: h });
          }
          return g.length !== 0 ? g.length === 1 && g[0].count === 1 ? g[0].title : g.map(({ title: x, count: h }) => `${h}× ${x}`).join(", ") : void 0;
        })(s);
      case "metafield":
        return (t == null ? void 0 : t.metafields.text) || void 0;
      case "metafield2":
        return (t == null ? void 0 : t.metafields.text2) || void 0;
      case "metafield3":
        return (t == null ? void 0 : t.metafields.text3) || void 0;
      case "metafield4":
        return (t == null ? void 0 : t.metafields.text4) || void 0;
      case "selling_plan":
        return (o == null ? void 0 : o.name) || void 0;
    }
  }, Ld = /{{\s*([a-zA-Z0-9_.]+)\s*(?:([+\-*/])\s*(\d+(?:\.\d+)?)?)?\s*}}/g, jd = /\{\{[^}]*\}\}/g, ub = (n) => n.replace(jd, ""), db = ({ priceFormatter: n, product: t, products: r, selectedProductTitles: a, selectedVariants: s, totalFullPrice: o, totalCompareAtPrice: c, totalDiscountedPrice: l, quantity: i, dealBar: u, legacySavedPercentage: g, unitQuantity: x, sellingPlan: h, freeGiftsCount: b }) => (f, y, m) => {
    const z = ob[f];
    if (z) {
      const $ = z({ totalFullPrice: o, totalCompareAtPrice: c != null ? c : o, totalDiscountedPrice: l, quantity: i, dealBar: u, legacySavedPercentage: g, unitQuantity: x, sellingPlan: h, freeGiftsCount: b });
      if (!$) return;
      let E = $.value;
      if (y !== void 0 && m !== void 0) {
        const W = ((Q, C, L) => {
          switch (C) {
            case "+":
              return Q + L;
            case "-":
              return Q - L;
            case "*":
              return Q * L;
            case "/":
              return L === 0 ? void 0 : Q / L;
          }
        })(E, y, $.type !== "price" || y !== "+" && y !== "-" ? m : 100 * m);
        if (W === void 0) return;
        E = W;
      }
      const q = y === "/" || $.preserveDecimals === !0;
      return ((W, Q, C, L) => {
        switch (Q) {
          case "price":
            return C(W, { preserveDecimals: L });
          case "number":
            return String(Math.round(100 * W) / 100);
          case "percentage":
            return `${Math.round(W)}%`;
        }
      })(E, $.type, n, q);
    }
    if (y !== void 0) return;
    const S = cb({ variable: f, product: t, products: r, selectedProductTitles: a, selectedVariants: s, sellingPlan: h });
    return S && gb(f, S);
  }, gb = (n, t) => {
    const { html: r, droppedTags: a, unwrappedTags: s, removedAttributes: o } = ((l) => {
      if (!l.includes("<")) return Ed(l);
      if (typeof DOMParser == "undefined") return Ed(l.replace(/[<>"]/g, (x) => lb[x]));
      const i = new DOMParser().parseFromString(l, "text/html"), u = { droppedTags: /* @__PURE__ */ new Set(), unwrappedTags: /* @__PURE__ */ new Set(), removedAttributes: /* @__PURE__ */ new Set() };
      for (const x of i.head.children) u.droppedTags.add(x.localName);
      const g = i.createElement("body");
      return Ro(i.body, g, u), { html: g.innerHTML, droppedTags: [...u.droppedTags].sort(), unwrappedTags: [...u.unwrappedTags].sort(), removedAttributes: [...u.removedAttributes].sort() };
    })(t);
    var c;
    return (a.length > 0 || s.length > 0 || o.length > 0) && (c = { variable: n, droppedTags: a, unwrappedTags: s, removedAttributes: o, originalValue: t.slice(0, 300) }, typeof document != "undefined" && document.dispatchEvent(new CustomEvent("kaching-bundles-catalog-html-sanitized", { detail: c }))), r;
  }, Cn = ({ priceFormatter: n, product: t, products: r, selectedProductTitles: a, selectedVariants: s, totalFullPrice: o, totalCompareAtPrice: c, totalDiscountedPrice: l, quantity: i, dealBar: u, legacySavedPercentage: g = !1, unitQuantity: x, sellingPlan: h, freeGiftsCount: b }) => (f) => {
    if (!f) return f;
    const y = db({ priceFormatter: n, product: t, products: r, selectedProductTitles: a, selectedVariants: s, totalFullPrice: o, totalCompareAtPrice: c, totalDiscountedPrice: l, quantity: i, dealBar: u, legacySavedPercentage: g, unitQuantity: x, sellingPlan: h, freeGiftsCount: b });
    return f.replace(Ld, (m, z, S, $) => {
      var E;
      if (S && $) {
        const q = parseFloat($);
        return (E = y(z, S, q)) != null ? E : "";
      }
      return y(z) || "";
    }).replace(jd, "");
  };
  function No(n) {
    const { unitPriceMeasurement: t } = n;
    return t ? t.referenceValue == 1 ? t.referenceUnit : `${t.referenceValue}${t.referenceUnit}` : null;
  }
  function Er(n) {
    return n.reduce((t, { variant: r, quantity: a }) => {
      const { unitPriceMeasurement: s } = r;
      if (!s) return t;
      const o = (function(c, l, i) {
        if (l === i) return c;
        if (l === "g" && i === "kg" || l === "ml" && i === "l") return c / 1e3;
      })(s.quantityValue, s.quantityUnit, s.referenceUnit);
      return o ? t + o / s.referenceValue * a : t;
    }, 0) || null;
  }
  var hb = M('<img class="kaching-bundles__choose-multiple-gifts__product-image" alt=""/>'), pb = M('<span class="kaching-bundles__choose-multiple-gifts__product-title"> </span>'), bb = M('<span class="kaching-bundles__choose-multiple-gifts__subtitle"><!></span>'), fb = M('<div class="kaching-bundles__choose-multiple-gifts__product-compare-at-price"><!></div>'), vb = M('<span class="kaching-bundles__choose-multiple-gifts__variant-counter"></span>'), _b = M('<div class="kaching-bundles__choose-multiple-gifts__variant-selector-row"><div class="kaching-bundles__choose-multiple-gifts__variant-selector-content"><!> <div class="kaching-bundles__choose-multiple-gifts__variant-selector-with-counter"><!> <div class="kaching-bundles__choose-multiple-gifts__variant-selector-wrapper"><!></div></div></div></div>'), kb = M('<div class="kaching-bundles__choose-multiple-gifts__variant-selectors"></div>'), mb = M('<img alt="Decrease"/>'), xb = M('<img alt="Increase"/>'), yb = M('<div class="kaching-bundles__choose-multiple-gifts__gift-quantity"><!> <span class="kaching-bundles__choose-multiple-gifts__gift-quantity-value"> </span> <!></div>'), wb = M("<img/>"), Pb = M("<!> <!>", 1), Sb = M('<div class="kaching-bundles__choose-multiple-gifts__product"><div class="kaching-bundles__choose-multiple-gifts__product-container"><!> <div class="kaching-bundles__choose-multiple-gifts__product-content"><!> <!> <div class="kaching-bundles__choose-multiple-gifts__product-price-container"><div class="kaching-bundles__choose-multiple-gifts__product-price"><!></div> <!></div> <!></div></div> <div class="kaching-bundles__choose-multiple-gifts__product-actions"><!> <!></div></div>');
  function Rd(n, t) {
    nt(t, !0);
    const r = () => De(m, "$formatPrice", s), a = () => De(y, "$translate", s), [s, o] = _t(), c = k(t, "product", 7), l = k(t, "dealBlock", 7), i = k(t, "multipleGiftsSelector", 7), u = k(t, "selectedVariantIds", 7), g = k(t, "availableQuantity", 7), x = k(t, "onSelect", 7), h = k(t, "onRemove", 7), b = k(t, "onVariantChange", 7), f = k(t, "onQuantityChange", 7), y = Ot(), m = Bn();
    let z = Ge(!1);
    const S = d(() => u().length > 0), $ = d(() => u().length || 1), E = d(() => !e(S) && g() === 0), q = d(() => c().variants.find((fe) => fe.id === u()[0]) || c().variants[0]), W = d(() => e(z) && e(q).image || c().image), Q = d(() => u().map((fe) => c().variants.find((we) => we.id === fe) || c().variants[0])), C = d(() => e(Q).length > 0 ? e(Q).reduce((fe, we) => fe + j(l(), we), 0) : j(l(), e(q))), L = d(() => c().url ? `${c().url}?variant=${u()[0] || c().variants[0].id}` : void 0), I = d(() => l().chooseMultipleGiftsModal), N = d(() => Cn({ priceFormatter: r(), product: c(), totalFullPrice: e(C), totalDiscountedPrice: 0, quantity: e($), unitQuantity: Er(e(Q).map((fe) => ({ variant: fe, quantity: 1 }))) })), Y = d(() => {
      var fe;
      return e(N)(a()(((fe = e(I)) == null ? void 0 : fe.subtitle) || ""));
    }), oe = d(() => {
      var fe, we;
      return e(S) ? (fe = e(I)) == null ? void 0 : fe.buttonTextAfterSelection : (we = e(I)) == null ? void 0 : we.buttonTextBeforeSelection;
    });
    function j(fe, we) {
      return fe.useProductCompareAtPrice && we.compareAtPrice ? Math.max(we.price, we.compareAtPrice) : we.price;
    }
    function v() {
      e($) <= 1 || f()(e($) - 1);
    }
    function B() {
      e($) >= g() || f()(e($) + 1);
    }
    var Z = { get product() {
      return c();
    }, set product(fe) {
      c(fe), _();
    }, get dealBlock() {
      return l();
    }, set dealBlock(fe) {
      l(fe), _();
    }, get multipleGiftsSelector() {
      return i();
    }, set multipleGiftsSelector(fe) {
      i(fe), _();
    }, get selectedVariantIds() {
      return u();
    }, set selectedVariantIds(fe) {
      u(fe), _();
    }, get availableQuantity() {
      return g();
    }, set availableQuantity(fe) {
      g(fe), _();
    }, get onSelect() {
      return x();
    }, set onSelect(fe) {
      x(fe), _();
    }, get onRemove() {
      return h();
    }, set onRemove(fe) {
      h(fe), _();
    }, get onVariantChange() {
      return b();
    }, set onVariantChange(fe) {
      b(fe), _();
    }, get onQuantityChange() {
      return f();
    }, set onQuantityChange(fe) {
      f(fe), _();
    } }, F = Sb(), O = P(F), ie = P(O), G = (fe) => {
      ur(fe, { get url() {
        return e(L);
      }, class: "kaching-bundles__choose-multiple-gifts__product-image-link", children: (we, ge) => {
        var U = hb();
        Ie(U, "width", 100), Ie(U, "height", 100), ke(() => Ie(U, "src", e(W))), p(we, U);
      }, $$slots: { default: !0 } });
    };
    T(ie, (fe) => {
      e(W) && fe(G);
    });
    var A = V(ie, 2), ce = P(A);
    ur(ce, { get url() {
      return e(L);
    }, class: "kaching-bundles__choose-multiple-gifts__product-link", children: (fe, we) => {
      var ge = pb(), U = P(ge, !0);
      w(ge), ke(() => pt(U, c().title)), p(fe, ge);
    }, $$slots: { default: !0 } });
    var ue = V(ce, 2), H = (fe) => {
      var we = bb();
      Ee(P(we), () => e(Y)), w(we), p(fe, we);
    };
    T(ue, (fe) => {
      e(Y) && fe(H);
    });
    var ee = V(ue, 2), ve = P(ee);
    Ee(P(ve), () => a()("system.free")), w(ve);
    var D = V(ve, 2), R = (fe) => {
      var we = $e();
      it(_e(we), () => e(C), (ge) => {
        var U = fb();
        Ee(P(U), () => r()(e(C))), w(U), p(ge, U);
      }), p(fe, we);
    };
    T(D, (fe) => {
      i().showPrice && e(C) > 0 && fe(R);
    }), w(ee);
    var de = V(ee, 2), pe = (fe) => {
      var we = kb();
      Lt(we, 21, u, Yr, (ge, U, X) => {
        var se = _b(), me = P(se), ye = P(me), ze = (Je) => {
          Aa(Je, { get product() {
            return c();
          }, class: "kaching-bundles__choose-multiple-gifts__product-option-names" });
        };
        T(ye, (Je) => {
          X === 0 && Je(ze);
        });
        var Te = V(ye, 2), Re = P(Te), Ve = (Je) => {
          var qe = vb();
          qe.textContent = `#${X + 1}`, p(Je, qe);
        };
        T(Re, (Je) => {
          u().length > 1 && Je(Ve);
        });
        var He = V(Re, 2);
        nr(P(He), { get product() {
          return c();
        }, get selectedVariantId() {
          return e(U);
        }, onChange: (Je) => {
          te(z, !0), b()(X, Je);
        } }), w(He), w(Te), w(me), w(se), p(ge, se);
      }), w(we), p(fe, we);
    };
    T(de, (fe) => {
      c().variants.length > 1 && fe(pe);
    }), w(A), w(O);
    var ne = V(O, 2), J = P(ne), K = (fe) => {
      var we = yb(), ge = P(we);
      {
        let me = d(() => e($) <= 1);
        an(ge, { element: "span", class: "kaching-bundles__choose-multiple-gifts__gift-quantity-button", onclick: v, get disabled() {
          return e(me);
        }, children: (ye, ze) => {
          var Te = mb();
          ke(() => Ie(Te, "src", Od)), p(ye, Te);
        }, $$slots: { default: !0 } });
      }
      var U = V(ge, 2), X = P(U, !0);
      w(U);
      var se = V(U, 2);
      {
        let me = d(() => e($) >= g());
        an(se, { element: "span", class: "kaching-bundles__choose-multiple-gifts__gift-quantity-button", onclick: B, get disabled() {
          return e(me);
        }, children: (ye, ze) => {
          var Te = xb();
          ke(() => Ie(Te, "src", Fd)), p(ye, Te);
        }, $$slots: { default: !0 } });
      }
      w(we), ke(() => pt(X, e($))), p(fe, we);
    };
    T(J, (fe) => {
      e(S) && i().maxQuantity > 1 && fe(K);
    });
    var ae = V(J, 2);
    {
      let fe = d(() => ["kaching-bundles__choose-multiple-gifts__product-button", e(E) && "kaching-bundles__choose-multiple-gifts__product-button--disabled", e(S) && "kaching-bundles__choose-multiple-gifts__product-button--selected"]);
      an(ae, { element: "span", get class() {
        return e(fe);
      }, onclick: function() {
        e(S) ? (te(z, !1), h()()) : x()();
      }, get disabled() {
        return e(E);
      }, children: (we, ge) => {
        var U = Pb(), X = _e(U), se = (Te) => {
          var Re = wb();
          ke((Ve) => {
            Ie(Re, "src", "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M13.3333%205.00008V4.33341C13.3333%203.39999%2013.3333%202.93328%2013.1517%202.57676C12.9919%202.26316%2012.7369%202.00819%2012.4233%201.8484C12.0668%201.66675%2011.6001%201.66675%2010.6667%201.66675H9.33333C8.39991%201.66675%207.9332%201.66675%207.57668%201.8484C7.26308%202.00819%207.00811%202.26316%206.84832%202.57676C6.66667%202.93328%206.66667%203.39999%206.66667%204.33341V5.00008M2.5%205.00008H17.5M15.8333%205.00008V14.3334C15.8333%2015.7335%2015.8333%2016.4336%2015.5608%2016.9684C15.3212%2017.4388%2014.9387%2017.8212%2014.4683%2018.0609C13.9335%2018.3334%2013.2335%2018.3334%2011.8333%2018.3334H8.16667C6.76654%2018.3334%206.06647%2018.3334%205.53169%2018.0609C5.06129%2017.8212%204.67883%2017.4388%204.43915%2016.9684C4.16667%2016.4336%204.16667%2015.7335%204.16667%2014.3334V5.00008'%20stroke='%23F04438'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e"), Ie(Re, "alt", Ve);
          }, [() => a()("system.remove")]), p(Te, Re);
        };
        T(X, (Te) => {
          e(S) && Te(se);
        });
        var me = V(X, 2), ye = (Te) => {
          var Re = tr();
          ke((Ve) => pt(Re, Ve), [() => a()(e(oe))]), p(Te, Re);
        }, ze = (Te) => {
          p(Te, tr("Choose"));
        };
        T(me, (Te) => {
          e(oe) ? Te(ye) : Te(ze, !1);
        }), p(we, U);
      }, $$slots: { default: !0 } });
    }
    w(ne), w(F), p(n, F);
    var xe = rt(Z);
    return o(), xe;
  }
  Ye(Rd, { product: {}, dealBlock: {}, multipleGiftsSelector: {}, selectedVariantIds: {}, availableQuantity: {}, onSelect: {}, onRemove: {}, onVariantChange: {}, onQuantityChange: {} }, [], [], !0);
  const Bb = { red: 0, green: 0, blue: 0, alpha: 0.5 };
  function Cb(n, t) {
    var r;
    (r = t()) == null || r();
  }
  function Ib(n, t, r, a, s) {
    var o;
    const c = t();
    r()(a().id, c), (o = s()) == null || o();
  }
  var Mb = M('<img alt="Close"/>'), zb = M('<div class="kaching-bundles__choose-multiple-gifts"><div class="kaching-bundles__choose-multiple-gifts__header"><h2 class="kaching-bundles__choose-multiple-gifts__heading"><!></h2> <!></div> <div class="kaching-bundles__choose-multiple-gifts__products"></div> <div class="kaching-bundles__choose-multiple-gifts__footer"><span class="kaching-bundles__choose-multiple-gifts__footer-text"> </span> <div class="kaching-bundles__choose-multiple-gifts__footer-buttons"><button class="kaching-bundles__choose-multiple-gifts__footer-button kaching-bundles__choose-multiple-gifts__footer-button--cancel"> </button> <button class="kaching-bundles__choose-multiple-gifts__footer-button kaching-bundles__choose-multiple-gifts__footer-button--confirm"> </button></div></div></div>');
  function Qo(n, t) {
    nt(t, !0);
    const r = () => De(x, "$translate", a), [a, s] = _t(), o = k(t, "dealBlock", 7), c = k(t, "multipleGiftsSelector", 7), l = k(t, "products", 23, () => []), i = k(t, "initialSelectedGifts", 23, () => []), u = k(t, "onConfirm", 7, () => {
    }), g = k(t, "onClose", 7), x = Ot();
    let h = Ge(ut((function(A) {
      const ce = {};
      for (const ue of A) {
        const H = ue.product.id;
        ce[H] || (ce[H] = []), ce[H].push(ue.variant.id);
      }
      return ce;
    })(i())));
    const b = d(() => o().chooseMultipleGiftsModal), f = d(() => ((A) => A ? Sn({ "kaching-choose-multiple-gifts-button-size": A.buttonSize + "px", "kaching-choose-multiple-gifts-text-size": A.textSize + "px", "kaching-choose-multiple-gifts-price-color": Ne(A.priceColor), "kaching-choose-multiple-gifts-compare-at-price-color": Ne(A.compareAtPriceColor), "kaching-choose-multiple-gifts-text-color": Ne(A.textColor), "kaching-choose-multiple-gifts-button-color": Ne(A.buttonColor), "kaching-choose-multiple-gifts-button-text-color": Ne(A.buttonTextColor), "kaching-choose-multiple-gifts-photo-size": A.productPhotoSize + "px" }) : "")(e(b) || null)), y = d(() => c().maxQuantity), m = d(() => Object.values(e(h)).reduce((A, ce) => A + ce.length, 0));
    function z(A) {
      return e(h)[A] || [];
    }
    function S(A) {
      const ce = A.variants.find((ue) => ue.availableForSale);
      return (ce == null ? void 0 : ce.id) || A.variants[0].id;
    }
    const $ = d(() => {
      var A;
      return ((A = e(b)) == null ? void 0 : A.footerText) || "FREE gifts selected";
    });
    var E = { get dealBlock() {
      return o();
    }, set dealBlock(A) {
      o(A), _();
    }, get multipleGiftsSelector() {
      return c();
    }, set multipleGiftsSelector(A) {
      c(A), _();
    }, get products() {
      return l();
    }, set products(A = []) {
      l(A), _();
    }, get initialSelectedGifts() {
      return i();
    }, set initialSelectedGifts(A = []) {
      i(A), _();
    }, get onConfirm() {
      return u();
    }, set onConfirm(A = () => {
    }) {
      u(A), _();
    }, get onClose() {
      return g();
    }, set onClose(A) {
      g(A), _();
    } }, q = zb(), W = P(q), Q = P(W), C = P(Q), L = (A) => {
      var ce = tr();
      ke((ue) => pt(ce, ue), [() => r()(e(b).heading)]), p(A, ce);
    };
    T(C, (A) => {
      var ce;
      (ce = e(b)) != null && ce.heading && A(L);
    }), w(Q);
    var I = V(Q, 2), N = (A) => {
      an(A, { element: "span", class: "kaching-bundles__choose-multiple-gifts__close", get onclick() {
        return g();
      }, children: (ce, ue) => {
        var H = Mb();
        ke(() => Ie(H, "src", "data:image/svg+xml,%3csvg%20width='12'%20height='12'%20viewBox='0%200%2012%2012'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M11%201L1%2011M1%201L11%2011'%20stroke='%23344054'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e")), p(ce, H);
      }, $$slots: { default: !0 } });
    };
    T(I, (A) => {
      g() && A(N);
    }), w(W);
    var Y = V(W, 2);
    Lt(Y, 21, l, (A) => A.id, (A, ce) => {
      {
        let ue = d(() => z(e(ce).id)), H = d(() => (function(ee) {
          const ve = z(ee).length;
          return e(y) - e(m) + ve;
        })(e(ce).id));
        Rd(A, { get dealBlock() {
          return o();
        }, get multipleGiftsSelector() {
          return c();
        }, get product() {
          return e(ce);
        }, get selectedVariantIds() {
          return e(ue);
        }, get availableQuantity() {
          return e(H);
        }, onSelect: () => (function(ee) {
          if (e(m) >= e(y)) return;
          const ve = S(ee), D = l().length === 1 ? e(y) : 1;
          te(h, { ...e(h), [ee.id]: Array(D).fill(ve) }, !0);
        })(e(ce)), onRemove: () => (function(ee) {
          const { [ee]: ve, ...D } = e(h);
          te(h, D, !0);
        })(e(ce).id), onVariantChange: (ee, ve) => (function(D, R, de) {
          const pe = z(D);
          if (R >= pe.length) return;
          const ne = [...pe];
          ne[R] = de, te(h, { ...e(h), [D]: ne }, !0);
        })(e(ce).id, ee, ve), onQuantityChange: (ee) => (function(ve, D) {
          const R = z(ve.id), de = R.length;
          if (D === de) return;
          let pe;
          if (D > de) {
            const ne = S(ve), J = D - de;
            pe = [...R, ...Array(J).fill(ne)];
          } else pe = R.slice(0, D);
          te(h, { ...e(h), [ve.id]: pe }, !0);
        })(e(ce), ee) });
      }
    }), w(Y);
    var oe = V(Y, 2), j = P(oe), v = P(j);
    w(j);
    var B = V(j, 2), Z = P(B);
    Z.__click = [Cb, g];
    var F = P(Z, !0);
    w(Z);
    var O = V(Z, 2);
    O.__click = [Ib, function() {
      const A = [];
      for (const ce of l()) {
        const ue = z(ce.id);
        for (const H of ue) {
          const ee = ce.variants.find((D) => D.id === H);
          if (!ee) continue;
          const ve = o().useProductCompareAtPrice && ee.compareAtPrice ? Math.max(ee.price, ee.compareAtPrice) : ee.price;
          A.push({ id: `${H}`, variant: ee, product: ce, quantity: 1, fullPrice: ve });
        }
      }
      return A;
    }, u, c, g];
    var ie = P(O, !0);
    w(O), w(B), w(oe), w(q), ke((A, ce, ue) => {
      var H, ee;
      Nt(q, e(f)), pt(v, `${(H = e(m)) != null ? H : ""}/${(ee = e(y)) != null ? ee : ""}
      ${A != null ? A : ""}`), pt(F, ce), pt(ie, ue);
    }, [() => r()(e($)), () => r()("system.cancel"), () => r()("system.confirm")]), p(n, q);
    var G = rt(E);
    return s(), G;
  }
  Wn(["click"]), Ye(Qo, { dealBlock: {}, multipleGiftsSelector: {}, products: {}, initialSelectedGifts: {}, onConfirm: {}, onClose: {} }, [], [], !0);
  var $b = M('<div class="kaching-bundles"><!></div>');
  function Nd(n, t) {
    var r;
    nt(t, !0);
    const a = k(t, "config", 7), s = k(t, "dealBlock", 7), o = k(t, "products", 23, () => []), c = k(t, "mediaImages", 7), l = k(t, "translations", 7), i = k(t, "multipleGiftsSelector", 7), u = d(() => Sr(s(), a().brandColors)), g = d(() => Sr(i(), a().brandColors)), { setConfig: x } = mi(a()), { setMoneyFormat: h } = Yi(a().moneyFormat), { setTranslations: b } = Si(l()), { setMediaImages: f } = Vl(c()), { setSwatchSettings: y } = Dl({ swatchOptions: e(u).swatchOptions || [], swatchSize: e(u).swatchSize, swatchShape: e(u).swatchShape, showSelectedSwatchName: (r = e(u).showSelectedSwatchName) != null && r, pillStyle: ba(e(u)) });
    tt(() => {
      x(a());
    }), tt(() => {
      h(a().moneyFormat, !!e(u).showPricesWithoutDecimals);
    }), tt(() => {
      b(l());
    }), tt(() => {
      f(c());
    }), tt(() => {
      var E;
      y({ swatchOptions: e(u).swatchOptions || [], swatchSize: e(u).swatchSize, swatchShape: e(u).swatchShape, showSelectedSwatchName: (E = e(u).showSelectedSwatchName) != null && E, pillStyle: ba(e(u)) });
    });
    var m = { get config() {
      return a();
    }, set config(E) {
      a(E), _();
    }, get dealBlock() {
      return s();
    }, set dealBlock(E) {
      s(E), _();
    }, get products() {
      return o();
    }, set products(E = []) {
      o(E), _();
    }, get mediaImages() {
      return c();
    }, set mediaImages(E) {
      c(E), _();
    }, get translations() {
      return l();
    }, set translations(E) {
      l(E), _();
    }, get multipleGiftsSelector() {
      return i();
    }, set multipleGiftsSelector(E) {
      i(E), _();
    } }, z = $e(), S = _e(z), $ = (E) => {
      var q = $b();
      Qo(P(q), { get dealBlock() {
        return e(u);
      }, get products() {
        return o();
      }, get multipleGiftsSelector() {
        return e(g);
      } }), w(q), p(E, q);
    };
    return T(S, (E) => {
      e(g) && E($);
    }), p(n, z), rt(m);
  }
  function Ki(n, t) {
    var r, a;
    return t && (a = (r = n.sellingPlans.find((s) => s.id === t.id)) == null ? void 0 : r.price) != null ? a : n.price;
  }
  function Wo(n, t) {
    const r = t.priceAdjustment;
    if (!r) return n;
    switch (r.type) {
      case "percentage":
        return n * (1 - r.value / 100);
      case "fixed_amount":
        return n - r.value;
      case "price":
        return r.value;
    }
  }
  function ql(n, t) {
    return n.sellingPlans.filter((r) => t.some((a) => a.sellingPlans.some((s) => s.id === r.id)));
  }
  function Ho(n, t, r) {
    let a;
    if (n.sellingPlanGid) {
      const s = Number(n.sellingPlanGid.split("/").pop());
      a = t.find((o) => o.id === s);
    } else a = r || t[0];
    return a && t.some((s) => s.id === a.id) ? a : t[0];
  }
  function Uo(n, t, r, a) {
    return n || (t ? r.some((s) => s.id === t.id) ? t : r[0] : a && r.length > 0 ? r[0] : void 0);
  }
  function Gl(n, t, r) {
    return (n.subscriptionsEnabled || n.dealBars.some((a) => a.sellingPlanEnabled)) && (t == null ? void 0 : t.subscriptionMode) === "one-time-only" && !t.sellingPlanEnabled && !r;
  }
  customElements.define("kaching-bundles-choose-multiple-gifts", Ye(Nd, { config: { attribute: "config", type: "Object" }, dealBlock: { attribute: "deal-block", type: "Object" }, multipleGiftsSelector: { attribute: "multiple-gifts-selector", type: "Object" }, translations: { attribute: "translations", type: "Object" }, products: { attribute: "products", type: "Array" }, mediaImages: { attribute: "media-images", type: "Array" } }, [], [], !1, (n) => xi(class extends n {
    constructor() {
      super(), zn(this, "component"), this.component = this;
    }
  }, n)));
  const dr = (n, t, r) => Db(n, t, r) || Ab(n, t), Db = (n, t, r) => {
    if (!r || t.sellingPlans.length === 0) return;
    const a = new Set(t.sellingPlans.map((s) => s.id));
    return a.has(r.id) ? n.sellingPlans.find((s) => s.id === r.id) : n.sellingPlans.find((s) => a.has(s.id) && s.name === r.name) || n.sellingPlans.find((s) => s.id === t.sellingPlans[0].id);
  }, Ab = (n, t) => {
    if (!n.requiresSellingPlan || t.sellingPlans.length === 0) return;
    const r = t.sellingPlans[0].id;
    return n.sellingPlans.find((a) => a.id === r);
  };
  function Ta({ discountType: n, discountValue: t, discountQuantity: r, variantQuantities: a, currencyRate: s, priceRounding: o, sellingPlan: c, percentageCentsRoundingWorkaround: l, onAmountDiscountExceedsPrice: i }) {
    const u = (function({ discountType: b, discountValue: f, discountQuantity: y, variantQuantities: m, currencyRate: z, sellingPlan: S, percentageCentsRoundingWorkaround: $, onAmountDiscountExceedsPrice: E }) {
      const q = m.map(({ variant: Q, quantity: C }) => Ki(Q, S) * C).reduce((Q, C) => Q + C, 0), W = m.map(({ quantity: Q }) => Q).reduce((Q, C) => Q + C, 0);
      if (b === "specific") {
        const Q = (function({ discountValue: L, discountQuantity: I, quantity: N, currencyRate: Y }) {
          const oe = 100 * Number(L) * Y;
          return N > Number(I) ? Math.ceil(oe / Number(I) * N) : oe;
        })({ discountValue: f, discountQuantity: y, quantity: W, currencyRate: z }) / W;
        let C = 0;
        for (const { variant: L, quantity: I } of m) S && L.sellingPlans.some((N) => N.id === S.id) && S.priceAdjustment ? C += Wo(Q, S) * I : C += Q * I;
        return Math.max(0, Math.min(C, q));
      }
      if (b === "percentage") {
        if ($) {
          const C = q * (100 - Number(f)) / 100;
          return Math.max(0, Math.min(Math.ceil(C), q));
        }
        let Q = 0;
        for (const { variant: C, quantity: L } of m) {
          const I = Ki(C, S);
          Q += Math.ceil(I * (100 - Number(f)) / 100) * L;
        }
        return Math.max(0, Math.min(Q, q));
      }
      if (b === "amount") {
        const Q = Math.round(100 * Number(f)) * z, C = Q * W;
        return q > 0 && C > q && (E == null || E({ totalDiscount: C, fullOrderPrice: q })), Math.max(0, Math.min(q - Q * W, q));
      }
      return q;
    })({ discountType: n, discountValue: t, discountQuantity: r, variantQuantities: a, currencyRate: s, sellingPlan: c, percentageCentsRoundingWorkaround: l, onAmountDiscountExceedsPrice: i }), g = a.map(({ variant: b, quantity: f }) => o != null && o.v2 ? Ki(b, c) * f : b.price * f).reduce((b, f) => b + f, 0), x = a.reduce((b, { variant: f, quantity: y }) => b + Ki(f, c) * y, 0), h = a.map(({ quantity: b }) => b).reduce((b, f) => b + f, 0);
    if (o && (n !== "default" || o.v2)) {
      if (o.perItem) {
        const b = Qd(u, h, o);
        return o.v2 && Math.round(b) > Math.round(g) && u / h > 100 ? Xi(u / h - 100, o.precision) * h : Math.min(b <= g ? b : u, x);
      }
      {
        const b = Qd(u, h, o);
        return o.v2 && Math.round(b) > Math.round(g) && u > 100 ? Xi(u - 100, o.precision) : Math.min(b <= g ? b : u, x);
      }
    }
    return u;
  }
  function Qd(n, t, r) {
    return r.perItem ? Xi(n / t, r.precision) * t : Xi(n, r.precision);
  }
  function Wd(n, t, r, a, s, o, c) {
    return Ta({ discountType: n.discountType, discountValue: n.discountValue, discountQuantity: n.quantity, variantQuantities: t, currencyRate: r, priceRounding: a, sellingPlan: s, percentageCentsRoundingWorkaround: o, onAmountDiscountExceedsPrice: c });
  }
  function Hd(n, t, r, a, s, o) {
    var c, l, i, u;
    const g = [...t].sort((z, S) => z.variant.price - S.variant.price), x = g.reduce((z, S) => z + S.quantity, 0) >= n.buyQuantity + n.getQuantity ? n.getQuantity : 0, h = [], b = [];
    let f = x;
    for (const { variant: z, quantity: S } of g) {
      const $ = Math.min(S, f), E = S - $;
      f -= $, $ > 0 && h.push({ variant: z, quantity: $ }), E > 0 && b.push({ variant: z, quantity: E });
    }
    const y = h.length > 0 ? Ta({ discountType: (c = n.getDiscountType) != null ? c : "percentage", discountValue: (l = n.getDiscountValue) != null ? l : 100, discountQuantity: x, variantQuantities: h, currencyRate: r, priceRounding: a, sellingPlan: s, onAmountDiscountExceedsPrice: o }) : 0, m = b.reduce((z, S) => z + S.quantity, 0);
    return y + Ta({ discountType: (i = n.buyDiscountType) != null ? i : "default", discountValue: (u = n.buyDiscountValue) != null ? u : 0, discountQuantity: m, variantQuantities: b, currencyRate: r, priceRounding: a, sellingPlan: s, onAmountDiscountExceedsPrice: o });
  }
  function Zo(n, t, r, a, s, o) {
    return n.bundleProducts.filter(({ productGID: c }) => c).map((c) => {
      const l = t[c.id];
      if (!l) return 0;
      const i = dr(l.product, l.variant, s);
      return Ta({ discountType: c.discountType, discountValue: c.discountValue, discountQuantity: c.quantity, variantQuantities: [l], currencyRate: r, priceRounding: a, sellingPlan: i, onAmountDiscountExceedsPrice: o });
    }).reduce((c, l) => c + l, 0);
  }
  function qs(n, t, r, a, s) {
    const o = n.bundleProducts.filter(({ productGID: i }) => i).reduce((i, u) => {
      const g = t[u.id];
      if (!g) return i;
      const x = dr(g.product, g.variant, s);
      return i + (x ? Wo(g.variant.price, x) : g.variant.price);
    }, 0), c = Number(n.discountValue) || 0;
    let l;
    switch (n.discountType) {
      case "percentage":
        l = o * (1 - Math.min(Math.max(c, 0), 100) / 100);
        break;
      case "amount":
        l = o - Math.round(100 * c) * r;
        break;
      case "specific":
        l = Math.round(100 * c) * r;
        break;
      default:
        l = o;
    }
    if (l = Math.max(0, Math.min(l, o)), a && (n.discountType !== "default" || a.v2)) {
      const i = l;
      let u = Xi(i, a.precision);
      a.v2 && Math.round(u) > Math.round(o) && i > 100 && (u = Xi(i - 100, a.precision)), l = u <= o ? u : i;
    }
    return Math.max(0, Math.round(l));
  }
  function Xi(n, t = ".00") {
    switch (t) {
      case ".99":
        return n > 99 ? 100 * Math.ceil(n / 100) - 1 : n;
      case ".95":
        return n > 95 ? 100 * Math.ceil(n / 100) - 5 : n;
      case ".90":
        return n > 90 ? 100 * Math.ceil(n / 100) - 10 : n;
      case ".x9":
        return n > 9 ? 10 * Math.ceil(n / 10) - 1 : n;
      case ".x0":
        return 10 * Math.ceil(n / 10);
      default:
        return 100 * Math.ceil(n / 100);
    }
  }
  var Tb = M('<img class="kaching-bundles__choose-product__product-image" alt=""/>'), Vb = M('<span class="kaching-bundles__choose-product__product-title"> </span>'), qb = M('<span class="kaching-bundles__choose-product__subtitle"><!></span>'), Gb = M('<div class="kaching-bundles__choose-product__product-price"><!></div>'), Ob = M('<div class="kaching-bundles__choose-product__product-compare-at-price"><!></div>'), Fb = M("<div><!> <!></div>"), Eb = M('<div class="kaching-bundles__choose-product__product"><div class="kaching-bundles__choose-product__product-container"><!> <div class="kaching-bundles__choose-product__product-content"><!> <!> <div class="kaching-bundles__choose-product__product-price-container"><!> <!></div> <!> <!></div></div> <!></div>');
  function Ud(n, t) {
    var r;
    nt(t, !0);
    const a = () => De(f, "$config", c), s = () => De(b, "$formatPrice", c), o = () => De(h, "$translate", c), [c, l] = _t(), i = k(t, "product", 7), u = k(t, "dealBlock", 7), g = k(t, "dealBar", 7), x = k(t, "onChoose", 7), h = Ot(), b = Bn(), f = $n();
    let y = Ge(!1), m = Ge(ut(((r = i().variants.find((R) => R.availableForSale)) == null ? void 0 : r.id) || i().variants[0].id));
    const z = d(() => i().variants.find((R) => R.id === e(m)) || i().variants[0]), S = d(() => {
      var R;
      return e(y) || ((R = u().chooseProductModal) == null ? void 0 : R.showVariantImageByDefault);
    }), $ = d(() => e(S) && e(z).image || i().image), E = d(() => u().priceRounding ? { perItem: !0, precision: u().priceRoundingPrecision, v2: a().featureFlags.price_rounding_v2 || !1 } : void 0), q = d(() => g().dealBarType === rn.Bxgy ? e(z).price : Ta({ discountType: g().discountType, discountValue: g().discountValue, discountQuantity: 1, variantQuantities: [{ variant: e(z), quantity: 1 }], currencyRate: a().currencyRate, priceRounding: e(E), onAmountDiscountExceedsPrice: Or })), W = d(() => (function(R, de) {
      return R.useProductCompareAtPrice && de.compareAtPrice ? Math.max(de.price, de.compareAtPrice) : de.price;
    })(u(), e(z))), Q = d(() => i().url ? `${i().url}?variant=${e(m)}` : void 0), C = d(() => Cn({ priceFormatter: s(), product: i(), totalFullPrice: e(W), totalDiscountedPrice: e(q), quantity: 1, unitQuantity: Er([{ variant: e(z), quantity: 1 }]) })), L = d(() => e(C)(o()(u().chooseProductModal.subtitle || ""))), I = d(() => u().chooseProductModal.buttonText);
    function N(R) {
      te(y, !0), te(m, R, !0);
    }
    var Y = { get product() {
      return i();
    }, set product(R) {
      i(R), _();
    }, get dealBlock() {
      return u();
    }, set dealBlock(R) {
      u(R), _();
    }, get dealBar() {
      return g();
    }, set dealBar(R) {
      g(R), _();
    }, get onChoose() {
      return x();
    }, set onChoose(R) {
      x(R), _();
    } }, oe = Eb(), j = P(oe), v = P(j), B = (R) => {
      ur(R, { get url() {
        return e(Q);
      }, class: "kaching-bundles__choose-product__product-image-link", children: (de, pe) => {
        var ne = Tb();
        Ie(ne, "width", 100), Ie(ne, "height", 100), ke(() => Ie(ne, "src", e($))), p(de, ne);
      }, $$slots: { default: !0 } });
    };
    T(v, (R) => {
      e($) && R(B);
    });
    var Z = V(v, 2), F = P(Z);
    ur(F, { get url() {
      return e(Q);
    }, class: "kaching-bundles__choose-product__product-link", children: (R, de) => {
      var pe = Vb(), ne = P(pe, !0);
      w(pe), ke(() => pt(ne, i().title)), p(R, pe);
    }, $$slots: { default: !0 } });
    var O = V(F, 2), ie = (R) => {
      var de = qb();
      Ee(P(de), () => e(L)), w(de), p(R, de);
    };
    T(O, (R) => {
      e(L) && R(ie);
    });
    var G = V(O, 2), A = P(G);
    it(A, () => e(q), (R) => {
      var de = Gb();
      Ee(P(de), () => s()(e(q))), w(de), p(R, de);
    });
    var ce = V(A, 2), ue = (R) => {
      var de = $e();
      it(_e(de), () => e(W), (pe) => {
        var ne = Ob();
        Ee(P(ne), () => s()(e(W))), w(ne), p(pe, ne);
      }), p(R, de);
    };
    T(ce, (R) => {
      e(W) && e(W) > e(q) && R(ue);
    }), w(G);
    var H = V(G, 2);
    $l(H, { get product() {
      return i();
    }, class: "kaching-bundles__choose-product__product-variant-name" });
    var ee = V(H, 2), ve = (R) => {
      var de = Fb(), pe = P(de);
      Aa(pe, { get product() {
        return i();
      }, class: "kaching-bundles__choose-product__product-option-names" }), nr(V(pe, 2), { get product() {
        return i();
      }, get selectedVariantId() {
        return e(m);
      }, onChange: N }), w(de), p(R, de);
    };
    T(ee, (R) => {
      i().variants.length > 1 && R(ve);
    }), w(Z), w(j), an(V(j, 2), { element: "span", class: "kaching-bundles__choose-product__product-button", onclick: function() {
      x()({ product: i(), variant: e(z) });
    }, children: (R, de) => {
      var pe = $e(), ne = _e(pe), J = (ae) => {
        var xe = tr();
        ke((fe) => pt(xe, fe), [() => o()(e(I))]), p(ae, xe);
      }, K = (ae) => {
        p(ae, tr("Choose"));
      };
      T(ne, (ae) => {
        e(I) ? ae(J) : ae(K, !1);
      }), p(R, pe);
    }, $$slots: { default: !0 } }), w(oe), p(n, oe);
    var D = rt(Y);
    return l(), D;
  }
  Ye(Ud, { product: {}, dealBlock: {}, dealBar: {}, onChoose: {} }, [], [], !0);
  const Jo = "data:image/svg+xml,%3csvg%20width='12'%20height='12'%20viewBox='0%200%2012%2012'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M11%201L1%2011M1%201L11%2011'%20stroke='%23344054'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e";
  var Lb = M('<img alt="Close"/>'), jb = (n, t) => {
    te(t, !e(t));
  }, Rb = (n, t, r, a) => {
    te(t, e(r).value, !0), te(a, !1);
  }, Nb = M('<img alt="" aria-hidden="true" class="kaching-bundles__choose-product__sort-option-check"/>'), Qb = M('<button type="button" class="kaching-bundles__choose-product__sort-option"><span> </span> <!></button>'), Wb = M('<div class="kaching-bundles__choose-product__sort-menu"></div>'), Hb = M('<div class="kaching-bundles__choose-product__controls"><div class="kaching-bundles__choose-product__search-field"><img alt="" aria-hidden="true" class="kaching-bundles__choose-product__search-icon"/> <input type="search" class="kaching-bundles__choose-product__search-input"/></div> <div class="kaching-bundles__choose-product__sort"><button type="button" class="kaching-bundles__choose-product__sort-button"><img alt="" aria-hidden="true" class="kaching-bundles__choose-product__sort-icon"/> </button> <!></div></div>'), Ub = (n, t) => {
    te(t, "");
  }, Zb = M('<div class="kaching-bundles__choose-product__empty-state-icon-wrapper"><img alt="" aria-hidden="true" class="kaching-bundles__choose-product__empty-state-icon"/></div> <h3 class="kaching-bundles__choose-product__empty-state-title"> </h3> <p class="kaching-bundles__choose-product__empty-state-description"> </p> <button type="button" class="kaching-bundles__choose-product__empty-state-clear-button"> </button>', 1), Jb = M('<div class="kaching-bundles__choose-product__empty-state"><!></div>'), Yb = M('<div class="kaching-bundles__choose-product"><div class="kaching-bundles__choose-product__header"><h2 class="kaching-bundles__choose-product__heading"><!></h2> <!></div> <!> <div class="kaching-bundles__choose-product__products"><!></div></div>');
  function Yo(n, t) {
    var r;
    nt(t, !0);
    const a = () => De(x, "$translate", s), [s, o] = _t(), c = k(t, "dealBlock", 7), l = k(t, "dealBar", 7), i = k(t, "products", 23, () => []), u = k(t, "onChoose", 7), g = k(t, "onClose", 7), x = Ot(), h = d(() => c().chooseProductModal), b = d(() => ((G) => Sn({ "kaching-choose-product-button-size": G.buttonSize + "px", "kaching-choose-product-text-size": G.textSize + "px", "kaching-choose-product-price-color": Ne(G.priceColor), "kaching-choose-product-compare-at-price-color": Ne(G.compareAtPriceColor), "kaching-choose-product-text-color": Ne(G.textColor), "kaching-choose-product-button-color": Ne(G.buttonColor), "kaching-choose-product-button-text-color": Ne(G.buttonTextColor), "kaching-choose-product-photo-size": G.productPhotoSize + "px" }))(e(h)));
    let f = Ge(""), y = Ge(!1);
    const m = { Relevance: "relevance", NewestFirst: "newest-first", PriceLowToHigh: "price-low-to-high", PriceHighToLow: "price-high-to-low" }, z = d(() => [{ value: m.Relevance, label: a()("system.sort_relevance") }, { value: m.NewestFirst, label: a()("system.sort_newest_first") }, { value: m.PriceLowToHigh, label: a()("system.sort_price_low_to_high") }, { value: m.PriceHighToLow, label: a()("system.sort_price_high_to_low") }]);
    let S = Ge(ut(Object.values(m).includes((r = e(h).defaultSortOption) != null ? r : "") ? e(h).defaultSortOption : m.Relevance));
    const $ = d(() => e(h).showSearchField ? i().filter((G) => G.title.toLowerCase().includes(e(f).toLowerCase().trim())) : i()), E = d(() => {
      const G = [...e($)], A = (ue) => {
        const H = ue.variants.find((ee) => ee.availableForSale) || ue.variants[0];
        return (H == null ? void 0 : H.price) || 0;
      }, ce = (ue) => {
        if (!ue.createdAt) return 0;
        const H = Date.parse(ue.createdAt);
        return Number.isNaN(H) ? 0 : H;
      };
      switch (e(S)) {
        case m.Relevance:
          return G;
        case m.NewestFirst:
          return G.sort((ue, H) => {
            const ee = ce(H) - ce(ue);
            return ee !== 0 ? ee : H.id - ue.id;
          });
        case m.PriceLowToHigh:
          return G.sort((ue, H) => A(ue) - A(H));
        case m.PriceHighToLow:
          return G.sort((ue, H) => A(H) - A(ue));
        default:
          return G;
      }
    }), q = d(() => e(h).showSearchField && e(f).trim().length > 0 && e(E).length === 0);
    function W() {
      te(y, !1);
    }
    function Q(G, A) {
      const ce = (ue) => {
        G.contains(ue.target) || A();
      };
      return document.addEventListener("click", ce, !0), { destroy() {
        document.removeEventListener("click", ce, !0);
      } };
    }
    var C = { get dealBlock() {
      return c();
    }, set dealBlock(G) {
      c(G), _();
    }, get dealBar() {
      return l();
    }, set dealBar(G) {
      l(G), _();
    }, get products() {
      return i();
    }, set products(G = []) {
      i(G), _();
    }, get onChoose() {
      return u();
    }, set onChoose(G) {
      u(G), _();
    }, get onClose() {
      return g();
    }, set onClose(G) {
      g(G), _();
    } }, L = Yb(), I = P(L), N = P(I), Y = P(N), oe = (G) => {
      var A = tr();
      ke((ce) => pt(A, ce), [() => a()(e(h).heading)]), p(G, A);
    };
    T(Y, (G) => {
      e(h).heading && G(oe);
    }), w(N), an(V(N, 2), { element: "span", class: "kaching-bundles__choose-product__close", get onclick() {
      return g();
    }, children: (G, A) => {
      var ce = Lb();
      ke(() => Ie(ce, "src", Jo)), p(G, ce);
    }, $$slots: { default: !0 } }), w(I);
    var j = V(I, 2), v = (G) => {
      var A = Hb(), ce = P(A), ue = P(ce), H = V(ue, 2);
      Da(H), w(ce);
      var ee = V(ce, 2), ve = P(ee);
      ve.__click = [jb, y];
      var D = P(ve), R = V(D);
      w(ve);
      var de = V(ve, 2), pe = (ne) => {
        var J = Wb();
        Lt(J, 21, () => e(z), (K) => K.value, (K, ae) => {
          var xe = Qb();
          xe.__click = [Rb, S, ae, y];
          var fe = P(xe), we = P(fe, !0);
          w(fe);
          var ge = V(fe, 2), U = (X) => {
            var se = Nb();
            ke(() => Ie(se, "src", "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M16.6663%205L7.49967%2014.1667L3.33301%2010'%20stroke='%23344054'%20stroke-width='1.66667'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e")), p(X, se);
          };
          T(ge, (X) => {
            e(S) === e(ae).value && X(U);
          }), w(xe), ke(() => pt(we, e(ae).label)), p(K, xe);
        }), w(J), p(ne, J);
      };
      T(de, (ne) => {
        e(y) && ne(pe);
      }), w(ee), Mo(ee, (ne, J) => Q == null ? void 0 : Q(ne, J), () => W), w(A), ke((ne, J, K) => {
        Ie(ue, "src", "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M17.5%2017.5L13.875%2013.875M15.8333%209.16667C15.8333%2012.8486%2012.8486%2015.8333%209.16667%2015.8333C5.48477%2015.8333%202.5%2012.8486%202.5%209.16667C2.5%205.48477%205.48477%202.5%209.16667%202.5C12.8486%202.5%2015.8333%205.48477%2015.8333%209.16667Z'%20stroke='%23717680'%20stroke-width='1.66667'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e"), Ie(H, "aria-label", ne), Ie(H, "placeholder", J), Ie(D, "src", "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M14.1667%203.33337V16.6667M14.1667%2016.6667L10.8333%2013.3334M14.1667%2016.6667L17.5%2013.3334M5.83333%2016.6667V3.33337M5.83333%203.33337L2.5%206.66671M5.83333%203.33337L9.16667%206.66671'%20stroke='%23414651'%20stroke-width='1.67'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e"), pt(R, ` ${K != null ? K : ""}`);
      }, [() => a()("system.search"), () => a()("system.search"), () => a()("system.sort_by")]), Hh(H, () => e(f), (ne) => te(f, ne)), p(G, A);
    };
    T(j, (G) => {
      e(h).showSearchField && G(v);
    });
    var B = V(j, 2), Z = P(B), F = (G) => {
      var A = Jb(), ce = P(A), ue = (ee) => {
        var ve = Zb(), D = _e(ve), R = P(D);
        w(D);
        var de = V(D, 2), pe = P(de, !0);
        w(de);
        var ne = V(de, 2), J = P(ne, !0);
        w(ne);
        var K = V(ne, 2);
        K.__click = [Ub, f];
        var ae = P(K, !0);
        w(K), ke((xe, fe, we) => {
          Ie(R, "src", "data:image/svg+xml,%3csvg%20width='56'%20height='56'%20viewBox='0%200%2056%2056'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20x='4'%20y='4'%20width='48'%20height='48'%20rx='24'%20fill='%23F2F4F7'/%3e%3crect%20x='4'%20y='4'%20width='48'%20height='48'%20rx='24'%20stroke='%23F9FAFB'%20stroke-width='8'/%3e%3cpath%20d='M37%2037L32.65%2032.65M35%2027C35%2031.4183%2031.4183%2035%2027%2035C22.5817%2035%2019%2031.4183%2019%2027C19%2022.5817%2022.5817%2019%2027%2019C31.4183%2019%2035%2022.5817%2035%2027Z'%20stroke='%23475467'%20stroke-width='1.66667'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e"), pt(pe, xe), pt(J, fe), pt(ae, we);
        }, [() => a()("system.no_results_found"), () => a()("system.no_results_description"), () => a()("system.clear_search")]), p(ee, ve);
      }, H = (ee) => {
        var ve = tr();
        ke((D) => pt(ve, D), [() => a()("system.no_products_available")]), p(ee, ve);
      };
      T(ce, (ee) => {
        e(q) ? ee(ue) : ee(H, !1);
      }), w(A), p(G, A);
    }, O = (G) => {
      var A = $e();
      Lt(_e(A), 17, () => e(E), (ce) => ce.id, (ce, ue) => {
        Ud(ce, { get dealBlock() {
          return c();
        }, get dealBar() {
          return l();
        }, get product() {
          return e(ue);
        }, get onChoose() {
          return u();
        } });
      }), p(G, A);
    };
    T(Z, (G) => {
      e(E).length === 0 ? G(F) : G(O, !1);
    }), w(B), w(L), ke(() => Nt(L, e(b))), p(n, L);
    var ie = rt(C);
    return o(), ie;
  }
  Wn(["click"]), Ye(Yo, { dealBlock: {}, dealBar: {}, products: {}, onChoose: {}, onClose: {} }, [], [], !0);
  const fa = { enabled: !1, satisfied: !0, missingCount: 0, alertText: null };
  function Ko(n, t) {
    return { enabled: n.requiresItemSelection, satisfied: n.allItemsSelected, missingCount: n.missingItemsCount, alertText: t };
  }
  const Xo = "system.personalisation_required_alert";
  function Zd({ required: n, itemCount: t, filledCount: r }) {
    if (!n) return fa;
    const a = Math.max(t, 1);
    return { enabled: !0, satisfied: r >= a, missingCount: Math.max(0, a - r), alertText: Xo };
  }
  const Jd = "personalisationRule", Gs = () => {
    const n = { reportedRule: Kr(fa), failing: Kr(!1) };
    return Ma(Jd, n), n;
  }, Yd = "requireSelectionError", Os = () => {
    const n = Kr(!1);
    return Ma(Yd, n), n;
  }, Bi = () => {
    const n = Ia(Yd);
    if (!n) throw new Error("getRequireSelectionError must be called within a component tree that has setupRequireSelectionError initialized");
    return n;
  };
  var Kb = M('<div class="kaching-bundles"><!></div>');
  function Kd(n, t) {
    var r;
    nt(t, !0);
    const a = k(t, "config", 7), s = k(t, "dealBlock", 7), o = k(t, "dealBar", 7), c = k(t, "products", 23, () => []), l = k(t, "mediaImages", 7), i = k(t, "translations", 7), u = d(() => Sr(s(), a().brandColors)), g = d(() => Sr(o(), a().brandColors)), { setConfig: x } = mi(a());
    Gs(), Os();
    const { setMoneyFormat: h } = Yi(a().moneyFormat), { setTranslations: b } = Si(i()), { setMediaImages: f } = Vl(l()), { setSwatchSettings: y } = Dl({ swatchOptions: e(u).swatchOptions || [], swatchSize: e(u).swatchSize, swatchShape: e(u).swatchShape, showSelectedSwatchName: (r = e(u).showSelectedSwatchName) != null && r, pillStyle: ba(e(u)) });
    tt(() => {
      x(a());
    }), tt(() => {
      h(a().moneyFormat, !!e(u).showPricesWithoutDecimals);
    }), tt(() => {
      b(i());
    }), tt(() => {
      f(l());
    }), tt(() => {
      var S;
      y({ swatchOptions: e(u).swatchOptions || [], swatchSize: e(u).swatchSize, swatchShape: e(u).swatchShape, showSelectedSwatchName: (S = e(u).showSelectedSwatchName) != null && S, pillStyle: ba(e(u)) });
    });
    var m = { get config() {
      return a();
    }, set config(S) {
      a(S), _();
    }, get dealBlock() {
      return s();
    }, set dealBlock(S) {
      s(S), _();
    }, get dealBar() {
      return o();
    }, set dealBar(S) {
      o(S), _();
    }, get products() {
      return c();
    }, set products(S = []) {
      c(S), _();
    }, get mediaImages() {
      return l();
    }, set mediaImages(S) {
      l(S), _();
    }, get translations() {
      return i();
    }, set translations(S) {
      i(S), _();
    } }, z = Kb();
    return Yo(P(z), { get dealBlock() {
      return e(u);
    }, get dealBar() {
      return e(g);
    }, get products() {
      return c();
    }, onChoose: () => {
    }, onClose: () => {
    } }), w(z), p(n, z), rt(m);
  }
  customElements.define("kaching-bundles-choose-product", Ye(Kd, { config: { attribute: "config", type: "Object" }, dealBlock: { attribute: "deal-block", type: "Object" }, dealBar: { attribute: "deal-bar", type: "Object" }, translations: { attribute: "translations", type: "Object" }, products: { attribute: "products", type: "Array" }, mediaImages: { attribute: "media-images", type: "Array" } }, [], [], !1, (n) => xi(class extends n {
    constructor() {
      super(), zn(this, "component"), this.component = this;
    }
  }, n))), Vi = !0;
  var Xb = Ln('<svg width="102" height="60" viewBox="0 0 102 60" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="47.9" cy="23.5" rx="47.9" ry="23.5" transform="matrix(.9929 .11897 -.14278 .98975 6.7 2)" fill="currentColor"></ellipse><ellipse cx="47.9" cy="23.5" rx="47.9" ry="23.5" transform="matrix(.9929 .11897 -.14278 .98975 6.7 2)" fill="#000" fill-opacity=".3"></ellipse><mask id="a" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="3" y="5" width="96" height="48"><ellipse cx="47.9" cy="23.5" rx="47.9" ry="23.5" transform="matrix(.9929 .11897 -.14278 .98975 6.7 0)" fill="currentColor"></ellipse></mask><g mask="url(#a)"><ellipse cx="47.9" cy="23.5" rx="47.9" ry="23.5" transform="matrix(.9929 .11897 -.14278 .98975 6.7 0)" fill="currentColor"></ellipse></g><path class="most-popular-text" d="M28 15.4 25.4 24a.3.3 0 0 1 0 .1.2.2 0 0 1-.2.1c-.4.1-.7 0-.8-.4a1007.3 1007.3 0 0 1-3.9-9.2l-.8 7.6a.5.5 0 0 0 0 .2l.6.8a.7.7 0 0 1 0 .1.2.2 0 0 1 0 .1c0 .5-1.7.1-2 0-1 0 .1-1 .2-1.4l1.1-9c0-.4-.1-.7-.5-1a.4.4 0 0 1-.1-.2v-.2a.2.2 0 0 1 .1 0 15.2 15.2 0 0 1 3.1.2h.1c.1 0 0 0 0 .1.3.5-.5.7-.3 1.2a1361.6 1361.6 0 0 1 3.2 8.1l2.3-7.3a.7.7 0 0 0-.1-.6c-.3-.4-1-1 .1-1l2.7.4c.2 0 .3.2.2.4a.4.4 0 0 1-.1.2c-.3.3-.5.5-.4 1a771.7 771.7 0 0 0 2.5 10c.5.5.7 1-.3.8l-2.2-.3c-.5 0-.5-.4-.1-1a.7.7 0 0 0 .1-.6l-1.6-7.6c0-.2-.1-.2-.1 0zm24 4.7.1 4.5c0 1 .6 1.5 1.6 1.5.3 0 .5-.2.6-.5.1-.4.3-.5.5-.3h.1v.1c.1 1.1-.4 2-1.5 2-2.3.4-3.2-1.2-3.3-3.3l-.2-4.1c0-.4-.2-.5-.6-.5-.5 0-.8-.1-.7-.7a.2.2 0 0 1 .2-.1c1.3.2 2-.3 2-1.6a.2.2 0 0 1 .2-.1c1.1-.5.9 1.3.9 1.9a.1.1 0 0 0 .1.1l2.2.3.2.1c.1.3.1.5-.1.7a.2.2 0 0 1-.1 0 .4.4 0 0 1-.1 0l-2-.1a.1.1 0 0 0-.1 0zm-11.6 4.6c-.7.8-1.8 1.2-3 1.1-1.1 0-2.3-.5-3.3-1.4A5.7 5.7 0 0 1 33 23a5 5 0 0 1-.6-1.7 4 4 0 0 1 .1-1.7c.1-.5.4-1 .8-1.4.7-.7 1.7-1.2 2.9-1.1 1.2 0 2.4.6 3.3 1.4.5.4.9 1 1.2 1.5.3.5.5 1.1.5 1.7a4 4 0 0 1 0 1.6c-.2.6-.5 1-.8 1.4zm-2.4.4c.3 0 .5-.3.7-.5l.5-1v-1.4a6.4 6.4 0 0 0-.3-1.4 6.4 6.4 0 0 0-.6-1.4 4.7 4.7 0 0 0-.8-1 2.6 2.6 0 0 0-1-.6 1.5 1.5 0 0 0-.9 0c-.3 0-.5.3-.7.5l-.4 1a4.7 4.7 0 0 0 0 1.4 6.4 6.4 0 0 0 1.7 3.8c.3.3.6.5 1 .6.2 0 .5.1.8 0zm8-6c-1-.8-2.4-.4-2.3 1 0 .4.3.8.7 1l3 1.2c1.1.5 2.2 2.5 1.1 3.6-1.6 1.8-5.6.6-6.8-1.3-.2-.4-.1-.8.4-1 1.2-.5 1.5 1.5 2.3 2 1 .8 3 .6 2.4-1.1-.3-1-3.2-1.8-3.8-2.2-1.9-1.2-1.8-4 .8-4.3 1.6-.1 4.5.6 4.7 2.6a.3.3 0 0 1 0 .3c-1.1 1.3-1.9-1.3-2.5-1.8zM28.3 34.9c0 1.4 0 2 .8 3 .2.2.2.4 0 .6a.3.3 0 0 1-.2 0l-3.8-.3a.4.4 0 0 1-.3 0c-.3-.4-.3-.7 0-1a1 1 0 0 0 .4-.8L25 28c0-.4-.3-.9-.8-1.4a.3.3 0 0 1 0-.1.2.2 0 0 1 0-.1c0-.3.2-.4.6-.3 3.4.2 9.4.1 9.7 4.8.3 3.8-3 4.1-6 3.9zm-.2-6.7c0 1.4 0 3 .2 4.6 0 .3.2.5.5.6 3.4 1 2.5-3.2 1.6-4.6-.3-.5-.8-.9-1.5-1.1-.5-.2-.8 0-.8.5zM59.5 41c-1.7 1.3-4.3.4-5.2-1.4-1-1.8 0-4.1-1.3-5.8a.4.4 0 0 1 0-.2c0-.6.4-.5.8-.5a19.9 19.9 0 0 1 2.5 0 .4.4 0 0 1 .4.3l.2 5.3c0 .8.3 1.8 1.1 1.8 1.7.2 1-4.2 1-5.3a.5.5 0 0 0-.2-.2l-.5-.8c-.3-.3-.2-.5.3-.6h2.9c.3 0 .4 0 .4.4l.3 6c0 1.6 1.4 1.6 1.3-.2l-.3-7c0-.8-.3-1.2-.8-1.8a.3.3 0 0 1 0-.2.3.3 0 0 1 0-.2.3.3 0 0 1 .2 0l2.8-1.2c.5-.2.8 0 .8.6l.5 10.4c0 .5.2.8.6 1.2.3.4.4 1-.4.8-.9 0-3.1 0-3.9-.4a.4.4 0 0 0-.2 0c-.9 0-2.7.1-3.1-1a.1.1 0 0 0-.2 0zm-16.4-3c-.5 1-1.5 1.6-2.7 1.8-1.2.2-2.5 0-3.6-.7a5.7 5.7 0 0 1-1.5-1.2 5 5 0 0 1-.9-1.6 4.2 4.2 0 0 1-.2-1.7 3.5 3.5 0 0 1 .5-1.6c.5-.9 1.5-1.5 2.7-1.7 1.2-.2 2.5 0 3.6.7a5.7 5.7 0 0 1 1.4 1.2c.5.5.8 1 1 1.6.2.5.2 1.1.2 1.7a3.5 3.5 0 0 1-.5 1.5zm-3.3 1c.2 0 .3-.1.4-.4l.3-.8v-1.3a8.8 8.8 0 0 0-.3-1.3 8.8 8.8 0 0 0-.5-1.3 5.9 5.9 0 0 0-.6-1.1l-.6-.6c-.2-.2-.4-.2-.6-.2-.2 0-.3.2-.4.4l-.3 1v1.1a8.8 8.8 0 0 0 1.4 3.8l.6.6c.2.1.4.2.6.1z" fill="#FEFDFD"></path><path class="most-popular-text" d="M46.9 32.7a3 3 0 0 1 2.8-.3c2.5.8 3.6 2.5 3.5 5-.2 2.9-3.2 4.2-5.5 2.9-.2-.1-.2 0-.2 0 .1 1-.2 2.2.7 3 .3.2.4.5.1.7a.3.3 0 0 1-.2.1 401 401 0 0 0-3.5-.3c-.4 0-.6-.3-.7-.6a.3.3 0 0 1 0-.1.5.5 0 0 1 .1-.1l.5-.7a.4.4 0 0 0 0-.2l-.2-7.3c0-.6-1.1-.9-.9-1.6a.3.3 0 0 1 .2-.2l2.6-1a.2.2 0 0 1 .2 0c.2.1.4.4.4.7zM49 40c2.2 0 .5-5.5-.1-6.4-.7-.8-1.5-.7-1.7.4v3.4c.2.9.6 2.6 1.8 2.6zm24.5 2.7c-2.7 1.4-5.7-1-6.1-3.7-.7-3.5 2.8-5.8 5.8-3.8a.1.1 0 0 0 .1 0c.3-.7 2.3 0 2.9.2.4 0 .6.3.5.7a.3.3 0 0 1 0 .1.3.3 0 0 1-.1 0c-.4.4-.6.8-.6 1.2 0 2.3.2 3.7.2 4.2s1 1.2.7 1.7a.2.2 0 0 1-.1 0 .3.3 0 0 1-.2.1l-2.6-.3a.3.3 0 0 1-.2 0l-.2-.4a.1.1 0 0 0-.1 0zm-.4-5.2c-.2-1.8-2.7-3.4-2.8-.7-.1 1.5.3 4.6 1.9 5.5a.4.4 0 0 0 .2 0c1.4-.3.8-3.5.7-4.8zM80.5 36.5c.3-.3.5-.7 1-.9 3.8-1.6 3.6 4.9.9 2.9-.5-.4-.5-1.7-1.2-1.5a.3.3 0 0 0-.1 0 .3.3 0 0 0 0 .2c-.4.7-.4 4.6.1 5.2.2.3 1.5 1.2.2 1.2a52 52 0 0 1-3.5-.3c-.3 0-.5-.2-.5-.5a.4.4 0 0 1 0-.2c.4-.4.6-.7.6-1.2l-.2-3.5a.4.4 0 0 0 0-.2l-.9-1c-.2-.2 0-.4.3-.6l2.6-1c.3 0 .5 0 .5.4v1h.2z" fill="#FEFDFD"></path><path class="most-popular-text" fill-rule="evenodd" clip-rule="evenodd" d="m82.2 24.2-.7-6.2-.7 6.2-2.7-2.1 2 2.7-6.1.7 6.2.7L78 29l2.8-2.1.7 6.1.7-6.1L85 29l-2.2-2.8 6.2-.7-6.1-.7 2-2.7-2.7 2.1z" fill="#fff"></path><path class="most-popular-text" d="M45 4v1a2 2 0 0 0 2 2h1-1a2 2 0 0 0-2 2v1-1a2 2 0 0 0-2-2h-1 1a2 2 0 0 0 2-2V4zm12 41v1a2 2 0 0 0 2 2h1-1a2 2 0 0 0-2 2v1-1a2 2 0 0 0-2-2h-1 1a2 2 0 0 0 2-2v-1zM13 22v3a4 4 0 0 0 4 4h3-3a4 4 0 0 0-4 4v3-3a4 4 0 0 0-4-4H6h3a4 4 0 0 0 4-4v-3zM67 4v3a4 4 0 0 0 4 4h3-3a4 4 0 0 0-4 4v3-3a4 4 0 0 0-4-4h-3 3a4 4 0 0 0 4-4V4z" fill="#fff"></path></svg>');
  function Xd(n) {
    p(n, Xb());
  }
  Ye(Xd, {}, [], [], !0);
  const eg = (n) => {
    const t = n.badgeStyle || "simple", r = n.badgeText || "", a = { type: "dealBar", dealBarId: n.id }, s = { id: `legacy-${n.id}`, attachedTo: a, text: r, colors: null };
    return t === "most-popular" ? { ...s, badgeType: "most-popular", size: 102 } : t === "custom" ? n.badgeImageGID ? { ...s, badgeType: "custom", imageGID: n.badgeImageGID, size: 56 } : null : r ? { ...s, badgeType: "simple", textSize: 12 } : null;
  }, Ol = (n, t) => {
    if (n.blockLayout !== "vertical") return [];
    const r = Fs(n);
    if (r.length > 0) return r.filter((s) => s.attachedTo.type === "dealBar" && s.attachedTo.dealBarId === t.id);
    if (n.badgesEnabled === !1) return [];
    const a = eg(t);
    return a ? [a] : [];
  }, ef = (n, t) => n.blockLayout !== "vertical" ? [] : Fs(n).filter((r) => r.attachedTo.type === t), Fs = (n) => n.badgesEnabled === !1 ? [] : n.badges || [], Ka = (n, t, r) => ({ ...n, text: r(t(n.text)) }), tf = (n) => {
    const t = n.filter((r) => r.badgeType === "border").map((r) => r.thickness);
    return t.length === 0 ? 22 : Math.max(...t);
  }, nf = (n) => {
    const t = n.filter((r) => r.badgeType === "border").filter((r) => r.position === "all").map((r) => {
      var a;
      return (a = r.gap) != null ? a : 0;
    });
    return t.length === 0 ? 0 : Math.max(...t);
  };
  let Fl = null;
  const tg = (n, t) => typeof document == "undefined" ? 0 : (Fl || (Fl = document.createElement("canvas").getContext("2d")), Fl ? (Fl.font = `bold ${t}px sans-serif`, Fl.measureText(n).width + 0.5 * n.length) : 0), rf = (n) => {
    const t = n.flatMap((r) => r.badgeType !== "border" || r.position !== "left" && r.position !== "right" ? [] : [tg(r.text, r.textSize) + 24]);
    return t.length === 0 ? 0 : Math.max(...t);
  }, Xa = (n) => ({ positions: new Set(n.flatMap((t) => t.badgeType === "border" ? [t.position] : [])), thickness: tf(n), gap: nf(n), sideLength: rf(n) });
  var af = Ln('<animate attributeName="startOffset" repeatCount="indefinite"></animate>'), lf = Ln("<textPath><!> </textPath>"), sf = Ln("<!><!>", 1), of = Ln('<svg class="kaching-bundles__badge-border__curve"><path fill="none"></path><text text-anchor="middle"></text></svg>'), cf = M('<span class="kaching-bundles__badge-border__side kaching-bundles__badge-border__side--top"><!></span>'), uf = M('<div class="kaching-bundles__badge-border kaching-bundles__badge-border--all"><div class="kaching-bundles__badge-border__band"><span></span></div> <!></div>'), df = M('<div><span class="kaching-bundles__badge-border__text"><!></span></div>');
  function ng(n, t) {
    const r = (function() {
      var v, B, Z;
      if (vt && Tt && Tt.nodeType === 8 && ((v = Tt.textContent) != null && v.startsWith("$"))) {
        const F = Tt.textContent.substring(1);
        return Tr(), F;
      }
      return (Z = (B = window.__svelte) != null ? B : window.__svelte = {}).uid != null || (Z.uid = 1), "c" + window.__svelte.uid++;
    })();
    nt(t, !0);
    const a = k(t, "badge", 7), s = typeof window != "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, o = d(() => Pd(a().colors)), c = d(() => {
      var v;
      return `--badge-border-thickness: ${a().thickness}px; --badge-text-size: ${a().textSize}px; --badge-ring-outer: ${a().thickness + ((v = a().gap) != null ? v : 0)}px;`;
    });
    let l = Ge(0), i = Ge(0);
    const u = d(() => a().position === "left" || a().position === "right"), g = d(() => {
      const v = Math.max(6, a().thickness - 6), B = e(u) ? e(i) : e(l), Z = Math.max(1, a().text.trim().length), F = B > 0 ? (B - 16) / (0.62 * Z) : 1 / 0;
      return Math.max(6, Math.min(a().textSize, v, F));
    }), x = d(() => `--badge-border-thickness: ${a().thickness}px; --badge-text-size: ${e(g)}px;`);
    let h = Ge(void 0), b = Ge(ut({ count: 0, slot: 0, pathLength: 0 })), f = Ge(void 0), y = Ge(0), m = Ge(0);
    const z = d(() => Math.max(6, Math.min(a().textSize, a().thickness - 6))), S = d(() => 0.32 * e(z)), $ = d(() => 0.4 * e(z) + a().spacing), E = d(() => a().delimiter || ""), q = d(() => (tg(a().text.trim(), e(z)) || a().text.trim().length * e(z) * 0.7) + (e(E) ? e(z) : 0) + 2 * e($));
    tt(() => {
      if (e(W), e(q), !e(h)) return;
      const v = e(h).getTotalLength() / 2;
      if (v <= 0 || e(q) <= 0) return;
      const B = Math.max(1, Math.floor(v / e(q)));
      te(b, { count: B, slot: v / B, pathLength: v }, !0);
    });
    const W = d(() => {
      if (!e(f) || !e(y) || !e(m)) return "";
      const v = getComputedStyle(e(f)), B = parseFloat(v.getPropertyValue("--bar-border-radius")) || 8, Z = parseFloat(v.getPropertyValue("--badge-border-gap")) || 0, F = a().thickness / 2 + e(S), O = e(y) - F, ie = e(m) - F, G = Math.min(B + Z + F, Math.max(0, Math.min(O - F, ie - F) / 2)), A = ["H " + (O - G), `A ${G} ${G} 0 0 1 ${O} ${F + G}`, "V " + (ie - G), `A ${G} ${G} 0 0 1 ${O - G} ${ie}`, `H ${F + G}`, `A ${G} ${G} 0 0 1 ${F} ${ie - G}`, `V ${F + G}`, `A ${G} ${G} 0 0 1 ${F + G} ${F}`].join(" ");
      return `M ${F + G} ${F} ${A} ${A} Z`;
    }), Q = `kaching-badge-ring-${r}`, C = d(() => a().repeatText && a().animated && a().spinSpeed > 0 && !s && e(b).pathLength > 0), L = d(() => e(C) ? Math.max(2, e(b).pathLength / Math.max(1, a().spinSpeed)) : 0);
    var I = { get badge() {
      return a();
    }, set badge(v) {
      a(v), _();
    } }, N = $e(), Y = _e(N), oe = (v) => {
      var B = uf(), Z = V(P(B), 2), F = (ie) => {
        var G = $e();
        it(_e(G), () => e(W), (A) => {
          var ce = $e(), ue = _e(ce), H = (ee) => {
            var ve = of();
            {
              const de = (pe, ne = ia, J = ia) => {
                var K = lf(), ae = P(K), xe = (we) => {
                  var ge = af();
                  ke(() => {
                    var U;
                    Ie(ge, "from", a().spinDirection === "clockwise" ? ne() : ne() + e(b).pathLength), Ie(ge, "to", a().spinDirection === "clockwise" ? ne() + e(b).pathLength : ne()), Ie(ge, "dur", `${(U = e(L)) != null ? U : ""}s`);
                  }), p(we, ge);
                };
                T(ae, (we) => {
                  e(C) && we(xe);
                });
                var fe = V(ae, 1, !0);
                w(K), ke(() => {
                  Ie(K, "href", `#${Q}`), Ie(K, "startOffset", ne()), pt(fe, J());
                }), p(pe, K);
              };
              var D = P(ve);
              Wi(D, (pe) => te(h, pe), () => e(h));
              var R = V(D);
              Lt(R, 21, () => ({ length: e(b).count }), Yr, (pe, ne, J) => {
                var K = sf(), ae = _e(K);
                de(ae, () => J * e(b).slot + e(b).slot / 2, () => a().text);
                var xe = V(ae), fe = (we) => {
                  de(we, () => J * e(b).slot + e(b).slot, () => e(E));
                };
                T(xe, (we) => {
                  e(E) && we(fe);
                }), p(pe, K);
              }), w(R), w(ve), ke(() => {
                Ie(D, "id", Q), Ie(D, "d", e(W));
              });
            }
            ke(() => {
              var de, pe;
              return Ie(ve, "viewBox", `0 0 ${(de = e(y)) != null ? de : ""} ${(pe = e(m)) != null ? pe : ""}`);
            }), p(ee, ve);
          };
          T(ue, (ee) => {
            e(W) && ee(H);
          }), p(A, ce);
        }), p(ie, G);
      }, O = (ie) => {
        var G = cf();
        Ee(P(G), () => a().text), w(G), p(ie, G);
      };
      T(Z, (ie) => {
        a().repeatText && a().text.trim() ? ie(F) : ie(O, !1);
      }), w(B), Wi(B, (ie) => te(f, ie), () => e(f)), ke(() => {
        var ie, G;
        return Nt(B, `${(ie = e(o)) != null ? ie : ""} ${(G = e(c)) != null ? G : ""}`);
      }), xs(B, "clientWidth", (ie) => te(y, ie)), xs(B, "clientHeight", (ie) => te(m, ie)), p(v, B);
    }, j = (v) => {
      var B = df(), Z = P(B);
      Ee(P(Z), () => a().text), w(Z), w(B), ke(() => {
        var F, O, ie;
        Rt(B, 1, `kaching-bundles__badge-border kaching-bundles__badge-border--${(F = a().position) != null ? F : ""}`), Nt(B, `${(O = e(o)) != null ? O : ""} ${(ie = e(x)) != null ? ie : ""}`);
      }), xs(B, "clientWidth", (F) => te(l, F)), xs(B, "clientHeight", (F) => te(i, F)), p(v, B);
    };
    return T(Y, (v) => {
      a().position === "all" ? v(oe) : v(j, !1);
    }), p(n, N), rt(I);
  }
  Ye(ng, { badge: {} }, [], [], !0);
  var gf = M('<div class="kaching-bundles__bar-most-popular kaching-bundles__bar-most-popular--custom"><img class="kaching-bundles__bar-most-popular__custom-image"/></div>'), hf = M('<div class="kaching-bundles__bar-most-popular kaching-bundles__bar-most-popular--fancy"><!></div>'), pf = M('<div class="kaching-bundles__bar-most-popular__content"><!></div>'), bf = M('<div class="kaching-bundles__bar-most-popular kaching-bundles__bar-most-popular--simple"><!></div>');
  function Va(n, t) {
    nt(t, !0);
    const [r, a] = _t(), s = k(t, "badge", 7), o = k(t, "blockLayout", 7), c = jn(), l = d(() => s().badgeType === "custom" ? De(c, "$getMediaImageUrl", r)(s().imageGID) : void 0), i = d(() => o() === "vertical"), u = d(() => {
      switch (s().badgeType) {
        case "most-popular":
        case "border":
          return !0;
        case "simple":
          return !!s().text;
        case "custom":
          return !!e(l);
      }
    }), g = d(() => e(i) && e(u)), x = d(() => Pd(s().colors)), h = d(() => s().badgeType === "simple" ? `--badge-text-size: ${s().textSize}px;` : ""), b = d(() => s().badgeType === "most-popular" || s().badgeType === "custom" ? `--badge-size: ${s().size}px;` : "");
    var f = { get badge() {
      return s();
    }, set badge($) {
      s($), _();
    }, get blockLayout() {
      return o();
    }, set blockLayout($) {
      o($), _();
    } }, y = $e(), m = _e(y), z = ($) => {
      var E = $e(), q = _e(E), W = (C) => {
        ng(C, { get badge() {
          return s();
        } });
      }, Q = (C) => {
        var L = $e(), I = _e(L), N = (oe) => {
          var j = gf(), v = P(j);
          w(j), ke(() => {
            Nt(j, e(b)), Ie(v, "alt", s().text || "Badge"), Ie(v, "src", e(l));
          }), p(oe, j);
        }, Y = (oe) => {
          var j = $e(), v = _e(j), B = (F) => {
            var O = hf();
            Xd(P(O)), w(O), ke(() => {
              var ie, G;
              return Nt(O, `${(ie = e(x)) != null ? ie : ""} ${(G = e(b)) != null ? G : ""}`);
            }), p(F, O);
          }, Z = (F) => {
            var O = bf();
            it(P(O), () => s().text, (ie) => {
              var G = pf();
              Ee(P(G), () => s().text), w(G), p(ie, G);
            }), w(O), ke(() => {
              var ie, G;
              return Nt(O, `${(ie = e(x)) != null ? ie : ""} ${(G = e(h)) != null ? G : ""}`);
            }), p(F, O);
          };
          T(v, (F) => {
            s().badgeType === "most-popular" ? F(B) : F(Z, !1);
          }, !0), p(oe, j);
        };
        T(I, (oe) => {
          s().badgeType === "custom" && e(l) ? oe(N) : oe(Y, !1);
        }, !0), p(C, L);
      };
      T(q, (C) => {
        s().badgeType === "border" ? C(W) : C(Q, !1);
      }), p($, E);
    };
    T(m, ($) => {
      e(g) && $(z);
    }), p(n, y);
    var S = rt(f);
    return a(), S;
  }
  function Ci(n, t) {
    nt(t, !0);
    let r = k(t, "element", 7, "label"), a = k(t, "for", 7, void 0), s = k(t, "soldOut", 7, !1), o = k(t, "borderHost", 7), c = k(t, "children", 7);
    var l = { get element() {
      return r();
    }, set element(u = "label") {
      r(u), _();
    }, get for() {
      return a();
    }, set for(u = void 0) {
      a(u), _();
    }, get soldOut() {
      return s();
    }, set soldOut(u = !1) {
      s(u), _();
    }, get borderHost() {
      return o();
    }, set borderHost(u) {
      o(u), _();
    }, get children() {
      return c();
    }, set children(u) {
      c(u), _();
    } }, i = $e();
    return qu(_e(i), r, 0, (u, g) => {
      Nu(u, (h, b) => ({ for: a(), class: "kaching-bundles__bar-container", style: "", [Ni]: h, [Qi]: b }), [() => ({ "kaching-bundles__bar-container--sold-out": s(), "kaching-bundles__bar-container--badge-border-all": o().positions.has("all"), "kaching-bundles__bar-container--badge-border-top": o().positions.has("top"), "kaching-bundles__bar-container--badge-border-bottom": o().positions.has("bottom"), "kaching-bundles__bar-container--badge-border-left": o().positions.has("left"), "kaching-bundles__bar-container--badge-border-right": o().positions.has("right") }), () => {
        var h, b;
        return { "--badge-border-thickness": `${(h = o().thickness) != null ? h : ""}px`, "--badge-border-gap": `${(b = o().gap) != null ? b : ""}px`, "--badge-border-gap-border": o().gap ? "1px solid var(--bar-border-color, rgba(0, 0, 0, 0.3))" : "none", "--badge-border-min-length": o().sideLength ? `${o().sideLength}px` : void 0 };
      }]);
      var x = $e();
      ks(_e(x), c), p(g, x);
    }), p(n, i), rt(l);
  }
  function El(n) {
    return n.reduce((t, r) => r.includeInCompareAt ? t + r.fullPrice : t, 0);
  }
  function Ll(n) {
    return n.map((t) => ({ fullPrice: t.fullPrice * t.quantity, includeInCompareAt: t.includeInCompareAt }));
  }
  function ec(n, t, r) {
    return n ? t : r;
  }
  function jl(n, t, r, a, s) {
    return n.includeUpsellsInDealBarPrice ? a.filter(({ id: o }) => {
      var c;
      return r || !((c = t.upsells.find((l) => l.id === o)) != null && c.visibleOnlyWhenDealBarSelected);
    }).reduce((o, c) => ({ discountedPrice: o.discountedPrice + c.discountedPrice, compareAtPrice: o.compareAtPrice + c.fullPrice }), s) : s;
  }
  Ye(Va, { badge: {}, blockLayout: {} }, [], [], !0), Ye(Ci, { element: {}, for: {}, soldOut: {}, borderHost: {}, children: {} }, [], [], !0);
  const Ii = (n, t, r) => {
    var a, s;
    const o = (s = (a = t.variantGIDs) == null ? void 0 : a.map(Xt)) != null ? s : null;
    return n.variants.filter((c) => (r || c.availableForSale) && (!o || o.includes(c.id)));
  }, Es = (n, t) => n.unlockAtBarOnly ? t === n.unlockAtBar : t >= n.unlockAtBar, tc = (n, t) => !!n.applyOnlyForSubscriptions && !t;
  function Rl(n, t, r, a, s, o) {
    const { progressiveGiftsEnabled: c, progressiveGifts: l, useProductCompareAtPrice: i } = n;
    if (!c || !l) return [];
    const u = l.includeInCompareAt === !0, g = l.layout !== "deal-bar" || o ? s : [];
    return ((x, h, b) => x.filter((f) => Es(f, h) && !tc(f, b)))(l.gifts, t, a).flatMap((x) => {
      const h = g.find((y) => y.id === x.id);
      if (h)
        return [{ fullPrice: h.variants.reduce((y, { variant: m, quantity: z }) => y + rg(m, i) * z, 0), includeInCompareAt: u }];
      const b = (function(y, m) {
        if (y.giftType !== "product" || !y.productGID) return;
        const z = Xt(y.productGID), S = m.find(($) => $.id === z);
        return S != null && S.availableForSale ? S : void 0;
      })(x, r), f = b ? Ii(b, x, !1)[0] : void 0;
      return f ? [{ fullPrice: rg(f, i) * x.quantity, includeInCompareAt: u }] : [];
    });
  }
  function rg(n, t) {
    return n.compareAtPrice && t ? Math.max(n.price, n.compareAtPrice) : n.price;
  }
  const Nl = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%20100'%3e%3crect%20width='100'%20height='100'%20fill='transparent'%20/%3e%3c/svg%3e", nc = ({ dealBlock: n, imageSize: t }) => {
    const { fonts: r, colors: a, cornerRadius: s } = n;
    return Sn({ "kaching-free-gift-background-color": a.freeGiftBackground && Ne(a.freeGiftBackground), "kaching-free-gift-text-color": a.freeGiftText && Ne(a.freeGiftText), "kaching-free-gift-selected-background-color": a.freeGiftSelectedBackground && Ne(a.freeGiftSelectedBackground), "kaching-free-gift-selected-text-color": a.freeGiftSelectedText && Ne(a.freeGiftSelectedText), "kaching-free-gift-font-size": r.freeGift && r.freeGift.size + "px", "kaching-free-gift-font-weight": r.freeGift && fr(r.freeGift.style), "kaching-free-gift-font-style": r.freeGift && vr(r.freeGift.style), "kaching-free-gift-image-border-radius": (s || 0) / 2 + "px", "kaching-free-gift-image-height": t + "px" });
  }, rc = "data:image/webp;base64,UklGRoQYAABXRUJQVlA4WAoAAAAQAAAAVwEANAEAQUxQSPkFAAABBj/OtslttP9f5fcCagm1hVpF7YEJox4UKGYkeAMMGPfwDLTDZ1D2vIMIqAcB7VRSYECAAaEnwXBEmSwGHlrieL+jrjsiJgAn/5/8f/L/yf8n/w9iMzrDs9DBioEmgInM6NV1BfjS38jnJRbyl/z0anTfwYrRQgD4xYxeVQf15f0b+QwssfjtlYg8ExEHawBoId4gM3pV1dOX8AAqAJ+xRAb89pOcARg5wIrRQmAEM3p1XTXeAzefsVzIX/KTvBoBcIA10ELAMDOj366r1vXl/RuRz1gust9eicgzEXGwBtBCGD7m2avrqv19CcADFT4DS2T4TeQMeCbiYMVAC2FQkHn203XVyb563H8Glgv5S34SORsBcLBioAlAXyMz+q3qm+X9G5HPy4X89dsrkdEziIMVo0WE0IfIPHt1XfXc8mGP6jOwzH4TkTMAz0ScFTG9hORZdl31bo/Ko3rwM4DlT7Z30Cj7XA1D1zPot2o42l5BZ9WA/KlX2JshsdB9YlQOieW/woitwFY0TAjGOgRPdPd1x2BQlEurHcIoeSdS3S8gkMc/uW6hYVG9+wJUB/dr3SkYGEfeB1zlI7Y5undMVVwotvFHuk3cfSsGWoTuMxF2hQgArO5nAFIksUho+KOJvvLAZkz89KDfXxBPAfsJV2FvuAoXbLU2XIULzVW4NFyFc7bKHVdBiKvygKtwSVyVB1wF0W3iWCEft8mIFXCpW8TxQj5ukREvAKY9HDPk5y1ywwvILVfhnK1yx1bnxFTIHVfhnLgqD7gKl5qr8oCrcKm5Kp9wFXLDVZiwVW7ZatI8yxTIXeMcW6SNs1yB3HEVzomr8glX4ZK4Kh9zFS51sz4zRj7mKuSGqzBhK5gGGd7IJw2yvIFcmmOYA+dslVuuwuT/DpgRVyFgK6GmLNnDB1yFOTVDM4gPmmEYBHNqhOYQBGw1I67yAVdhRlzlHVdhTlyFoAELJpkRV3nHVmOuwpy4aq3rRnxi/mfOX/+rBa8YShsrIvxkL+ayB1Bxk5N9te+Ocgggc/UwUlade7fveX7vahFUHS37XuNxHPiUaiEddX/fXwC/PwrmfQeQ/gL4fgdIf4FHv+vp7OMPt+Ye+IPN2efwa80+nq0O/t8VHFsFPEN1cBzjJ4qB/EE+GX7araeJjLXioAeL3WqWxlHgrBZSdeWPTRqFzhqCqjt7+Ilq6r/vjP/tyjZGhtaVZClqtTaNodndsCnkkassTaLQWUNKv6vThWquWVflQClkt1pMkyiIEDhrNKlHKa7Rftwg6OSuHBjFbiVZEofOGk1QhwzrZJsEuFlV9r/i3ipDmkShs5rUUeVdbfwFNQsUbe76WyGyw9UUSRQ4azSpWka12Qeq8Ta962HFDqssjSV01mhStZZ3dZnr5oHGm7JH3V5lSKPQWaNJNTOsiR+rVjRJiV5TiOBWFtNEIgerSTWb4nrMqR0AN7vrJ4XsbldZLFHgjBZS7Sjv6rB3qjV1dFf2i1tZZWkSwllNUC0r747nJ6pN7awqu68Abq8W0yQKnDWaFEi1ssTH8hfUKqBgXXbdpyh01mhS7e/eHWemVdvai7su2i7eASh2K0mM6k7t4sWBygozo1o4WHdN7GC1IJHQGa06lmwYv/uhsgJSrVpZkrJTNkZ1vLZh/G57+wRgFajWdvNyQN0nG8bZpqgAwSzSqsUpKrvjk/SB+2TD8QShJdXyJu2MGfWF7qRgXXbDRA1vnZZd4MMBBrh1F9hBBh0dbSu3QCGyQ2M+6WEG2OmBtrKYJnHorAkTiQEri4b4RA12CrZPk8U0iQIHo0n9YNQQuOEGmHh7K1cyjSV01mhSB7bbZmQ05EDWQTRBHTlpxlgxqN02YaM5BHETJopF9aJ+K80jsNu6+UBxaVi3lNgE43ptjGLUoFZOsapd1GesmFXH25pEil9tXItIsaybHq0YK6YltzhKsQkU3+rw6nBFahTr6ujqMMVqTIp7TXT1Y8Uq0oqDTZTtnrLbTENRXCw2SJHdTyfOKGYmLUZInfx/8v/J/yf/n/xfUwBWUDggZBIAABBuAJ0BKlgBNQE+kUSdS6WjoyKjsKo4sBIJY27PfD3SSyKUjHn6I/9g+wnp1XR9XeHo4f/o+c8+z/svWv5h/PG/dj1H/tl6znpI/wG+5eif50XrR/4/0x7lbtfWHf5TxH7Mfb7NRhu8olZENf8uT5T92PZPIW8X7T682rzd4lnfXm1ebvEs7682rzd4lnfXm1ebvEs7682cCffkKj/0t06JEArP+RShHR4v2n15tXgarCFNF1ibE7/5+j/5Eo0NQ71kF8hWki+N0nFn4jermljPNs27mUeI5uTXaZCzZcqM9AZ31VHNeqhmXSx23Z8dlZD8ZLgOnx2CihtqzmhwsRfw/eimox4+fV6eEJSdr6tkyKOTLOnvmStQTaPNLcVmD06I09Zy8EdqnfHY/1ThdMVchaQQV9Czk/i57RyGMsSMid4Y5ZOoPpStMmO8jZqSCSIW4/wUhOsJe0AZ6WDNd9x5zXViysoni6q6+atjpl5A4ZI62UyqCiLbYjoKnTB7xff5zuxt3G0QiDSsrujnM51e8UgSobndmKsG7c87GZH5co4+UWdNOodvlgpKvlr7hqlF1cRHNor9k7pt9pIiAEYeVwoSNvwFplyxFu65+r+nXIwUbLR8xF9LPeZ2oTVkeqIkflO/9CzgZ7RhB6LLduY5ORVBLovgTZu3/QSKkDFShUs2FVKnB9lmICdwUzmUNmRSe0Ga6FsxyfdT/gQrVJY2mpe+QnRjhSbGOZcUpMsoVwsFkw3byx7SAunIxFL1TxePhC6fUfxCcdqHww8KiOjXdEXZJcLI7GUTe0nviV7Z/qFPWXNlIDS/JIszeV7nM8HpdPmdLEDK+MYaGUEL/wZsFblu2q1mU0SC8gaf+iYsqqUR2ld74gez3le4VQSRtOB9B/YLTsZfqcOjzW3/m6EHXNHKBFFsVFTpZmn4qMgVjJwf9P8cnItR6Fq7fOAslEO4e30AHZzsht3FP8GTJU1rAoYDv8k41Bg3f/c3i4TQIPpSjW5RcJV8JNBN1eawaXo9ZbN31YZSVQw8Ops/2bVbq9/s1Q1s9PunHUU+2ut0DDvCY/6iQ+2YthZQQ1GyDGUCpfQ3eJaANqy/p8rAbnON/3LplJEi/afXm1ebqaKUavN3iWd9ebV5u8SzvrzavN3iWd9ebV5u8SzvrzavN3iWd9ebV5u8LgAA/vvbO+3sHnP/IdkpDnbh3TvfXYAB5WzWlLuMAAKgIwAABAsU14K4XnDjt+rrb+D2R0m2FHkZuG6rmV+6YFzI/Ls2EEst1oHCIDkSkVmJwdSN9EIhanLXNhfekK1Iqx1IvcdGU5Q6TPJ89BkFWsH4P6w+AEaw8K0furvg3C+MmCPSi39Pk9u+gxEye7RHQx3e7sJBZSlSVpmGjma6gAJaYWfuB78fJroBwKlaJ0mMNd4azeh/Wa3EotpAl4KB176JCBofnI39MAuoo85WpbZ9xjxDQYsob4zBW0Iz7pbo/HiIkhee6DRpkJIr6wM5Ky5hmYHwSSvj+7kH1iIOCj6tAbabEAQCNQeVRTORaxyDAr7/GtCLaDWcs/7oXWIweUfirzVQ7ThYMPR9h8IVWCJYs5dn/dfu56GMoeSVL3vuDT8eOkQLrvbk7h5UKTxL57kgt6N+KFtV/n39fyoZGVhshZgWcPcsGXFGajPTSTOUlsZ/vewlCzkR+ALaPvm4/+MGM7HT0B28wt+z1iFe68rT2C3wDvd2pkd4kwT1ZXXhgCaP8IHGlcRLWtK0/KEVZ1ugqmbOqoEiTwSRYuEmJ28JT53qpD9rvw4bWSCRVmp6vS1i+OAvuw7ChW+RkrYvU/D24QzjPCHYio+CkhfgXvVO46aZf7HZ/APLJHJJzVT1j4OLgCKZ/+Ak1e0EKDPh4rTJsaT3s8WtTy5XH+4Ar6xg6I3WtxR+uRF26LUw4qh9rDq9Tp7vxD5TzVPNkmLExWNGgR6eVQ2GooMqhjhD639FbbGvPBA3ybzgr7n5Ci9s6Wz++LCWHCwK1Z6DT19WpGRfIsCWCkYCRTKxUtMZSIT8ucXjOXLVCOftRCEKFT4b6uZ65Ag8l6ZwGA9vBgVH4yjz3rhaTMXAVN8ZtMN+Peal4ByXEaarmBZHcjINdGAHfq/Oon/WJPDl1La0sZ/z7NnwnicGzYjOu/+E9PY1uiQDBcmka2MieoJp36IbjfvQLURbGUMf1OX6zyYoVSC8wZfYlktDUkqM9WhYE1c4nOaHYtnrCuOiEPng8J2pRFr5NeR4lIsiH6Z4wQDzOZbpOftV8uUhurbz6TTohG7rdsM3Jkpsl7NlcnTwTwO/wnsAVgCAexRRUegE8kK7ZBn9DYsKHGisummSWwi9LxZqPCQbjrkXNuWFu1L7NvVwRU/SFadxboS/0qrszn85S44QntIQB/YirAkqb9zp8cndyKm1JSLqd+B0ytCADHpsJ5tIRIRlqWiK5Z3mRpnoZ41mgopa3mx70p3vl/4dB9U/HbNxwGMVZwzqOJ1gtobOcYv4N4GE/9/PioYppduKcYUonHSe4/3qQSrq/d8AMj5fRlAEPwNdWGsNJAtAr1IMC662V61JfHP8ENdFsTmbbcZ6QaXRBgGH3IZfWJHt4aQK/pLXOPF01GqrLm+KfuiYRg9SdihgVqnSnWiOz5QJcoQdFYrwvdJTA3IDamLNiUdka/z2iBOCQPtqrUEsiyPhVyMRGkBWUEXUS8aojpuiFrHqEeODgQNvYmA4SrXVoiOOIDOC57cNsP1/N9GN0jE8bIPAwth4nEv26clftxesbpcO5CbbOPhk+4teaVMLwqEMkQ9YcYDhAn1UQm/P3PukbCh6OquvhSA8q9YvD80J2p4qMfqHujubJy+pt0+o+mrxgsrcdHWv4sSkPBRdjMUrDPZLvblU1bnNHivzRvFcaJLGb6GIGfB6O/ZKp1jWBT6xmKAeZWVJ8oOesDrGaYK0ecPFQz1Kuy5kORX5BCtS2qmcP0EA33Ytva164kYbJLPQqbkznx1MLByN1pC1Ik6afVhXF4Md0RY17gT2UjnSVYPmF/zPGsMRWvrtiSQRKgwUoxqgtEcfS49Laz2JMIExQJFfV3WrYgNICYlRLAYmV9ubjRL8xrrPJOxg49X/PpZMbndQYIsESJm+IzeXnBMrbIsdeaxHjknEDGyHgeDWKezmv60AaqcaQzwPQfmnJvj9esFQK1oEZOAhVQaNG82I3acJJ+sM/lNmSPy/iKzYyMHrpWAtqMiD/VbxffYGWdktLKJ6DnzcchVzvgkPeJ/AEYySCs/AJwxoZMCEcYNAyPbSOeIhrSZ7oiwkixKsfLQ+uMIecj3dpwHtZBxKdw3H1agydVHgrcDu2Q1YIvCW0l+YCBgLgVvKCQiJZrmECgugPITyU+7JPijpmGi92sUJDZaFi8AXbjw0XOTvpGBzk6SOQWbZRs0FTUb1nAizq0zZPFxm8JaADC02BSHVQUCf4x6YZrJ5DIRFyxt9Jv0pVBaCRRKAOO3/X/UVpzCGUfhHdRWh93s5eWczTMyYN1GHakkA3lEvMckdz9VSeaYVHWgbgR/SsKqHaFBCMqYnbGNHYulIdrf/P7sy9/cTd8B+MlqRCwfCgJvjATta1MfBNGzKLERRjPb2v9em/Re5JPZCtt6Yyn8Vql2CdRL+7z8oYczxwxTA3/QfjLD78pZ6RpVkzBIHLkMQf93Il10CGh5IawlF+d1dkgebUndWPL12ydwc0PVR3b0c0e8OlgN2vakaDpQEKqKPiIukcoIpAlgclG5W5zjdiPbIbF0uWeULQsvMvI9c5T6P9sRjv+FZz51d19aWCdbLU/fCFJ53MbT0+42wMhRj23n/iD+LlPYOSgdtfo9WiiRfl2Mt//MJzOsz8sFwteelxQEjbCqNE0JmRx+KBefHBDl8C78WHTaIIzN5gmbehbTat1ShJBF5hxBrYRIh2z4mEop3uaCco1qsvq44TnxUsBnbY1n8ApxtHL+I927cLgdz4OLFqdmFjrJQrQi6drim9ZhKNKblZRY6Nm6Xxw8AG31CjKw5Usm7EwX3dSh1ZsqmnI5qEjffuCX44g/SOzQqJVR7Fdb8JeHLF12m738y3FF8Mzs16Oc/2LwNUHONGYkVtr+DKAaGl5Hj/eNrGgDwmZkDKFiMx6NDt1/fJ5DJujHYvfqnc306fF1hqAKGhRaX6mkQAFTvdvjKAE6D2qcOgzuA8OW9wA45u64gX+kFxY0AS6eqgGGChj5Z/p1Hbf5M9a/gKoaZ7B+Tcnn9Qe9zU00N7zH8lyWGJ2TkauTtQK1NiJyMXrdamQmMdapyOTWCQuByf81ArLtC/bleHgTwNM7WM3WcgxuY0K+tM/GlMB3o4c6KXobq+gT4beks4Z0bY30MI8bvJO+Oxwdaw3i25dbrmfZF24MJSjUBqBgpoCPEKbOE1B0kKa0DivLYosxKI+LGXKRTQfmdgrSTks4ug6urIa/bOM7wPLDJGRj0VqBthQyVN68yQX1AJQMB25WapBsPo/4lBu682ATODwomExed5azFmo1uS1oR8yjjVguvGk0aXC8rbqCnjsujXvMr17GDqUjHgKsOJdqUSlNjxu2YRrqyCQqeDKyGUDulKhhtJLO/4E34Re0lA8JnM1OWPAEB4UWa3wXhCn7tYRx/NdlCvHEXRgHuU1x9vbx8wJIw9x9YMaMqgUz6XhCa9CHfb8w6Zw2YtPEVQ9evaBn1Z9D6FOmIHGya7+VzN5NHL4+s6mM/hIagdT2DfDbr34+S/pRYO0OTY2kNLBk7H0A60bCCr+dUfc3D4aiAWmcyJy06sV91x0NyHNPAl1cPP9yMhUpsXuSRb8G+rZqQPmfsDeGv8OazizGLy6WH/kvfkOHUSaX/OhgunoJ9VeEOXibNKy82aKQbeO0Ha7UVsW4XgQgLdDlwVIalDeTNcwE6nmQ9txE1hmG+EiJvFI4qtHDI9DsVu9oD7B+cGL3mjjXVHfSwugESEFWLTK5H6wNsIpftM4OHEYWyaeUeZ7JJE1eDJQ9Zf+5vZtZh3myMRpA2qFbL0Z1XGffNF+rkMit+fjRpAjeYiJtbPXt1caN1R1abhCgztNuwREE8wupCjEm+NE+bKPiOqlykwKJ3P/3sgKhNseT14hUvrpWzccNtRuPDNOunCTAmbmLE7WagpIdGYD1/+3+5jJokGgYMTKPDtGcyL2UcCJbWhsr29Eb7GipPp2p1cQ+vehDwOEv3Zy1JrpGaND/5dRLHQTBHj6cgEpGQusdOTAdDDuz3bIG0bjvrZlGPLGuLFq+K3yADMtsjQQcuZzrWixor2wnfJtn15LHqkqakk4OIH4/MIXBGBWj9Ew3Y10HyG9ozFVfGMMh335PDmgh/DSu4AxehAoAqANVIJksDFYdub1wWo8yYh9Bj1+NUJynOVXk1qJZ8+B0QUVbJwcTOnM/fCsUt191Vky7IpF3Ar+L7eVM3PjlEJmI9gteoSeJw1gQCSMn/vaR0rn0ffVV6ozTkXntDBDGW52GLCy/g/BPvfHCJ+mj59BncgboXK3Fld7/4HRTyIAexwL2dRVvPHlg99XnjymrE4zUzJo+KycEBb83WPH/fOR5kEC3NqBEAmTeVYw8LJ+ocQMM2lE8kDjcyA12K+DfSgIhetLBZ/x7e4hD9A4gQgdFg8Ooa3bg/sPXFSwRjyiDQM/CZXMUaKtADyJ4CAx3/pYYzgOk2cLMZz5FMWFjbA/Q1LtDuQH7DkigDvOhb4Fmu7+H2b5J+4EKM8Yq+n06V/1tcpC4eeFk9xnMQluO1WqGwpuaoJCMP6qbU+yD7yNgJf9w5qrzxpGutPV9IhfsC4fqgGPBE3L7RVEgzeANeYJVlr36U8sZvtXG4PB4Hja+RPLUAO+eRxzRZy42p9LU83OprZBeO7230dieMH5Zoi0kR9fsCoTSMaa2nRhSiCb2tdJ4Z1lzYagv4odW8u2KOdSTmmMx6fuTxSqnpbix/IM1tyQ87iEvmLgKbKxxoq7jMWMGVKnT3/sYDe1Gh7sGkfO8X+SU8A6uPjQ5O60Qodizt/a/N+H663+1H+KNqX9JG3V8a4DIr7ksqFOrG4vcwrmMfGNKzZEqY3YdfhK186TnkB4qAAAAAAAAUL6grl/NBh0xCf2j3r4dOzXRh7I2aCCSe5vWpAob7xObCtSNwZb2vrH2mGahZz5v19m0OpjZMD/eZuwAQT9lzRvhNLg3peoff6JaWOXAZuxTigRvsWkffJzmaqRu1XRn2I5Q8LDKQ102v7qO1JV8AAAAAAAAAAAAAAAAAAAA=", ag = ({ freeGift: n, product: t, variantImage: r, getMediaImageUrl: a }) => n.mediaImageGID ? a(n.mediaImageGID) : n.giftType === "shipping" ? rc : r || (t == null ? void 0 : t.image);
  var ff = M('<img class="kaching-bundles__free-gift__image"/>'), vf = M('<div class="kaching-bundles__free-gift__image"></div>'), _f = M('<span class="kaching-bundles__free-gift__text"><!></span>'), kf = M('<div class="kaching-bundles__free-gift__full-price"><!></div>'), mf = M('<div><div class="kaching-bundles__free-gift__main"><!> <div class="kaching-bundles__free-gift__content"><!> <!></div></div> <!></div>');
  function ig(n, t) {
    nt(t, !0);
    const r = () => De(f, "$config", s), a = () => De(m, "$formatPrice", s), [s, o] = _t();
    let c = k(t, "dealBlock", 7), l = k(t, "freeGift", 7), i = k(t, "product", 7), u = k(t, "dealBarSelected", 7, !1), g = k(t, "collapsed", 7, !1), x = k(t, "sets", 7), h = k(t, "mainProductVariantId", 7), b = k(t, "onChange", 7);
    const f = $n(), y = Ot(), m = Bn(), z = jn(), S = d(() => {
      if (i()) return { ...i(), variants: Ii(i(), l(), r().preview) };
    });
    let $ = Ge(void 0);
    const E = d(() => (function(G, A) {
      if (G !== void 0) return G;
      if (A != null && A.availableForSale && A.variants.length > 0) return A.variants[0].id;
    })(e($), e(S))), q = d(() => e(S) && e(E) ? e(S).variants.find((G) => G.id === e(E)) : void 0), W = d(() => {
      var G;
      return ag({ freeGift: l(), product: i(), variantImage: (G = e(q)) == null ? void 0 : G.image, getMediaImageUrl: De(z, "$getMediaImageUrl", s) });
    }), Q = d(() => l().quantity * x()), C = d(() => (function(G, A) {
      if (!A) return 0;
      let ce = A.price;
      return A.compareAtPrice && G.useProductCompareAtPrice && (ce = Math.max(ce, A.compareAtPrice)), ce * e(Q);
    })(c(), e(q))), L = d(() => nc({ dealBlock: c(), imageSize: l().imageSize })), I = d(() => Cn({ priceFormatter: a(), product: i(), totalFullPrice: e(C), totalDiscountedPrice: 0, quantity: e(Q), unitQuantity: e(q) ? Er([{ variant: e(q), quantity: e(Q) }]) : null })), N = d(() => l() ? e(I)(De(y, "$translate", s)(l().text)) : ""), Y = d(() => {
      var G;
      if ((G = i()) != null && G.url) return e(E) ? `${i().url}?variant=${e(E)}` : i().url;
    });
    function oe(G) {
      te($, G, !0);
    }
    let j;
    yr(() => {
      l().productGID, te($, void 0), j = void 0;
    }), yr(() => {
      if (c().disableVariantOptionSync || !h() || !e(S) || h() === j) return;
      const G = j;
      j = h(), e(S).variants.some((A) => A.id === h()) && (e($) !== void 0 && e($) !== G || te($, h(), !0));
    }), tt(() => {
      var G;
      e(q) && ((G = i()) != null && G.availableForSale) && e(Q) && sn(() => {
        b()({ variant: e(q), product: i(), fullPrice: e(C) });
      });
    });
    const v = d(() => !(!i() || i().availableForSale && Ii(i(), l(), !1).length !== 0));
    var B = { get dealBlock() {
      return c();
    }, set dealBlock(G) {
      c(G), _();
    }, get freeGift() {
      return l();
    }, set freeGift(G) {
      l(G), _();
    }, get product() {
      return i();
    }, set product(G) {
      i(G), _();
    }, get dealBarSelected() {
      return u();
    }, set dealBarSelected(G = !1) {
      u(G), _();
    }, get collapsed() {
      return g();
    }, set collapsed(G = !1) {
      g(G), _();
    }, get sets() {
      return x();
    }, set sets(G) {
      x(G), _();
    }, get mainProductVariantId() {
      return h();
    }, set mainProductVariantId(G) {
      h(G), _();
    }, get onChange() {
      return b();
    }, set onChange(G) {
      b(G), _();
    } }, Z = $e(), F = _e(Z), O = (G) => {
      var A = mf();
      let ce;
      var ue = P(A), H = P(ue);
      {
        let J = d(() => u() ? e(Y) : void 0);
        ur(H, { get url() {
          return e(J);
        }, class: "kaching-bundles__free-gift__link", children: (K, ae) => {
          var xe = $e(), fe = _e(xe), we = (U) => {
            var X = ff();
            ke(() => {
              var se, me;
              Ie(X, "src", e(W)), Ie(X, "alt", (me = (se = i()) == null ? void 0 : se.title) != null ? me : ""), Ie(X, "width", l().imageSize || 0), Ie(X, "height", l().imageSize || 0);
            }), p(U, X);
          }, ge = (U) => {
            var X = vf();
            let se;
            ke((me) => se = Nt(X, "", se, me), [() => {
              var me, ye;
              return { height: `${(me = l().imageSize || 0) != null ? me : ""}px`, width: `${(ye = (i() || l().mediaImageGID) && l().imageSize || 0) != null ? ye : ""}px` };
            }]), p(U, X);
          };
          T(fe, (U) => {
            e(W) ? U(we) : U(ge, !1);
          }), p(K, xe);
        }, $$slots: { default: !0 } });
      }
      var ee = V(H, 2), ve = P(ee), D = (J) => {
        var K = $e();
        it(_e(K), () => e(N), (ae) => {
          var xe = _f();
          Ee(P(xe), () => e(N)), w(xe), p(ae, xe);
        }), p(J, K);
      };
      T(ve, (J) => {
        e(N) && J(D);
      });
      var R = V(ve, 2), de = (J) => {
        nr(J, { get product() {
          return e(S);
        }, get selectedVariantId() {
          return e(E);
        }, onChange: oe });
      };
      T(R, (J) => {
        u() && e(S) && e(S).variants.length > 1 && e(E) && J(de);
      }), w(ee), w(ue);
      var pe = V(ue, 2), ne = (J) => {
        var K = $e();
        it(_e(K), () => e(C), (ae) => {
          var xe = kf();
          Ee(P(xe), () => a()(e(C))), w(xe), p(ae, xe);
        }), p(J, K);
      };
      T(pe, (J) => {
        l().showPrice && e(C) > 0 && J(ne);
      }), w(A), ke((J) => {
        ce = Rt(A, 1, "kaching-bundles__free-gift", null, ce, J), Ie(A, "data-free-gift-id", l().id), Nt(A, e(L));
      }, [() => ({ "kaching-bundles__free-gift--out-of-stock": r().preview && e(v) })]), p(G, A);
    };
    T(F, (G) => {
      !g() && (!l().productGID || e(q) || r().preview && e(v)) && G(O);
    }), p(n, Z);
    var ie = rt(B);
    return o(), ie;
  }
  Ye(ig, { dealBlock: {}, freeGift: {}, product: {}, dealBarSelected: {}, collapsed: {}, sets: {}, mainProductVariantId: {}, onChange: {} }, [], [], !0);
  var xf = M('<img alt=""/>'), yf = M('<div class="kaching-bundles__free-gift-summary__images"></div>'), wf = M('<span class="kaching-bundles__free-gift__text"><!></span>'), Pf = M('<div class="kaching-bundles__free-gift kaching-bundles__free-gift-summary"><!> <!></div>');
  function lg(n, t) {
    nt(t, !0);
    const [r, a] = _t();
    let s = k(t, "dealBlock", 7), o = k(t, "images", 7), c = k(t, "count", 7), l = k(t, "title", 7), i = k(t, "imageSize", 7);
    const u = Ot(), g = Bn(), x = d(() => Cn({ priceFormatter: De(g, "$formatPrice", r), product: void 0, totalFullPrice: 0, totalDiscountedPrice: 0, quantity: 1, unitQuantity: null, freeGiftsCount: c() })(De(u, "$translate", r)(l()))), h = d(() => nc({ dealBlock: s(), imageSize: i() }));
    var b = { get dealBlock() {
      return s();
    }, set dealBlock(E) {
      s(E), _();
    }, get images() {
      return o();
    }, set images(E) {
      o(E), _();
    }, get count() {
      return c();
    }, set count(E) {
      c(E), _();
    }, get title() {
      return l();
    }, set title(E) {
      l(E), _();
    }, get imageSize() {
      return i();
    }, set imageSize(E) {
      i(E), _();
    } }, f = Pf(), y = P(f), m = (E) => {
      var q = yf();
      Lt(q, 21, o, Yr, (W, Q) => {
        var C = xf();
        let L;
        ke((I) => {
          Ie(C, "src", e(Q).source), Ie(C, "width", i() || 0), Ie(C, "height", i() || 0), L = Rt(C, 1, "kaching-bundles__free-gift-summary__image", null, L, I);
        }, [() => ({ "kaching-bundles__free-gift-summary__image--no-border": !e(Q).bordered })]), p(W, C);
      }), w(q), p(E, q);
    };
    T(y, (E) => {
      o().length && E(m);
    });
    var z = V(y, 2), S = (E) => {
      var q = $e();
      it(_e(q), () => e(x), (W) => {
        var Q = wf();
        Ee(P(Q), () => e(x)), w(Q), p(W, Q);
      }), p(E, q);
    };
    T(z, (E) => {
      e(x) && E(S);
    }), w(f), ke(() => Nt(f, e(h))), p(n, f);
    var $ = rt(b);
    return a(), $;
  }
  Ye(lg, { dealBlock: {}, images: {}, count: {}, title: {}, imageSize: {} }, [], [], !0);
  var Sf = M('<div class="kaching-bundles__free-gift__divider"></div>'), Bf = M("<!> <!>", 1), Cf = M("<!> <!>", 1);
  function el(n, t) {
    nt(t, !0);
    const r = () => De(f, "$config", a), [a, s] = _t();
    let o = k(t, "dealBlock", 7), c = k(t, "freeGifts", 7), l = k(t, "otherProducts", 7), i = k(t, "dealBarSelected", 7), u = k(t, "freeGiftsSummary", 7), g = k(t, "sellingPlan", 7), x = k(t, "sets", 7, 1), h = k(t, "mainProductVariantId", 7), b = k(t, "onChange", 7);
    const f = $n(), y = jn();
    let m = Ge(ut({})), z = d(() => c().filter((N) => !N.applyOnlyForSubscriptions || g()));
    const S = d(() => e(z).flatMap((N) => {
      const Y = N.productGID ? l().find((j) => j.id === Xt(N.productGID)) : void 0;
      if (!r().preview && N.productGID && !(Y != null && Y.availableForSale)) return [];
      const oe = Y && !r().preview ? Fr(Y) : Y;
      return { freeGift: N, product: oe };
    })), $ = d(() => {
      var N, Y;
      return (Y = (N = u()) == null ? void 0 : N.enabled) != null && Y;
    }), E = d(() => !i() && e($) && e(S).length >= 2), q = d(() => {
      var N, Y;
      return (Y = (N = u()) == null ? void 0 : N.showImages) != null && Y ? e(S).flatMap(({ freeGift: oe, product: j }) => {
        const v = ((Z, F, { preview: O, mainProductVariantId: ie, disableVariantOptionSync: G }) => {
          if (!Z) return;
          const A = Ii(Z, F, O);
          if (A.length !== 0) {
            if (!G && ie) {
              const ce = A.find((ue) => ue.id === ie);
              if (ce) return ce;
            }
            return A[0];
          }
        })(j, oe, { preview: r().preview, mainProductVariantId: h(), disableVariantOptionSync: o().disableVariantOptionSync }), B = ag({ freeGift: oe, product: j, variantImage: v == null ? void 0 : v.image, getMediaImageUrl: De(y, "$getMediaImageUrl", a) });
        return B ? [{ source: B, bordered: oe.giftType !== "shipping" }] : [];
      }) : [];
    });
    tt(() => {
      (function(N, Y) {
        if (!c().length) return;
        const oe = N.filter((j) => j.id in Y).map((j) => ({ id: j.id, variant: Y[j.id].variant, product: Y[j.id].product, quantity: j.quantity * x(), fullPrice: Y[j.id].fullPrice, showPrice: j.showPrice, includeInCompareAt: j.includeInCompareAt === !0, applyOnlyForSubscriptions: j.applyOnlyForSubscriptions }));
        b()(oe);
      })(e(z), e(m));
    });
    var W = { get dealBlock() {
      return o();
    }, set dealBlock(N) {
      o(N), _();
    }, get freeGifts() {
      return c();
    }, set freeGifts(N) {
      c(N), _();
    }, get otherProducts() {
      return l();
    }, set otherProducts(N) {
      l(N), _();
    }, get dealBarSelected() {
      return i();
    }, set dealBarSelected(N) {
      i(N), _();
    }, get freeGiftsSummary() {
      return u();
    }, set freeGiftsSummary(N) {
      u(N), _();
    }, get sellingPlan() {
      return g();
    }, set sellingPlan(N) {
      g(N), _();
    }, get sets() {
      return x();
    }, set sets(N = 1) {
      x(N), _();
    }, get mainProductVariantId() {
      return h();
    }, set mainProductVariantId(N) {
      h(N), _();
    }, get onChange() {
      return b();
    }, set onChange(N) {
      b(N), _();
    } }, Q = Cf(), C = _e(Q), L = (N) => {
      {
        let Y = d(() => {
          var j, v;
          return (v = (j = u()) == null ? void 0 : j.title) != null ? v : "";
        }), oe = d(() => {
          var j, v;
          return (v = (j = e(S)[0]) == null ? void 0 : j.freeGift.imageSize) != null ? v : 30;
        });
        lg(N, { get dealBlock() {
          return o();
        }, get images() {
          return e(q);
        }, get count() {
          return e(S).length;
        }, get title() {
          return e(Y);
        }, get imageSize() {
          return e(oe);
        } });
      }
    };
    T(C, (N) => {
      e(E) && N(L);
    }), Lt(V(C, 2), 19, () => e(S), ({ freeGift: N, product: Y }) => N.id, (N, Y, oe) => {
      let j = () => e(Y).freeGift;
      var v = Bf(), B = _e(v);
      ig(B, { get dealBlock() {
        return o();
      }, get freeGift() {
        return j();
      }, get product() {
        return e(Y).product;
      }, get dealBarSelected() {
        return i();
      }, get collapsed() {
        return e(E);
      }, get sets() {
        return x();
      }, get mainProductVariantId() {
        return h();
      }, onChange: (O) => (function(ie, G) {
        G.variant ? e(m)[ie] = G : delete e(m)[ie];
      })(j().id, O) });
      var Z = V(B, 2), F = (O) => {
        p(O, Sf());
      };
      T(Z, (O) => {
        !e(E) && e(oe) < e(S).length - 1 && O(F);
      }), p(N, v);
    }), p(n, Q);
    var I = rt(W);
    return s(), I;
  }
  function sg(n, t = "body") {
    let r;
    async function a(s) {
      if (typeof (t = s) == "string") {
        if (r = document.querySelector(t), r === null && (await vs(), r = document.querySelector(t)), r === null) throw new Error(`No element found matching css selector: "${t}"`);
      } else {
        if (!(t instanceof HTMLElement)) throw new TypeError(`Unknown portal target type: ${t === null ? "null" : typeof t}. Allowed types: string (CSS selector) or HTMLElement.`);
        r = t;
      }
      r.appendChild(n), n.hidden = !1;
    }
    return a(t), { update: a, destroy: function() {
      n.parentNode && n.parentNode.removeChild(n);
    } };
  }
  Ye(el, { dealBlock: {}, freeGifts: {}, otherProducts: {}, dealBarSelected: {}, freeGiftsSummary: {}, sellingPlan: {}, sets: {}, mainProductVariantId: {}, onChange: {} }, [], [], !0);
  var If = M('<div hidden=""><!></div>');
  function Ql(n, t) {
    nt(t, !1);
    let r = k(t, "target", 12, "body");
    var a = { get target() {
      return r();
    }, set target(o) {
      r(o), _();
    } };
    (function(o = !1) {
      const c = mn, l = c.l.u;
      if (!l) return;
      let i = () => Iu(c.s);
      if (o) {
        let u = 0, g = {};
        const x = yl(() => {
          let h = !1;
          const b = c.s;
          for (const f in b) b[f] !== g[f] && (g[f] = b[f], h = !0);
          return h && u++, u;
        });
        i = () => e(x);
      }
      l.b.length && yr(() => {
        Uu(c, i), so(l.b);
      }), tt(() => {
        const u = sn(() => l.m.map(yh));
        return () => {
          for (const g of u) typeof g == "function" && g();
        };
      }), l.a.length && tt(() => {
        Uu(c, i), so(l.a);
      });
    })();
    var s = If();
    return Tu(P(s), t, "default", {}), w(s), Mo(s, (o, c) => sg == null ? void 0 : sg(o, c), r), p(n, s), rt(a);
  }
  Ye(Ql, { target: {} }, ["default"], [], !0);
  var og = !1;
  const cg = class extends Date {
    constructor(...n) {
      super(...n), St(this, ro), St(this, pl, Ge(super.getTime())), St(this, Xl, /* @__PURE__ */ new Map()), St(this, no, Yt), og || cn(this, ro, zc).call(this);
    }
  };
  pl = /* @__PURE__ */ new WeakMap(), Xl = /* @__PURE__ */ new WeakMap(), no = /* @__PURE__ */ new WeakMap(), ro = /* @__PURE__ */ new WeakSet(), zc = function() {
    og = !0;
    var n = cg.prototype, t = Date.prototype, r = Object.getOwnPropertyNames(t);
    for (const a of r) (a.startsWith("get") || a.startsWith("to") || a === "valueOf") && (n[a] = function(...s) {
      if (s.length > 0) return e(Pe(this, pl)), t[a].apply(this, s);
      var o = Pe(this, Xl).get(a);
      if (o === void 0) {
        const c = Yt;
        er(Pe(this, no)), o = d(() => (e(Pe(this, pl)), t[a].apply(this, s))), Pe(this, Xl).set(a, o), er(c);
      }
      return e(o);
    }), a.startsWith("set") && (n[a] = function(...s) {
      var o = t[a].apply(this, s);
      return te(Pe(this, pl), t.getTime.call(this)), o;
    });
  };
  let ac = cg;
  var Mf = ["forEach", "isDisjointFrom", "isSubsetOf", "isSupersetOf"], zf = ["difference", "intersection", "symmetricDifference", "union"], ug = !1;
  const ic = class extends Set {
    constructor(n) {
      if (super(), St(this, es), St(this, bl, /* @__PURE__ */ new Map()), St(this, aa, Ge(0)), St(this, ci, Ge(0)), St(this, ao, Jr || -1), n) {
        for (var t of n) super.add(t);
        Pe(this, ci).v = super.size;
      }
      ug || cn(this, es, Dc).call(this);
    }
    has(n) {
      var t = super.has(n), r = Pe(this, bl), a = r.get(n);
      if (a === void 0) {
        if (!t) return e(Pe(this, aa)), !1;
        a = cn(this, es, $c).call(this, !0), r.set(n, a);
      }
      return e(a), t;
    }
    add(n) {
      return super.has(n) || (super.add(n), te(Pe(this, ci), super.size), xr(Pe(this, aa))), this;
    }
    delete(n) {
      var t = super.delete(n), r = Pe(this, bl), a = r.get(n);
      return a !== void 0 && (r.delete(n), te(a, !1)), t && (te(Pe(this, ci), super.size), xr(Pe(this, aa))), t;
    }
    clear() {
      if (super.size !== 0) {
        super.clear();
        var n = Pe(this, bl);
        for (var t of n.values()) te(t, !1);
        n.clear(), te(Pe(this, ci), 0), xr(Pe(this, aa));
      }
    }
    keys() {
      return this.values();
    }
    values() {
      return e(Pe(this, aa)), super.values();
    }
    entries() {
      return e(Pe(this, aa)), super.entries();
    }
    [Symbol.iterator]() {
      return this.keys();
    }
    get size() {
      return e(Pe(this, ci));
    }
  };
  bl = /* @__PURE__ */ new WeakMap(), aa = /* @__PURE__ */ new WeakMap(), ci = /* @__PURE__ */ new WeakMap(), ao = /* @__PURE__ */ new WeakMap(), es = /* @__PURE__ */ new WeakSet(), $c = function(n) {
    return Jr === Pe(this, ao) ? Ge(n) : za(n);
  }, Dc = function() {
    ug = !0;
    var n = ic.prototype, t = Set.prototype;
    for (const r of Mf) n[r] = function(...a) {
      return e(Pe(this, aa)), t[r].apply(this, a);
    };
    for (const r of zf) n[r] = function(...a) {
      e(Pe(this, aa));
      var s = t[r].apply(this, a);
      return new ic(s);
    };
  };
  let dg = ic;
  const gg = class extends Map {
    constructor(n) {
      if (super(), St(this, Sa), St(this, wa, /* @__PURE__ */ new Map()), St(this, Pa, Ge(0)), St(this, Na, Ge(0)), St(this, io, Jr || -1), n) {
        for (var [t, r] of n) super.set(t, r);
        Pe(this, Na).v = super.size;
      }
    }
    has(n) {
      var t = Pe(this, wa), r = t.get(n);
      if (r === void 0) {
        if (super.get(n) === void 0) return e(Pe(this, Pa)), !1;
        r = cn(this, Sa, fl).call(this, 0), t.set(n, r);
      }
      return e(r), !0;
    }
    forEach(n, t) {
      cn(this, Sa, ts).call(this), super.forEach(n, t);
    }
    get(n) {
      var t = Pe(this, wa), r = t.get(n);
      if (r === void 0) {
        if (super.get(n) === void 0) return void e(Pe(this, Pa));
        r = cn(this, Sa, fl).call(this, 0), t.set(n, r);
      }
      return e(r), super.get(n);
    }
    set(n, t) {
      var r, a = Pe(this, wa), s = a.get(n), o = super.get(n), c = super.set(n, t), l = Pe(this, Pa);
      if (s === void 0) s = cn(this, Sa, fl).call(this, 0), a.set(n, s), te(Pe(this, Na), super.size), xr(l);
      else if (o !== t) {
        xr(s);
        var i = l.reactions === null ? null : new Set(l.reactions);
        (i === null || !((r = s.reactions) != null && r.every((u) => i.has(u)))) && xr(l);
      }
      return c;
    }
    delete(n) {
      var t = Pe(this, wa), r = t.get(n), a = super.delete(n);
      return r !== void 0 && (t.delete(n), te(Pe(this, Na), super.size), te(r, -1), xr(Pe(this, Pa))), a;
    }
    clear() {
      if (super.size !== 0) {
        super.clear();
        var n = Pe(this, wa);
        for (var t of (te(Pe(this, Na), 0), n.values())) te(t, -1);
        xr(Pe(this, Pa)), n.clear();
      }
    }
    keys() {
      return e(Pe(this, Pa)), super.keys();
    }
    values() {
      return cn(this, Sa, ts).call(this), super.values();
    }
    entries() {
      return cn(this, Sa, ts).call(this), super.entries();
    }
    [Symbol.iterator]() {
      return this.entries();
    }
    get size() {
      return e(Pe(this, Na)), super.size;
    }
  };
  wa = /* @__PURE__ */ new WeakMap(), Pa = /* @__PURE__ */ new WeakMap(), Na = /* @__PURE__ */ new WeakMap(), io = /* @__PURE__ */ new WeakMap(), Sa = /* @__PURE__ */ new WeakSet(), fl = function(n) {
    return Jr === Pe(this, io) ? Ge(n) : za(n);
  }, ts = function() {
    e(Pe(this, Pa));
    var n = Pe(this, wa);
    if (Pe(this, Na).v !== n.size) {
      for (var t of V1(gg.prototype, this, "keys").call(this)) if (!n.has(t)) {
        var r = cn(this, Sa, fl).call(this, 0);
        n.set(t, r);
      }
    }
    for ([, r] of Pe(this, wa)) e(r);
  };
  let lc = gg;
  class $f {
    constructor(t, r) {
      St(this, ns), St(this, rs), Mt(this, ns, t), Mt(this, rs, Yc(r));
    }
    get current() {
      return Pe(this, rs).call(this), Pe(this, ns).call(this);
    }
  }
  ns = /* @__PURE__ */ new WeakMap(), rs = /* @__PURE__ */ new WeakMap();
  const Df = /\(.+\)/, Af = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
  class Tf extends $f {
    constructor(t, r) {
      let a = Df.test(t) || t.split(/[\s,]+/).some((o) => Af.has(o.trim())) ? t : `(${t})`;
      const s = window.matchMedia(a);
      super(() => s.matches, (o) => (function(c, l, i, u = {}) {
        var g = So(l, c, i, u);
        return () => {
          c.removeEventListener(l, g, u);
        };
      })(s, "change", o));
    }
  }
  const hg = [{ fonts: [20, 16, 12, 10], gaps: [16, 12, 8], image: 36 }, { fonts: [24, 20, 16, 12], gaps: [20, 16, 12], image: 48 }, { fonts: [28, 24, 20, 16], gaps: [24, 20, 16], image: 60 }, { fonts: [32, 28, 24, 20], gaps: [28, 24, 20], image: 80 }], pg = [0, 12, 16, 20, 24, 28], Vf = /\p{L}\p{M}*/gu, qf = /\p{N}/gu, bg = ({ lettersAllowed: n, numbersAllowed: t }) => n !== t, Gf = ({ previousValue: n, nextValue: t, caretPosition: r }, a, s) => {
    const o = t.slice(r), c = t.slice(0, r), l = c.slice(0, Of(n, c)), i = c.slice(l.length), u = ((h, b) => bg(b) ? b.lettersAllowed ? h.replace(qf, "") : h.replace(Vf, "") : h)(i, a), g = s === void 0 ? u.length : Math.max(0, s - l.length - o.length), x = u.slice(0, g);
    return { value: l + x + o, caretPosition: l.length + x.length, rejected: u.length < i.length };
  }, Of = (n, t) => {
    const r = Math.min(n.length, t.length);
    let a = 0;
    for (; a < r && n[a] === t[a]; ) a += 1;
    return a;
  };
  var Ff = (n, t) => {
    n.target === n.currentTarget && t()();
  }, Ef = M('<img alt="Close"/>'), Lf = M('<span class="kaching-bundles__personalisation-modal__item-variant"> </span>'), jf = (n, t, r) => t(r(), n.currentTarget), Rf = M('<img alt="Clear"/>'), Nf = M('<span class="kaching-bundles__personalisation-modal__input-error"> </span>'), Qf = M("<span> </span>"), Wf = M('<div class="kaching-bundles__personalisation-modal__item"><div class="kaching-bundles__personalisation-modal__item-info"><div class="kaching-bundles__personalisation-modal__item-image-wrapper"><img class="kaching-bundles__personalisation-modal__item-image" alt=""/></div> <div class="kaching-bundles__personalisation-modal__item-details"><span class="kaching-bundles__personalisation-modal__item-title"> </span> <!></div></div> <div class="kaching-bundles__personalisation-modal__input-wrapper"><div class="kaching-bundles__personalisation-modal__input-container"><input type="text"/> <!></div> <!> <!></div></div>'), Hf = M('<div role="none"><div class="kaching-bundles__personalisation-modal-overlay__content"><div class="kaching-bundles__personalisation-modal"><div class="kaching-bundles__personalisation-modal__header"><h2 class="kaching-bundles__personalisation-modal__heading"> </h2> <!></div> <div class="kaching-bundles__personalisation-modal__items"></div> <div class="kaching-bundles__personalisation-modal__actions"><!> <!></div></div></div></div>');
  function sc(n, t) {
    nt(t, !0);
    const r = () => De(h, "$translate", a), [a, s] = _t(), o = k(t, "selectedVariants", 7), c = k(t, "personalisationValues", 7), l = k(t, "addPersonalisationModal", 7), i = k(t, "required", 7, !1), u = k(t, "inline", 7, !1), g = k(t, "onConfirm", 7), x = k(t, "onClose", 7), h = Ot(), b = d(() => ((ne) => {
      var J, K;
      return { lettersAllowed: (J = ne == null ? void 0 : ne.lettersAllowed) == null || J, numbersAllowed: (K = ne == null ? void 0 : ne.numbersAllowed) == null || K };
    })(l())), f = d(() => !e(b).lettersAllowed && e(b).numbersAllowed), y = d(() => bg(e(b))), m = d(() => e(f) ? "system.numbers_only" : "system.letters_only"), z = d(() => {
      var ne, J;
      return (J = (ne = l()) == null ? void 0 : ne.characterLimitEnabled) != null && J;
    }), S = d(() => {
      var ne, J;
      return e(z) ? (J = (ne = l()) == null ? void 0 : ne.characterLimit) != null ? J : 30 : void 0;
    }), $ = d(() => o().map(({ product: ne, index: J }) => `${J}:${ne.id}`)), E = d(() => o().map(({ product: ne }, J) => {
      const K = o().slice(0, J + 1).filter((ae) => ae.product.id === ne.id).length;
      return `${ne.title} #${K}`;
    })), q = new lc(), W = d(() => o().map(({ index: ne }) => {
      var J, K;
      return (K = (J = q.get(e($)[ne])) != null ? J : c()[ne]) != null ? K : "";
    })), Q = d(() => new Set(o().filter(({ index: ne }) => (c()[ne] || "").trim() !== "").map(({ index: ne }) => ne))), C = d(() => l() ? (({ size: ne, roundness: J, imageSize: K, textSize: ae, overlayColor: xe, primaryTextColor: fe, secondaryTextColor: we, buttonColor: ge, buttonTextColor: U, errorColor: X }) => {
      const se = Math.min(Math.max(0, ne), hg.length - 1), me = Math.min(Math.max(0, J), pg.length - 1), ye = hg[se], ze = pg[me];
      return Sn({ "kaching-product-personalisation-font-0": ye.fonts[0] + "px", "kaching-product-personalisation-font-1": ye.fonts[1] + "px", "kaching-product-personalisation-font-2": ye.fonts[2] + "px", "kaching-product-personalisation-font-3": ye.fonts[3] + "px", "kaching-product-personalisation-gap-0": ye.gaps[0] + "px", "kaching-product-personalisation-gap-1": ye.gaps[1] + "px", "kaching-product-personalisation-gap-2": ye.gaps[2] + "px", "kaching-product-personalisation-image-size": (K != null ? K : ye.image) + "px", "kaching-product-personalisation-radius": ze + "px", "kaching-product-personalisation-text-size": ae + "px", "kaching-product-personalisation-overlay-color": Ne(xe), "kaching-product-personalisation-primary-text-color": Ne(fe), "kaching-product-personalisation-secondary-text-color": Ne(we), "kaching-product-personalisation-button-color": Ne(ge), "kaching-product-personalisation-button-text-color": Ne(U), "kaching-product-personalisation-error-color": Ne(X) });
    })(l()) : "");
    let L = !1, I = Ge(ut([]));
    function N(ne, J) {
      var K;
      if (L) return;
      const ae = Gf({ previousValue: e(W)[ne], nextValue: J.value, caretPosition: (K = J.selectionStart) != null ? K : J.value.length }, e(b), e(S));
      J.value !== ae.value && (J.value = ae.value, J.setSelectionRange(ae.caretPosition, ae.caretPosition)), Y(ne, ae.value), oe(ne, ae.rejected);
    }
    function Y(ne, J) {
      q.set(e($)[ne], J);
    }
    function oe(ne, J) {
      if (!!e(I)[ne] === J) return;
      const K = [...e(I)];
      K[ne] = J, te(I, K, !0);
    }
    function j(ne) {
      return e(Q).has(ne) && e(W)[ne].trim() !== "";
    }
    const v = d(() => e(W).some((ne) => ne.trim() !== "")), B = d(() => e(Q).size > 0), Z = d(() => e(W).every((ne) => ne.trim() !== "")), F = d(() => i() ? !e(Z) : !e(v) && !e(B));
    var O = { get selectedVariants() {
      return o();
    }, set selectedVariants(ne) {
      o(ne), _();
    }, get personalisationValues() {
      return c();
    }, set personalisationValues(ne) {
      c(ne), _();
    }, get addPersonalisationModal() {
      return l();
    }, set addPersonalisationModal(ne) {
      l(ne), _();
    }, get required() {
      return i();
    }, set required(ne = !1) {
      i(ne), _();
    }, get inline() {
      return u();
    }, set inline(ne = !1) {
      u(ne), _();
    }, get onConfirm() {
      return g();
    }, set onConfirm(ne) {
      g(ne), _();
    }, get onClose() {
      return x();
    }, set onClose(ne) {
      x(ne), _();
    } }, ie = Hf();
    let G;
    ie.__click = [Ff, x];
    var A = P(ie), ce = P(A), ue = P(ce), H = P(ue), ee = P(H, !0);
    w(H), an(V(H, 2), { element: "span", class: "kaching-bundles__personalisation-modal__close", get onclick() {
      return x();
    }, children: (ne, J) => {
      var K = Ef();
      ke(() => Ie(K, "src", Jo)), p(ne, K);
    }, $$slots: { default: !0 } }), w(ue);
    var ve = V(ue, 2);
    Lt(ve, 21, o, ({ product: ne, variant: J, index: K }) => K, (ne, J) => {
      let K = () => e(J).product, ae = () => e(J).variant, xe = () => e(J).index;
      var fe = Wf(), we = P(fe), ge = P(we), U = P(ge);
      w(ge);
      var X = V(ge, 2), se = P(X), me = P(se, !0);
      w(se);
      var ye = V(se, 2), ze = (Ue) => {
        var be = Lf(), he = P(be, !0);
        w(be), ke((Ae) => pt(he, Ae), [() => ae().options.join(", ")]), p(Ue, be);
      };
      T(ye, (Ue) => {
        K().variants.length > 1 && Ue(ze);
      }), w(X), w(we);
      var Te = V(we, 2), Re = P(Te), Ve = P(Re);
      let He;
      Da(Ve), Ve.__input = [jf, N, xe];
      var Je = V(Ve, 2), qe = (Ue) => {
        an(Ue, { element: "span", class: "kaching-bundles__personalisation-modal__input-clear", onclick: () => (function(be) {
          Y(be, ""), oe(be, !1);
        })(xe()), children: (be, he) => {
          var Ae = Rf();
          ke(() => Ie(Ae, "src", "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M10.6667%203.99992V3.46659C10.6667%202.71985%2010.6667%202.34648%2010.5213%202.06126C10.3935%201.81038%2010.1895%201.60641%209.93865%201.47858C9.65344%201.33325%209.28007%201.33325%208.53333%201.33325H7.46667C6.71993%201.33325%206.34656%201.33325%206.06135%201.47858C5.81046%201.60641%205.60649%201.81038%205.47866%202.06126C5.33333%202.34648%205.33333%202.71985%205.33333%203.46659V3.99992M2%203.99992H14M12.6667%203.99992V11.4666C12.6667%2012.5867%2012.6667%2013.1467%2012.4487%2013.5746C12.2569%2013.9509%2011.951%2014.2569%2011.5746%2014.4486C11.1468%2014.6666%2010.5868%2014.6666%209.46667%2014.6666H6.53333C5.41323%2014.6666%204.85318%2014.6666%204.42535%2014.4486C4.04903%2014.2569%203.74307%2013.9509%203.55132%2013.5746C3.33333%2013.1467%203.33333%2012.5867%203.33333%2011.4666V3.99992'%20stroke='%23F04438'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e")), p(be, Ae);
        }, $$slots: { default: !0 } });
      };
      T(Je, (Ue) => {
        j(xe()) && Ue(qe);
      }), w(Re);
      var re = V(Re, 2), Ce = (Ue) => {
        var be = Nf(), he = P(be, !0);
        w(be), ke((Ae) => pt(he, Ae), [() => r()(e(m))]), p(Ue, be);
      };
      T(re, (Ue) => {
        e(y) && e(I)[xe()] && Ue(Ce);
      });
      var Me = V(re, 2), Oe = (Ue) => {
        var be = Qf();
        let he;
        var Ae = P(be);
        w(be), ke((Ke) => {
          var Ze, je;
          he = Rt(be, 1, "kaching-bundles__personalisation-modal__input-counter", null, he, Ke), pt(Ae, `${(Ze = e(W)[xe()].length) != null ? Ze : ""}/${(je = e(S)) != null ? je : ""}`);
        }, [() => ({ "kaching-bundles__personalisation-modal__input-counter--error": e(S) !== void 0 && e(W)[xe()].length >= e(S) })]), p(Ue, be);
      };
      T(Me, (Ue) => {
        e(z) && Ue(Oe);
      }), w(Te), w(fe), ke((Ue, be) => {
        Ie(U, "src", ae().image || K().image), pt(me, e(E)[xe()]), He = Rt(Ve, 1, "kaching-bundles__personalisation-modal__input", null, He, Ue), Ie(Ve, "placeholder", be), ki(Ve, e(W)[xe()]), Ie(Ve, "maxlength", e(y) ? void 0 : e(S)), Ie(Ve, "inputmode", e(f) ? "numeric" : void 0);
      }, [() => ({ "kaching-bundles__personalisation-modal__input--with-clear": j(xe()), "kaching-bundles__personalisation-modal__input--error": e(S) !== void 0 && e(W)[xe()].length >= e(S) }), () => {
        var Ue;
        return (Ue = l()) != null && Ue.placeholderText ? r()(l().placeholderText) : "";
      }]), _s("compositionstart", Ve, () => L = !0), _s("compositionend", Ve, (Ue) => (function(be, he) {
        L = !1, N(be, he);
      })(xe(), Ue.currentTarget)), p(ne, fe);
    }), w(ve);
    var D = V(ve, 2), R = P(D);
    an(R, { element: "button", class: "kaching-bundles__personalisation-modal__button kaching-bundles__personalisation-modal__button--cancel", get onclick() {
      return x();
    }, children: (ne, J) => {
      Ca();
      var K = tr();
      ke((ae) => pt(K, ae), [() => r()("system.cancel")]), p(ne, K);
    }, $$slots: { default: !0 } });
    var de = V(R, 2);
    {
      let ne = d(() => ["kaching-bundles__personalisation-modal__button", "kaching-bundles__personalisation-modal__button--confirm", e(F) && "kaching-bundles__personalisation-modal__button--disabled"]);
      an(de, { element: "button", get class() {
        return e(ne);
      }, get disabled() {
        return e(F);
      }, onclick: () => g()(e(W)), children: (J, K) => {
        Ca();
        var ae = tr();
        ke((xe) => pt(ae, xe), [() => r()("system.confirm")]), p(J, ae);
      }, $$slots: { default: !0 } });
    }
    w(D), w(ce), w(A), w(ie), ke((ne, J) => {
      G = Rt(ie, 1, "kaching-bundles__personalisation-modal-overlay", null, G, ne), Nt(ie, e(C)), pt(ee, J);
    }, [() => ({ "kaching-bundles__personalisation-modal-overlay--inline": u() }), () => {
      var ne;
      return (ne = l()) != null && ne.heading ? r()(l().heading) : "";
    }]), p(n, ie);
    var pe = rt(O);
    return s(), pe;
  }
  Wn(["click", "input"]), Ye(sc, { selectedVariants: {}, personalisationValues: {}, addPersonalisationModal: {}, required: {}, inline: {}, onConfirm: {}, onClose: {} }, [], [], !0);
  var Uf = (n, t) => {
    te(t, !0);
  }, Zf = (n, t) => {
    n.key !== "Enter" && n.key !== " " || (n.preventDefault(), te(t, !0));
  }, Jf = M('<div class="kaching-bundles__product-personalisation__image-wrapper"><img alt="" class="kaching-bundles__product-personalisation__image"/></div>'), Yf = M('<div class="kaching-bundles__product-personalisation__image-wrapper"><img alt="" class="kaching-bundles__product-personalisation__image kaching-bundles__product-personalisation__image--default"/></div>'), Kf = M('<span class="kaching-bundles__product-personalisation__title"><!> <span class="kaching-bundles__product-personalisation__subtitle"> </span></span>'), Xf = M('<span class="kaching-bundles__product-personalisation__title"><!></span>'), ev = M('<span class="kaching-bundles__product-personalisation__subtitle"><!></span>'), tv = M("<!> <!>", 1), nv = M('<span class="kaching-bundles__product-personalisation__unit-label"> </span>'), rv = M('<span class="kaching-bundles__product-personalisation__price"><!> <!></span>'), av = M('<span class="kaching-bundles__product-personalisation__compare-at-price"><!></span>'), iv = M('<div class="kaching-bundles"><!></div>'), lv = M('<div role="button" tabindex="0"><div class="kaching-bundles__product-personalisation__main"><!> <div class="kaching-bundles__product-personalisation__content"><!></div></div> <div class="kaching-bundles__product-personalisation__pricing"><!> <!></div></div> <!>', 1);
  function Mi(n, t) {
    nt(t, !0);
    const r = () => De(y, "$config", o), a = () => De(S, "$formatPrice", o), s = () => De(z, "$translate", o), [o, c] = _t();
    let l = k(t, "productPersonalisation", 7), i = k(t, "product", 7), u = k(t, "selectedVariantIds", 23, () => []), g = k(t, "personalisationItems", 7), x = k(t, "quantity", 7), h = k(t, "addPersonalisationModal", 7), b = k(t, "onPersonalisationsChange", 7), f = k(t, "initialValues", 23, () => []);
    const y = $n(), m = Bi(), z = Ot(), S = Bn(), $ = jn(), { reportedRule: E, failing: q } = (() => {
      const re = Ia(Jd);
      if (!re) throw new Error("getPersonalisationRule must be called within a component tree that has setupPersonalisationRule initialized");
      return re;
    })();
    let W = Ge(!1);
    const Q = new lc();
    let C;
    const L = d(() => {
      if (l().mediaImageGID) return De($, "$getMediaImageUrl", o)(l().mediaImageGID);
    }), I = d(() => !e(L) && l().imageSize > 0), N = d(() => Math.round(100 * parseFloat(l().pricePerItem || "0") * r().currencyRate)), Y = d(() => Math.round(100 * parseFloat(l().compareAtPrice || "0") * r().currencyRate)), oe = d(() => e(N)), j = d(() => e(Y)), v = d(() => e(j) > 0 && e(j) > e(oe)), B = d(() => {
      var re;
      return ((Ce, Me) => Sn({ "kaching-product-personalisation-image-height": Ce.imageSize + "px", ...Me && { "kaching-product-personalisation-error-color": Ne(Me) } }))(l(), (re = h()) == null ? void 0 : re.errorColor);
    }), Z = d(() => l().required && De(q, "$personalisationRuleFailing", o) && (r().preview && r().previewAlerts || De(m, "$requireSelectionError", o))), F = d(() => Cn({ priceFormatter: a(), product: void 0, totalFullPrice: e(j) || e(oe), totalDiscountedPrice: e(oe), quantity: x(), unitQuantity: null })), O = d(() => e(F)(s()(l().title))), ie = d(() => l().subtitle ? e(F)(s()(l().subtitle)) : ""), G = d(() => (function(re) {
      const { personalisationItems: Ce, product: Me, selectedVariantIds: Oe } = re;
      return Ce != null ? Ce : Oe.map((Ue, be) => ({ key: String(be), product: Me, variant: Me.variants.find((he) => he.id === Ue) || Me.variants[0] }));
    })({ personalisationItems: g(), product: i(), selectedVariantIds: u() })), A = d(() => e(G).map((re) => `${re.key}:${re.product.id}`)), ce = d(() => e(G).map((re) => `${re.key}:${re.product.id}:${re.variant.id}`).join("|")), ue = d(() => e(A).map((re) => Q.get(re) || "")), H = d(() => e(G).map((re, Ce) => ({ product: re.product, variant: re.variant, index: Ce })));
    tt(() => {
      l().id, f(), sn(() => {
        Q.clear(), f().forEach((re, Ce) => {
          re && e(A)[Ce] && Q.set(e(A)[Ce], re);
        });
      });
    }), tt(() => {
      if (!g()) return;
      const re = e(ce);
      sn(() => {
        if (re === C) return;
        const Ce = C === void 0;
        C = re, Ce && f().length <= e(A).length || pe(e(ue));
      });
    });
    const ee = d(() => e(ue).some((re) => re.trim() !== "")), ve = d(() => e(ue).map((re, Ce) => ({ value: re, index: Ce })).filter(({ value: re }) => re.trim() !== "")), D = d(() => x() === 1);
    var R;
    function de(re) {
      const Ce = e(A).map((Me, Oe) => {
        const Ue = re[Oe] || "";
        return Ue ? Q.set(Me, Ue) : Q.delete(Me), Ue;
      });
      te(W, !1), pe(Ce);
    }
    function pe(re) {
      var Ce;
      if (!l().variantGID) return;
      const Me = Xt(l().variantGID);
      if (!Me) return;
      const Oe = s()(l().valueLabel || "Value"), Ue = re.map((be, he) => ({ id: l().id, variantId: Me, text: be, valueLabel: Oe, productIndex: he, parentVariantId: g() ? e(G)[he].variant.id : void 0 })).filter((be) => be.text.trim() !== "");
      (Ce = b()) == null || Ce(Ue);
    }
    tt(() => {
      E.set(Zd({ required: l().required, itemCount: e(G).length, filledCount: e(ve).length }));
    }), R = () => E.set(fa), mn === null && ho(), Za(() => () => sn(R));
    var ne = { get productPersonalisation() {
      return l();
    }, set productPersonalisation(re) {
      l(re), _();
    }, get product() {
      return i();
    }, set product(re) {
      i(re), _();
    }, get selectedVariantIds() {
      return u();
    }, set selectedVariantIds(re = []) {
      u(re), _();
    }, get personalisationItems() {
      return g();
    }, set personalisationItems(re) {
      g(re), _();
    }, get quantity() {
      return x();
    }, set quantity(re) {
      x(re), _();
    }, get addPersonalisationModal() {
      return h();
    }, set addPersonalisationModal(re) {
      h(re), _();
    }, get onPersonalisationsChange() {
      return b();
    }, set onPersonalisationsChange(re) {
      b(re), _();
    }, get initialValues() {
      return f();
    }, set initialValues(re = []) {
      f(re), _();
    } }, J = lv(), K = _e(J);
    let ae;
    K.__click = [Uf, W], K.__keydown = [Zf, W];
    var xe = P(K), fe = P(xe), we = (re) => {
      var Ce = Jf(), Me = P(Ce);
      w(Ce), ke(() => {
        Ie(Me, "src", e(L)), Ie(Me, "height", l().imageSize || 0);
      }), p(re, Ce);
    }, ge = (re) => {
      var Ce = $e(), Me = _e(Ce), Oe = (Ue) => {
        var be = Yf(), he = P(be);
        w(be), ke(() => {
          Ie(he, "src", "data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M25.0476%206.95032C24.6473%206.55003%2024.1722%206.23251%2023.6492%206.01588C23.1262%205.79924%2022.5657%205.68774%2021.9996%205.68774C21.4335%205.68774%2020.873%205.79924%2020.35%206.01588C19.8271%206.23251%2019.3519%206.55003%2018.9516%206.95032L17.9932%207.90872L17.9788%207.89432L16.2828%209.59032L16.2972%209.60632L6.88921%2019.0143C6.06394%2019.8391%205.60007%2020.9579%205.59961%2022.1247V25.1999C5.59961%2025.5182%205.72604%2025.8234%205.95108%2026.0484C6.17612%2026.2735%206.48135%2026.3999%206.79961%2026.3999H9.87481C11.0416%2026.3995%2012.1604%2025.9356%2012.9852%2025.1103L25.0492%2013.0463C25.4495%2012.6461%2025.767%2012.1709%2025.9837%2011.6479C26.2003%2011.1249%2026.3118%2010.5644%2026.3118%209.99832C26.3118%209.43225%2026.2003%208.87172%2025.9837%208.34874C25.767%207.82576%2025.4495%207.35058%2025.0492%206.95032H25.0476ZM17.9932%2011.3023L8.58521%2020.7103C8.3995%2020.8961%208.25221%2021.1166%208.15173%2021.3593C8.05125%2021.602%207.99956%2021.8621%207.99961%2022.1247V23.9999H9.87481C10.4044%2023.9999%2010.9148%2023.7887%2011.2876%2023.4143L20.6956%2014.0063L17.9932%2011.3023ZM22.3932%2012.3087L23.3516%2011.3503C23.6865%2010.9871%2023.8678%2010.5084%2023.8578%2010.0144C23.8477%209.52049%2023.647%209.04957%2023.2977%208.70023C22.9484%208.35089%2022.4774%208.15019%2021.9835%208.14015C21.4896%208.1301%2021.0109%208.31147%2020.6476%208.64632L19.6908%209.60632L22.3932%2012.3087Z'%20fill='black'/%3e%3c/svg%3e"), Ie(he, "height", l().imageSize || 0);
        }), p(Ue, be);
      };
      T(Me, (Ue) => {
        e(I) && Ue(Oe);
      }, !0), p(re, Ce);
    };
    T(fe, (re) => {
      e(L) ? re(we) : re(ge, !1);
    });
    var U = V(fe, 2), X = P(U), se = (re) => {
      var Ce = $e();
      Lt(_e(Ce), 17, () => e(ve), ({ value: Me, index: Oe }) => Oe, (Me, Oe) => {
        var Ue = Kf(), be = P(Ue), he = (Ze) => {
          var je = tr();
          ke(() => pt(je, `#${e(Oe).index + 1}`)), p(Ze, je);
        };
        T(be, (Ze) => {
          e(D) || Ze(he);
        });
        var Ae = V(be, 2), Ke = P(Ae, !0);
        w(Ae), w(Ue), ke(() => pt(Ke, e(Oe).value)), p(Me, Ue);
      }), p(re, Ce);
    }, me = (re) => {
      var Ce = tv(), Me = _e(Ce), Oe = (he) => {
        var Ae = Xf();
        Ee(P(Ae), () => e(O)), w(Ae), p(he, Ae);
      };
      T(Me, (he) => {
        e(O) && he(Oe);
      });
      var Ue = V(Me, 2), be = (he) => {
        var Ae = ev();
        Ee(P(Ae), () => e(ie)), w(Ae), p(he, Ae);
      };
      T(Ue, (he) => {
        e(ie) && he(be);
      }), p(re, Ce);
    };
    T(X, (re) => {
      e(ee) ? re(se) : re(me, !1);
    }), w(U), w(xe);
    var ye = V(xe, 2), ze = P(ye), Te = (re) => {
      var Ce = rv(), Me = P(Ce);
      Ee(Me, () => a()(e(oe)));
      var Oe = V(Me, 2), Ue = (be) => {
        var he = nv(), Ae = P(he, !0);
        w(he), ke(() => pt(Ae, l().pricePerItemUnitLabel)), p(be, he);
      };
      T(Oe, (be) => {
        l().pricePerItemUnitLabel && be(Ue);
      }), w(Ce), p(re, Ce);
    };
    T(ze, (re) => {
      e(oe) > 0 && re(Te);
    });
    var Re = V(ze, 2), Ve = (re) => {
      var Ce = av();
      Ee(P(Ce), () => a()(e(j))), w(Ce), p(re, Ce);
    };
    T(Re, (re) => {
      e(v) && re(Ve);
    }), w(ye), w(K);
    var He = V(K, 2), Je = (re) => {
      Ql(re, { target: "body", children: (Ce, Me) => {
        var Oe = iv();
        sc(P(Oe), { get selectedVariants() {
          return e(H);
        }, get personalisationValues() {
          return e(ue);
        }, get addPersonalisationModal() {
          return h();
        }, get required() {
          return l().required;
        }, onConfirm: de, onClose: () => {
          te(W, !1);
        } }), w(Oe), p(Ce, Oe);
      }, $$slots: { default: !0 } });
    };
    T(He, (re) => {
      e(W) && re(Je);
    }), ke((re) => {
      ae = Rt(K, 1, "kaching-bundles__product-personalisation", null, ae, re), Ie(K, "data-product-personalisation-id", l().id), Nt(K, e(B));
    }, [() => ({ "kaching-bundles__product-personalisation--filled": e(ee), "kaching-bundles__product-personalisation--required-error": e(Z) })]), p(n, J);
    var qe = rt(ne);
    return c(), qe;
  }
  function sv(n, t, r) {
    const a = Number(n.target.value), s = t().find((o) => o.id === a);
    r()(s);
  }
  Wn(["click", "keydown"]), Ye(Mi, { productPersonalisation: {}, product: {}, selectedVariantIds: {}, personalisationItems: {}, quantity: {}, addPersonalisationModal: {}, onPersonalisationsChange: {}, initialValues: {} }, [], [], !0);
  var ov = (n) => n.stopPropagation(), cv = M("<option> </option>"), uv = M('<select class="kaching-bundles__bar-variant-select kaching-bundles__selling-plan-select"></select>');
  function ei(n, t) {
    nt(t, !0);
    const [r, a] = _t(), s = k(t, "sellingPlans", 7), o = k(t, "selectedSellingPlan", 7), c = k(t, "onChange", 7), l = Ot();
    var i, u = { get sellingPlans() {
      return s();
    }, set sellingPlans(h) {
      s(h), _();
    }, get selectedSellingPlan() {
      return o();
    }, set selectedSellingPlan(h) {
      o(h), _();
    }, get onChange() {
      return c();
    }, set onChange(h) {
      c(h), _();
    } }, g = uv();
    g.__change = [sv, s, c], g.__click = [ov], Lt(g, 21, s, (h) => h.id, (h, b) => {
      var f = cv(), y = P(f, !0);
      w(f);
      var m = {};
      ke(() => {
        var z;
        pt(y, e(b).name), m !== (m = e(b).id) && (f.value = (z = f.__value = e(b).id) != null ? z : "");
      }), p(h, f);
    }), w(g), Do(g), ke((h) => {
      var b;
      Ie(g, "aria-label", h), i !== (i = o().id) && (g.value = (b = g.__value = o().id) != null ? b : "", Ml(g, o().id));
    }, [() => De(l, "$translate", r)("system.subscription_plan")]), p(n, g);
    var x = rt(u);
    return a(), x;
  }
  Wn(["change", "click"]), Ye(ei, { sellingPlans: {}, selectedSellingPlan: {}, onChange: {} }, [], [], !0);
  var dv = Ln('<svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12.334 1 5 8.333 1.667 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>');
  function Ls(n) {
    p(n, dv());
  }
  Ye(Ls, {}, [], [], !0);
  var gv = M('<img alt="" class="kaching-bundles__upsell__image"/>'), hv = M('<div class="kaching-bundles__upsell__price"><!></div>'), pv = M('<div class="kaching-bundles__upsell__full-price"><!></div>'), bv = M('<div class="kaching-bundles__upsell__price"><!></div>'), fv = M('<div class="kaching-bundles__upsell__full-price"><!></div>'), vv = M('<div class="kaching-bundles__upsell__pricing-row kaching-bundles__upsell__pricing-row--secondary"><!> <!></div>'), _v = M('<div class="kaching-bundles__upsell__pricing-row kaching-bundles__upsell__pricing-row--main"><!> <!></div> <!>', 1), kv = M('<div class="kaching-bundles__upsell__price"><!></div>'), mv = M('<div class="kaching-bundles__upsell__full-price"><!></div>'), xv = M('<div class="kaching-bundles__upsell__unit-price"><!> </div>'), yv = M('<div class="kaching-bundles__upsell__pricing-row kaching-bundles__upsell__pricing-row--main"><!> <!></div> <div class="kaching-bundles__upsell__pricing-row kaching-bundles__upsell__pricing-row--secondary"><!></div>', 1), wv = M('<div class="kaching-bundles__upsell__price"><!></div>'), Pv = M('<div class="kaching-bundles__upsell__full-price"><!></div>'), Sv = M("<!> <!>", 1), Bv = M('<div><!> <div class="kaching-bundles__upsell__main"><!> <!> <div class="kaching-bundles__upsell__content"><!> <!> <!></div></div> <div class="kaching-bundles__upsell__pricing"><!></div></div>');
  function fg(n, t) {
    nt(t, !0);
    const r = () => De(S, "$config", o), a = () => De(m, "$formatPrice", o), s = () => De(y, "$translate", o), [o, c] = _t();
    let l = k(t, "dealBlock", 7), i = k(t, "dealBarId", 7), u = k(t, "upsell", 7), g = k(t, "product", 7), x = k(t, "dealBarSelected", 7, !1), h = k(t, "dealSellingPlan", 7), b = k(t, "sets", 7), f = k(t, "onChange", 7);
    const y = Ot(), m = Bn(), z = jn(), S = $n();
    let $ = Ge(ut(u().preselected)), E = Ge(void 0), q = Ge(void 0);
    const W = d(() => u().variantGIDs ? u().variantGIDs.map(Xt) : g().variants.map((X) => X.id)), Q = d(() => ({ ...g(), variants: g().variants.filter((X) => (r().preview || X.availableForSale) && e(W).includes(X.id)) })), C = d(() => (function(X, se, me) {
      if (se !== void 0) return se;
      const ye = X.defaultVariantGID ? Xt(X.defaultVariantGID) : void 0;
      if (ye !== void 0 && (me != null && me.variants.some((ze) => ze.id === ye))) return ye;
      if (me != null && me.availableForSale && me.variants.length > 0) return me.variants[0].id;
    })(u(), e(E), e(Q))), L = d(() => e(Q).variants.find((X) => X.id === e(C))), I = d(() => De(z, "$getMediaImageUrl", o)(u().mediaImageGID)), N = d(() => ((X, se) => {
      const { fonts: me, colors: ye, cornerRadius: ze } = X;
      return Sn({ "kaching-upsell-background-color": ye.upsellBackground && Ne(ye.upsellBackground), "kaching-upsell-text-color": ye.upsellText && Ne(ye.upsellText), "kaching-upsell-selected-background-color": ye.upsellSelectedBackground && Ne(ye.upsellSelectedBackground), "kaching-upsell-selected-text-color": ye.upsellSelectedText && Ne(ye.upsellSelectedText), "kaching-upsell-font-size": me.upsell && me.upsell.size + "px", "kaching-upsell-font-weight": me.upsell && fr(me.upsell.style), "kaching-upsell-font-style": me.upsell && vr(me.upsell.style), "kaching-upsell-image-border-radius": (ze || 0) / 2 + "px", "kaching-upsell-image-height": se.imageSize + "px" });
    })(l(), u())), Y = d(() => g().url ? `${g().url}?variant=${e(C)}` : void 0), oe = d(() => l().priceRounding ? { perItem: l().showPricesPerItem, precision: l().priceRoundingPrecision, v2: r().featureFlags.price_rounding_v2 || !1 } : void 0), j = d(() => u().quantity * b()), v = d(() => (function(X) {
      if (!X) return 0;
      let se = X.price;
      return l().useProductCompareAtPrice && X.compareAtPrice && (se = Math.max(se, X.compareAtPrice)), se * e(j);
    })(e(L))), B = d(() => Math.ceil(e(v) / e(j))), Z = d(() => {
      var X;
      return (X = u().subscriptionEnabled) == null || X;
    }), F = d(() => {
      var X;
      return (X = u().subscriptionType) != null ? X : "deal";
    }), O = d(() => {
      if (!e(Z) || e(F) !== "always" || !e(L)) return [];
      const X = new Set(e(L).sellingPlans.map((se) => se.id));
      return g().sellingPlans.filter((se) => X.has(se.id));
    }), ie = d(() => e(O).find((X) => X.id === e(q)) || e(O)[0]);
    tt(() => {
      var X;
      e(O).some((se) => {
        var me;
        return se.id === ((me = h()) == null ? void 0 : me.id);
      }) && te(q, (X = h()) == null ? void 0 : X.id, !0);
    });
    const G = d(() => {
      if (e(L) && e(Z))
        return e(F) === "deal" ? h() ? dr(g(), e(L), h()) : void 0 : e(ie);
    }), A = d(() => Ta({ discountType: u().discountType, discountValue: u().discountValue, discountQuantity: u().quantity, variantQuantities: e(L) ? [{ variant: e(L), quantity: e(j) }] : [], currencyRate: r().currencyRate, priceRounding: e(oe), sellingPlan: e(G), onAmountDiscountExceedsPrice: Or })), ce = d(() => Math.ceil(e(A) / e(j))), ue = d(() => e(v) > e(A)), H = d(() => e(L) && No(e(L))), ee = d(() => e(L) ? Er([{ variant: e(L), quantity: e(j) }]) : null), ve = d(() => e(ee) ? e(A) / e(ee) : null), D = d(() => Cn({ priceFormatter: a(), product: g(), totalFullPrice: e(v), totalDiscountedPrice: e(A), quantity: e(j), unitQuantity: e(ee), sellingPlan: e(G) })), R = d(() => e(D)(s()(u().text))), de = d(() => ((X, se, me) => X.blockLayout !== "vertical" ? [] : Fs(X).filter((ye) => ye.attachedTo.type === "barUpsell" && ye.attachedTo.dealBarId === se && ye.attachedTo.upsellId === me))(l(), i(), u().id).map((X) => Ka(X, s(), e(D)))), pe = d(() => Xa(e(de))), ne = d(() => e(pe).positions.size > 0);
    function J(X) {
      te(E, X, !0);
    }
    function K() {
      x() && te($, !e($));
    }
    yr(() => {
      u().productGID, te(E, void 0);
    }), tt(() => {
      if (e(L) && g().availableForSale && e(j)) {
        const X = e($), se = e(G);
        sn(() => {
          f()({ variant: X ? e(L) : null, product: X ? g() : null, discountedPrice: X ? e(A) : 0, fullPrice: X ? e(v) : 0, sellingPlan: X ? se : void 0 });
        });
      }
    });
    const ae = d(() => !g().availableForSale || g().variants.filter((X) => X.availableForSale && e(W).includes(X.id)).length === 0);
    var xe = { get dealBlock() {
      return l();
    }, set dealBlock(X) {
      l(X), _();
    }, get dealBarId() {
      return i();
    }, set dealBarId(X) {
      i(X), _();
    }, get upsell() {
      return u();
    }, set upsell(X) {
      u(X), _();
    }, get product() {
      return g();
    }, set product(X) {
      g(X), _();
    }, get dealBarSelected() {
      return x();
    }, set dealBarSelected(X = !1) {
      x(X), _();
    }, get dealSellingPlan() {
      return h();
    }, set dealSellingPlan(X) {
      h(X), _();
    }, get sets() {
      return b();
    }, set sets(X) {
      b(X), _();
    }, get onChange() {
      return f();
    }, set onChange(X) {
      f(X), _();
    } }, fe = $e(), we = _e(fe), ge = (X) => {
      var se = Bv();
      let me, ye;
      var ze = P(se);
      Lt(ze, 17, () => e(de), (je) => je.id, (je, lt) => {
        Va(je, { get badge() {
          return e(lt);
        }, get blockLayout() {
          return l().blockLayout;
        } });
      });
      var Te = V(ze, 2), Re = P(Te), Ve = (je) => {
        {
          let lt = d(() => ["kaching-bundles__upsell__checkbox", e($) && "kaching-bundles__upsell__checkbox--selected"]);
          an(je, { element: "span", get class() {
            return e(lt);
          }, onclick: K, children: (Xe, gt) => {
            var ft = $e(), Bt = _e(ft), kt = (zt) => {
              Ls(zt);
            };
            T(Bt, (zt) => {
              e($) && zt(kt);
            }), p(Xe, ft);
          }, $$slots: { default: !0 } });
        }
      };
      T(Re, (je) => {
        x() && je(Ve);
      });
      var He = V(Re, 2), Je = (je) => {
        {
          let lt = d(() => x() ? e(Y) : void 0);
          ur(je, { get url() {
            return e(lt);
          }, class: "kaching-bundles__upsell__link", children: (Xe, gt) => {
            var ft = gv();
            ke(() => {
              var Bt;
              Ie(ft, "src", e(I) || ((Bt = e(L)) == null ? void 0 : Bt.image) || g().image), Ie(ft, "height", u().imageSize);
            }), p(Xe, ft);
          }, $$slots: { default: !0 } });
        }
      };
      T(He, (je) => {
        u().imageSize > 0 && je(Je);
      });
      var qe = V(He, 2), re = P(qe), Ce = (je) => {
        an(je, { element: "span", class: "kaching-bundles__upsell__text", onclick: K, children: (lt, Xe) => {
          var gt = $e();
          Ee(_e(gt), () => e(R)), p(lt, gt);
        }, $$slots: { default: !0 } });
      };
      T(re, (je) => {
        e(R) && je(Ce);
      });
      var Me = V(re, 2), Oe = (je) => {
        nr(je, { get product() {
          return e(Q);
        }, get selectedVariantId() {
          return e(C);
        }, onChange: J });
      };
      T(Me, (je) => {
        x() && e(Q) && e(Q).variants.length > 1 && e(C) && je(Oe);
      });
      var Ue = V(Me, 2), be = (je) => {
        ei(je, { get sellingPlans() {
          return e(O);
        }, get selectedSellingPlan() {
          return e(ie);
        }, onChange: (lt) => te(q, lt.id, !0) });
      };
      T(Ue, (je) => {
        x() && e($) && e(O).length > 1 && e(ie) && je(be);
      }), w(qe), w(Te);
      var he = V(Te, 2), Ae = P(he), Ke = (je) => {
        var lt = _v(), Xe = _e(lt), gt = P(Xe);
        it(gt, () => e(ce), (Vt) => {
          var jt = hv();
          Ee(P(jt), () => a()(e(ce))), w(jt), p(Vt, jt);
        });
        var ft = V(gt, 2), Bt = (Vt) => {
          var jt = $e();
          it(_e(jt), () => e(B), (dn) => {
            var bn = pv();
            Ee(P(bn), () => a()(e(B))), w(bn), p(dn, bn);
          }), p(Vt, jt);
        };
        T(ft, (Vt) => {
          e(ue) && Vt(Bt);
        }), w(Xe);
        var kt = V(Xe, 2), zt = (Vt) => {
          var jt = vv(), dn = P(jt);
          it(dn, () => e(A), (Se) => {
            var Le = bv();
            Ee(P(Le), () => a()(e(A))), w(Le), p(Se, Le);
          });
          var bn = V(dn, 2), In = (Se) => {
            var Le = $e();
            it(_e(Le), () => e(v), (ct) => {
              var Ct = fv();
              Ee(P(Ct), () => a()(e(v))), w(Ct), p(ct, Ct);
            }), p(Se, Le);
          };
          T(bn, (Se) => {
            e(ue) && Se(In);
          }), w(jt), p(Vt, jt);
        };
        T(kt, (Vt) => {
          e(j) > 1 && Vt(zt);
        }), p(je, lt);
      }, Ze = (je) => {
        var lt = $e(), Xe = _e(lt), gt = (Bt) => {
          var kt = yv(), zt = _e(kt), Vt = P(zt);
          it(Vt, () => e(A), (In) => {
            var Se = kv();
            Ee(P(Se), () => a()(l().showPricesPerItem ? e(ce) : e(A))), w(Se), p(In, Se);
          });
          var jt = V(Vt, 2), dn = (In) => {
            var Se = $e();
            it(_e(Se), () => e(v), (Le) => {
              var ct = mv();
              Ee(P(ct), () => a()(l().showPricesPerItem ? e(B) : e(v))), w(ct), p(Le, ct);
            }), p(In, Se);
          };
          T(jt, (In) => {
            e(ue) && In(dn);
          }), w(zt);
          var bn = V(zt, 2);
          it(P(bn), () => e(ve), (In) => {
            var Se = xv(), Le = P(Se);
            Ee(Le, () => a()(e(ve), { preserveDecimals: !0 }));
            var ct = V(Le);
            w(Se), ke(() => {
              var Ct;
              return pt(ct, ` / ${(Ct = e(H)) != null ? Ct : ""}`);
            }), p(In, Se);
          }), w(bn), p(Bt, kt);
        }, ft = (Bt) => {
          var kt = Sv(), zt = _e(kt);
          it(zt, () => e(A), (dn) => {
            var bn = wv();
            Ee(P(bn), () => a()(l().showPricesPerItem ? e(ce) : e(A))), w(bn), p(dn, bn);
          });
          var Vt = V(zt, 2), jt = (dn) => {
            var bn = $e();
            it(_e(bn), () => e(v), (In) => {
              var Se = Pv();
              Ee(P(Se), () => a()(l().showPricesPerItem ? e(B) : e(v))), w(Se), p(In, Se);
            }), p(dn, bn);
          };
          T(Vt, (dn) => {
            e(ue) && dn(jt);
          }), p(Bt, kt);
        };
        T(Xe, (Bt) => {
          e(ve) && e(H) && !r().ignoreUnitPrice ? Bt(gt) : Bt(ft, !1);
        }, !0), p(je, lt);
      };
      T(Ae, (je) => {
        l().showBothPrices ? je(Ke) : je(Ze, !1);
      }), w(he), w(se), ke((je, lt) => {
        me = Rt(se, 1, "kaching-bundles__upsell", null, me, je), Ie(se, "data-upsell-id", u().id), ye = Nt(se, e(N), ye, lt);
      }, [() => ({ "kaching-bundles__upsell--out-of-stock": r().preview && e(ae), "kaching-bundles__upsell--badge-border-all": e(pe).positions.has("all"), "kaching-bundles__upsell--badge-border-top": e(pe).positions.has("top"), "kaching-bundles__upsell--badge-border-bottom": e(pe).positions.has("bottom"), "kaching-bundles__upsell--badge-border-left": e(pe).positions.has("left"), "kaching-bundles__upsell--badge-border-right": e(pe).positions.has("right") }), () => ({ "--badge-border-thickness": e(ne) ? `${e(pe).thickness}px` : void 0, "--badge-border-gap": e(ne) ? `${e(pe).gap}px` : void 0, "--badge-border-gap-border": e(pe).gap ? "1px solid var(--bar-border-color, rgba(0, 0, 0, 0.3))" : "none", "--badge-border-min-length": e(pe).sideLength ? `${e(pe).sideLength}px` : void 0 })]), p(X, se);
    };
    T(we, (X) => {
      !(e(L) || r().preview && e(ae)) || u().visibleOnlyWhenDealBarSelected && !x() || X(ge);
    }), p(n, fe);
    var U = rt(xe);
    return c(), U;
  }
  Ye(fg, { dealBlock: {}, dealBarId: {}, upsell: {}, product: {}, dealBarSelected: {}, dealSellingPlan: {}, sets: {}, onChange: {} }, [], [], !0);
  var Cv = M('<div class="kaching-bundles__free-gift__divider"></div>'), Iv = M("<!> <!>", 1);
  function tl(n, t) {
    nt(t, !0);
    const r = () => De(f, "$config", a), [a, s] = _t();
    let o = k(t, "dealBlock", 7), c = k(t, "dealBarId", 7), l = k(t, "upsells", 7), i = k(t, "otherProducts", 7), u = k(t, "complementaryProducts", 7), g = k(t, "dealBarSelected", 7), x = k(t, "dealSellingPlan", 7), h = k(t, "sets", 7, 1), b = k(t, "onChange", 7);
    const f = $n();
    let y = Ge(ut({}));
    const m = d(() => r().preview ? i() : i().map(Fr)), z = d(() => r().preview ? u() : u().map(Fr)), S = Math.floor(1e3 * Math.random()), $ = d(() => l().flatMap((Q, C) => {
      if (Q.productSource === "complementary") {
        const I = e(z)[(C + S) % (e(z).length || 1)];
        return I && (r().preview || I.availableForSale) ? { upsell: Q, product: I } : [];
      }
      if (!Q.productGID) return [];
      const L = e(m).find((I) => I.id === Xt(Q.productGID));
      if (!L) return [];
      if (!r().preview) {
        if (!L.availableForSale) return [];
        const I = Q.variantGIDs ? Q.variantGIDs.map(Xt) : L.variants.map((N) => N.id);
        if (!L.variants.some((N) => N.availableForSale && I.includes(N.id))) return [];
      }
      return { upsell: Q, product: L };
    }));
    var E = { get dealBlock() {
      return o();
    }, set dealBlock(Q) {
      o(Q), _();
    }, get dealBarId() {
      return c();
    }, set dealBarId(Q) {
      c(Q), _();
    }, get upsells() {
      return l();
    }, set upsells(Q) {
      l(Q), _();
    }, get otherProducts() {
      return i();
    }, set otherProducts(Q) {
      i(Q), _();
    }, get complementaryProducts() {
      return u();
    }, set complementaryProducts(Q) {
      u(Q), _();
    }, get dealBarSelected() {
      return g();
    }, set dealBarSelected(Q) {
      g(Q), _();
    }, get dealSellingPlan() {
      return x();
    }, set dealSellingPlan(Q) {
      x(Q), _();
    }, get sets() {
      return h();
    }, set sets(Q = 1) {
      h(Q), _();
    }, get onChange() {
      return b();
    }, set onChange(Q) {
      b(Q), _();
    } }, q = $e();
    Lt(_e(q), 19, () => e($), ({ upsell: Q, product: C }) => Q.id, (Q, C, L) => {
      let I = () => e(C).upsell;
      var N = Iv(), Y = _e(N);
      fg(Y, { get dealBarId() {
        return c();
      }, get dealBlock() {
        return o();
      }, get upsell() {
        return I();
      }, get product() {
        return e(C).product;
      }, get dealBarSelected() {
        return g();
      }, get dealSellingPlan() {
        return x();
      }, get sets() {
        return h();
      }, onChange: (v) => (function(B, Z) {
        const { variant: F, product: O, discountedPrice: ie, fullPrice: G, sellingPlan: A } = Z;
        F && O ? e(y)[B] = { variant: F, product: O, discountedPrice: ie, fullPrice: G, sellingPlan: A } : delete e(y)[B];
        const ce = l().filter((ue) => ue.id in e(y)).map((ue) => ({ id: ue.id, variant: e(y)[ue.id].variant, product: e(y)[ue.id].product, quantity: ue.quantity * h(), discountedPrice: e(y)[ue.id].discountedPrice, fullPrice: e(y)[ue.id].fullPrice, sellingPlan: e(y)[ue.id].sellingPlan }));
        b()(ce);
      })(I().id, v) });
      var oe = V(Y, 2), j = (v) => {
        p(v, Cv());
      };
      T(oe, (v) => {
        e(L) < e($).length - 1 && v(j);
      }), p(Q, N);
    }), p(n, q);
    var W = rt(E);
    return s(), W;
  }
  Ye(tl, { dealBlock: {}, dealBarId: {}, upsells: {}, otherProducts: {}, complementaryProducts: {}, dealBarSelected: {}, dealSellingPlan: {}, sets: {}, onChange: {} }, [], [], !0);
  var Mv = M('<span class="kaching-bundles__bar-price__unit-label"><!></span>'), zv = M('<div class="kaching-bundles__bar-price"><!> <!></div>');
  function va(n, t) {
    nt(t, !0);
    const r = () => De(i, "$translate", a), [a, s] = _t(), o = k(t, "amount", 7), c = k(t, "showPricesPerItem", 7), l = k(t, "unitLabel", 7, ""), i = Ot(), u = Bn();
    var g = { get amount() {
      return o();
    }, set amount(m) {
      o(m), _();
    }, get showPricesPerItem() {
      return c();
    }, set showPricesPerItem(m) {
      c(m), _();
    }, get unitLabel() {
      return l();
    }, set unitLabel(m = "") {
      l(m), _();
    } }, x = zv(), h = P(x);
    Ee(h, () => De(u, "$formatPrice", a)(o()));
    var b = V(h, 2), f = (m) => {
      var z = Mv();
      Ee(P(z), () => r()(l())), w(z), p(m, z);
    };
    T(b, (m) => {
      c() && l() && m(f);
    }), w(x), ke((m) => Ie(x, "data-a11y-label", m), [() => r()("system.price")]), p(n, x);
    var y = rt(g);
    return s(), y;
  }
  Ye(va, { amount: {}, showPricesPerItem: {}, unitLabel: {} }, [], [], !0);
  const vg = "variantBadges";
  function _g(n = []) {
    const t = Kr(kg(n));
    return Ma(vg, t), { setVariantBadges: (r) => {
      t.set(kg(r));
    } };
  }
  function kg(n) {
    const t = new Map(n.map((r) => [r.variantId, r.badgeHtml]));
    return (r) => r === void 0 ? void 0 : t.get(r);
  }
  var $v = M('<div class="kaching-bundles__low-stock-alert"><!></div>');
  function mg(n, t) {
    nt(t, !0);
    const [r, a] = _t(), s = k(t, "lowStockAlert", 7), o = k(t, "inventoryQuantity", 7), c = Ot(), l = d(() => {
      return f = De(c, "$translate", r)(s().message), y = o() ? { stock: o() } : {}, f.replace(/\{\{\s*(\w+)\s*\}\}/g, (m, z) => z in y ? String(y[z]) : "");
      var f, y;
    }), i = d(() => ((f) => {
      const { textColor: y } = f;
      return Sn({ "kaching-bundles-low-stock-alert-text-color": Ne(y) });
    })(s()));
    var u = { get lowStockAlert() {
      return s();
    }, set lowStockAlert(f) {
      s(f), _();
    }, get inventoryQuantity() {
      return o();
    }, set inventoryQuantity(f) {
      o(f), _();
    } }, g = $e(), x = _e(g), h = (f) => {
      var y = $v();
      Ee(P(y), () => e(l)), w(y), ke(() => Nt(y, e(i))), p(f, y);
    };
    T(x, (f) => {
      o() && o() > 0 && o() < s().threshold && f(h);
    }), p(n, g);
    var b = rt(u);
    return a(), b;
  }
  Ye(mg, { lowStockAlert: {}, inventoryQuantity: {} }, [], [], !0);
  var Dv = M("<div><!></div>");
  function qa(n, t) {
    nt(t, !0);
    const [r, a] = _t(), s = k(t, "dealBlock", 7), o = k(t, "variant", 7), c = (function() {
      const f = Ia(vg);
      if (!f) throw new Error("getVariantBadges must be called within a component tree that has setupVariantBadges initialized");
      return f;
    })(), l = d(() => {
      var f;
      return De(c, "$variantBadgeLookup", r)((f = o()) == null ? void 0 : f.id);
    });
    var i = { get dealBlock() {
      return s();
    }, set dealBlock(f) {
      s(f), _();
    }, get variant() {
      return o();
    }, set variant(f) {
      o(f), _();
    } }, u = $e(), g = _e(u), x = (f) => {
      var y = Dv();
      Ee(P(y), () => e(l)), w(y), p(f, y);
    }, h = (f) => {
      var y = $e(), m = _e(y), z = (S) => {
        {
          let $ = d(() => {
            var E, q;
            return (q = (E = o()) == null ? void 0 : E.inventoryQuantity) != null ? q : null;
          });
          mg(S, { get lowStockAlert() {
            return s().lowStockAlert;
          }, get inventoryQuantity() {
            return e($);
          } });
        }
      };
      T(m, (S) => {
        s().lowStockAlertEnabled && s().lowStockAlert && S(z);
      }, !0), p(f, y);
    };
    T(g, (f) => {
      e(l) ? f(x) : f(h, !1);
    }), p(n, u);
    var b = rt(i);
    return a(), b;
  }
  Ye(qa, { dealBlock: {}, variant: {} }, [], [], !0);
  var Av = M('<div class="kaching-bundles__bar-sold-out-badge"><!></div>');
  function nl(n, t) {
    nt(t, !0);
    const [r, a] = _t(), s = k(t, "showAsSoldOut", 7), o = k(t, "replaceLiquid", 7), c = Ot(), l = d(() => o()(De(c, "$translate", r)(s().label)));
    var i = { get showAsSoldOut() {
      return s();
    }, set showAsSoldOut(x) {
      s(x), _();
    }, get replaceLiquid() {
      return o();
    }, set replaceLiquid(x) {
      o(x), _();
    } }, u = Av();
    Ee(P(u), () => e(l)), w(u), p(n, u);
    var g = rt(i);
    return a(), g;
  }
  Ye(nl, { showAsSoldOut: {}, replaceLiquid: {} }, [], [], !0);
  const Wl = (n) => {
    const { opacity: t, backgroundColor: r, textColor: a, textSize: s } = n;
    return Sn({ "kaching-bundles-show-as-sold-out-opacity": t.toString(), "kaching-bundles-show-as-sold-out-background-color": Ne(r), "kaching-bundles-show-as-sold-out-text-color": Ne(a), "kaching-bundles-show-as-sold-out-text-size": s + "px" });
  };
  var Tv = M('<img alt="Decrease"/>'), Vv = M('<img alt="Increase"/>'), qv = M('<div class="kaching-bundles__quantity-selector"><!> <input type="number" class="kaching-bundles__quantity-selector__input" step="1"/> <!></div>');
  function Hl(n, t) {
    nt(t, !0);
    const [r, a] = _t();
    let s = k(t, "value", 7), o = k(t, "onChange", 7), c = k(t, "min", 7, 1);
    const l = Ot(), i = d(() => s() <= c());
    var u = { get value() {
      return s();
    }, set value(f) {
      s(f), _();
    }, get onChange() {
      return o();
    }, set onChange(f) {
      o(f), _();
    }, get min() {
      return c();
    }, set min(f = 1) {
      c(f), _();
    } }, g = qv(), x = P(g);
    {
      let f = d(() => ["kaching-bundles__quantity-selector__button", e(i) && "kaching-bundles__quantity-selector__button--disabled"]);
      an(x, { element: "div", get class() {
        return e(f);
      }, onclick: function(y) {
        y.stopPropagation(), o()(Math.max(s() - 1, c()));
      }, get disabled() {
        return e(i);
      }, children: (y, m) => {
        var z = Tv();
        ke(() => Ie(z, "src", Od)), p(y, z);
      }, $$slots: { default: !0 } });
    }
    var h = V(x, 2);
    Da(h), an(V(h, 2), { element: "div", class: "kaching-bundles__quantity-selector__button", onclick: function(f) {
      f.stopPropagation(), o()(s() + 1);
    }, children: (f, y) => {
      var m = Vv();
      ke(() => Ie(m, "src", Fd)), p(f, m);
    }, $$slots: { default: !0 } }), w(g), ke((f) => {
      Ie(h, "aria-label", f), ki(h, s()), Ie(h, "min", c());
    }, [() => De(l, "$translate", r)("system.quantity")]), _s("blur", h, function(f) {
      const y = f.target, m = parseInt(y.value);
      o()(isNaN(m) ? c() : Math.max(m, c()));
    }), p(n, g);
    var b = rt(u);
    return a(), b;
  }
  function Gv(n, t) {
    n.target === n.currentTarget && t()();
  }
  Ye(Hl, { value: {}, onChange: {}, min: {} }, [], [], !0);
  var Ov = M('<div class="kaching-bundles"><div class="kaching-bundles__choose-multiple-gifts-modal" role="none"><div class="kaching-bundles__choose-multiple-gifts-modal__content"><!></div></div></div>');
  function xg(n, t) {
    nt(t, !0);
    const r = k(t, "dealBlock", 7), a = k(t, "multipleGiftsSelector", 7), s = k(t, "products", 23, () => []), o = k(t, "initialSelectedGifts", 7), c = k(t, "isOpen", 7), l = k(t, "onConfirm", 7), i = k(t, "onClose", 7);
    var u = { get dealBlock() {
      return r();
    }, set dealBlock(b) {
      r(b), _();
    }, get multipleGiftsSelector() {
      return a();
    }, set multipleGiftsSelector(b) {
      a(b), _();
    }, get products() {
      return s();
    }, set products(b = []) {
      s(b), _();
    }, get initialSelectedGifts() {
      return o();
    }, set initialSelectedGifts(b) {
      o(b), _();
    }, get isOpen() {
      return c();
    }, set isOpen(b) {
      c(b), _();
    }, get onConfirm() {
      return l();
    }, set onConfirm(b) {
      l(b), _();
    }, get onClose() {
      return i();
    }, set onClose(b) {
      i(b), _();
    } }, g = $e(), x = _e(g), h = (b) => {
      Ql(b, { target: "body", children: (f, y) => {
        var m = Ov(), z = P(m);
        z.__click = [Gv, i];
        var S = P(z);
        Qo(P(S), { get dealBlock() {
          return r();
        }, get multipleGiftsSelector() {
          return a();
        }, get products() {
          return s();
        }, get initialSelectedGifts() {
          return o();
        }, get onConfirm() {
          return l();
        }, get onClose() {
          return i();
        } }), w(S), w(z), w(m), ke(($) => Nt(z, $), [() => (function($) {
          var E;
          return Sn({ "kaching-choose-multiple-gifts-overlay-color": Ne(((E = $.chooseMultipleGiftsModal) == null ? void 0 : E.overlayColor) || Bb) });
        })(r())]), p(f, m);
      }, $$slots: { default: !0 } });
    };
    return T(x, (b) => {
      c() && b(h);
    }), p(n, g), rt(u);
  }
  Wn(["click"]), Ye(xg, { dealBlock: {}, multipleGiftsSelector: {}, products: {}, initialSelectedGifts: {}, isOpen: {}, onConfirm: {}, onClose: {} }, [], [], !0);
  var Fv = Ln('<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.00065 5.33337V10.6667M5.33398 8.00004H10.6673M14.6673 8.00004C14.6673 11.6819 11.6825 14.6667 8.00065 14.6667C4.31875 14.6667 1.33398 11.6819 1.33398 8.00004C1.33398 4.31814 4.31875 1.33337 8.00065 1.33337C11.6825 1.33337 14.6673 4.31814 14.6673 8.00004Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>');
  function yg(n) {
    p(n, Fv());
  }
  Ye(yg, {}, [], [], !0);
  var Ev = M('<img alt="" class="kaching-bundles__multiple-gifts-selector__photo"/>'), Lv = M('<span class="kaching-bundles__multiple-gifts-selector__photo-count"> </span>'), jv = M('<div class="kaching-bundles__multiple-gifts-selector__photos"><!> <!></div>'), Rv = M('<img alt="" class="kaching-bundles__free-gift__image"/>'), Nv = M('<div class="kaching-bundles__free-gift__image"></div>'), Qv = M('<span class="kaching-bundles__free-gift__text"><!></span>'), Wv = M('<span class="kaching-bundles__free-gift__add-button"><!></span>'), Hv = M('<div class="kaching-bundles__free-gift__full-price"><!></div>'), Uv = M('<div class="kaching-bundles__multiple-gifts-selector kaching-bundles__free-gift"><!> <div class="kaching-bundles__free-gift__main"><!> <span class="kaching-bundles__free-gift__content"><!> <!></span></div> <!> <!></div>');
  function wg(n, t) {
    nt(t, !0);
    const r = () => De(b, "$formatPrice", s), a = () => De(f, "$translate", s), [s, o] = _t();
    let c = k(t, "dealBlock", 7), l = k(t, "multipleGiftsSelector", 7), i = k(t, "selectedVariants", 7), u = k(t, "otherProducts", 7), g = k(t, "onConfirm", 7), x = Ge(!1);
    const h = d(() => (l().products || []).flatMap((D) => {
      const R = Xt(D.id), de = u().find((ne) => ne.id === R);
      if (!de || !de.availableForSale) return [];
      const pe = Fr(de);
      if (D.variantGIDs && D.variantGIDs.length > 0) {
        const ne = D.variantGIDs.map(Xt), J = pe.variants.filter((K) => ne.includes(K.id));
        return J.length > 0 ? { ...pe, variants: J } : [];
      }
      return pe;
    })), b = Bn(), f = Ot(), y = jn(), m = d(() => nc({ dealBlock: c(), imageSize: l().imageSize })), z = d(() => {
      if (l().mediaImageGID) return De(y, "$getMediaImageUrl", s)(l().mediaImageGID);
    }), S = d(() => l().showProductPhotos === !0), $ = d(() => i().flatMap((D) => Array.from({ length: D.quantity }, () => D.variant.image || D.product.image)).filter((D) => !!D)), E = d(() => e($).slice(0, 3)), q = d(() => e($).length - e(E).length), W = d(() => i().reduce((D, R) => D + R.quantity, 0)), Q = d(() => e(W) >= l().maxQuantity), C = d(() => (function(D, R) {
      if (!R.length) return 0;
      let de = R.reduce((pe, ne) => pe + ne.fullPrice * ne.quantity, 0);
      return R.some((pe) => pe.variant.compareAtPrice) && D.useProductCompareAtPrice && (de = Math.max(de, R.reduce((pe, ne) => pe + (ne.variant.compareAtPrice || 0), 0))), de;
    })(c(), i())), L = d(() => new Map((l().products || []).flatMap((D) => {
      const R = u().find((de) => de.id === Xt(D.id));
      return R ? [[R.id, R]] : [];
    }))), I = d(() => i().flatMap((D) => Array.from({ length: D.quantity }, () => D.product.title))), N = d(() => Cn({ priceFormatter: r(), product: void 0, products: e(L), selectedProductTitles: e(I), totalFullPrice: e(C), totalDiscountedPrice: 0, quantity: e(W), unitQuantity: null })), Y = d(() => e(Q) ? e(N)(a()(l().textAfterSelection)) : e(N)(a()(l().textBeforeSelection)));
    var oe = { get dealBlock() {
      return c();
    }, set dealBlock(D) {
      c(D), _();
    }, get multipleGiftsSelector() {
      return l();
    }, set multipleGiftsSelector(D) {
      l(D), _();
    }, get selectedVariants() {
      return i();
    }, set selectedVariants(D) {
      i(D), _();
    }, get otherProducts() {
      return u();
    }, set otherProducts(D) {
      u(D), _();
    }, get onConfirm() {
      return g();
    }, set onConfirm(D) {
      g(D), _();
    } }, j = Uv(), v = P(j);
    {
      let D = d(() => {
        var R;
        return (R = e(Y)) == null ? void 0 : R.replace(/<[^>]*>/g, "");
      });
      an(v, { element: "span", class: "kaching-bundles__multiple-gifts-selector__clickable-overlay", get "aria-label"() {
        return e(D);
      }, onclick: () => te(x, !0) });
    }
    var B = V(v, 2), Z = P(B), F = (D) => {
      var R = jv(), de = P(R);
      Lt(de, 17, () => e(E), Yr, (J, K) => {
        var ae = Ev();
        ke(() => Ie(ae, "src", e(K))), p(J, ae);
      });
      var pe = V(de, 2), ne = (J) => {
        var K = Lv(), ae = P(K);
        w(K), ke(() => {
          var xe;
          return pt(ae, `+${(xe = e(q)) != null ? xe : ""}`);
        }), p(J, K);
      };
      T(pe, (J) => {
        e(q) > 0 && J(ne);
      }), w(R), p(D, R);
    }, O = (D) => {
      var R = $e(), de = _e(R), pe = (J) => {
        var K = Rv();
        ke(() => {
          Ie(K, "src", e(z)), Ie(K, "width", l().imageSize || 0), Ie(K, "height", l().imageSize || 0);
        }), p(J, K);
      }, ne = (J) => {
        var K = $e(), ae = _e(K), xe = (fe) => {
          var we = Nv();
          let ge;
          ke((U) => ge = Nt(we, "", ge, U), [() => {
            var U;
            return { height: `${(U = l().imageSize) != null ? U : ""}px` };
          }]), p(fe, we);
        };
        T(ae, (fe) => {
          l().imageSize && fe(xe);
        }, !0), p(J, K);
      };
      T(de, (J) => {
        e(z) ? J(pe) : J(ne, !1);
      }, !0), p(D, R);
    };
    T(Z, (D) => {
      e(S) && e(E).length > 0 ? D(F) : D(O, !1);
    });
    var ie = V(Z, 2), G = P(ie), A = (D) => {
      var R = $e();
      it(_e(R), () => e(Y), (de) => {
        var pe = Qv();
        Ee(P(pe), () => e(Y)), w(pe), p(de, pe);
      }), p(D, R);
    };
    T(G, (D) => {
      e(Y) && D(A);
    });
    var ce = V(G, 2), ue = (D) => {
      var R = Wv();
      yg(P(R)), w(R), p(D, R);
    };
    T(ce, (D) => {
      e(Q) || D(ue);
    }), w(ie), w(B);
    var H = V(B, 2), ee = (D) => {
      var R = $e();
      it(_e(R), () => e(C), (de) => {
        var pe = Hv();
        Ee(P(pe), () => r()(e(C))), w(pe), p(de, pe);
      }), p(D, R);
    };
    T(H, (D) => {
      l().showPrice && e(C) > 0 && D(ee);
    }), xg(V(H, 2), { get dealBlock() {
      return c();
    }, get multipleGiftsSelector() {
      return l();
    }, get isOpen() {
      return e(x);
    }, get products() {
      return e(h);
    }, get initialSelectedGifts() {
      return i();
    }, get onConfirm() {
      return g();
    }, onClose: () => te(x, !1) }), w(j), ke(() => {
      Ie(j, "data-multiple-gifts-selector-id", l().id), Nt(j, e(m));
    }), p(n, j);
    var ve = rt(oe);
    return o(), ve;
  }
  Ye(wg, { dealBlock: {}, multipleGiftsSelector: {}, selectedVariants: {}, otherProducts: {}, onConfirm: {} }, [], [], !0);
  var Zv = M('<div class="kaching-bundles__free-gift__divider"></div>'), Jv = M("<!> <!>", 1);
  function rl(n, t) {
    nt(t, !0);
    let r = k(t, "dealBlock", 7), a = k(t, "multipleGiftsSelectors", 7), s = k(t, "sellingPlan", 7), o = k(t, "otherProducts", 7), c = k(t, "sets", 7, 1), l = k(t, "onChange", 7), i = Ge(ut({})), u = d(() => a().filter((f) => !f.applyOnlyForSubscriptions || s()).map((f) => ({ ...f, maxQuantity: f.maxQuantity * c() })));
    const g = d(() => Object.fromEntries(e(u).map((f) => [f.id, (e(i)[f.id] || []).slice(0, f.maxQuantity)])));
    function x(f, y) {
      const m = e(u).find((z) => z.id === f);
      m && (y.reduce((z, S) => z + S.quantity, 0) > m.maxQuantity || (e(i)[f] = y));
    }
    tt(() => {
      const f = e(u).flatMap((y) => {
        const m = y.includeInCompareAt === !0;
        return e(g)[y.id].map((z) => ({ id: z.id, quantity: z.quantity, variant: z.variant, product: z.product, fullPrice: z.fullPrice, includeInCompareAt: m }));
      });
      l()(f);
    });
    var h = { get dealBlock() {
      return r();
    }, set dealBlock(f) {
      r(f), _();
    }, get multipleGiftsSelectors() {
      return a();
    }, set multipleGiftsSelectors(f) {
      a(f), _();
    }, get sellingPlan() {
      return s();
    }, set sellingPlan(f) {
      s(f), _();
    }, get otherProducts() {
      return o();
    }, set otherProducts(f) {
      o(f), _();
    }, get sets() {
      return c();
    }, set sets(f = 1) {
      c(f), _();
    }, get onChange() {
      return l();
    }, set onChange(f) {
      l(f), _();
    } }, b = $e();
    return Lt(_e(b), 19, () => e(u), (f) => f.id, (f, y, m) => {
      var z = Jv(), S = _e(z);
      wg(S, { get dealBlock() {
        return r();
      }, get multipleGiftsSelector() {
        return e(y);
      }, get selectedVariants() {
        return e(g)[e(y).id];
      }, onConfirm: x, get otherProducts() {
        return o();
      } });
      var $ = V(S, 2), E = (q) => {
        p(q, Zv());
      };
      T($, (q) => {
        e(m) < e(u).length - 1 && q(E);
      }), p(f, z);
    }), p(n, b), rt(h);
  }
  Ye(rl, { dealBlock: {}, multipleGiftsSelectors: {}, sellingPlan: {}, otherProducts: {}, sets: {}, onChange: {} }, [], [], !0);
  var Yv = Ln('<svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M44.584 21H42.834V14C42.834 6.279 36.555 0 28.834 0C21.113 0 14.834 6.279 14.834 14V21H13.084C10.1907 21 7.83398 23.3543 7.83398 26.25V50.75C7.83398 53.6457 10.1907 56 13.084 56H44.584C47.4773 56 49.834 53.6457 49.834 50.75V26.25C49.834 23.3543 47.4773 21 44.584 21ZM19.5007 14C19.5007 8.85267 23.6867 4.66667 28.834 4.66667C33.9813 4.66667 38.1673 8.85267 38.1673 14V21H19.5007V14ZM31.1673 39.018V44.3333C31.1673 45.6213 30.1243 46.6667 28.834 46.6667C27.5436 46.6667 26.5007 45.6213 26.5007 44.3333V39.018C25.1123 38.2083 24.1673 36.7197 24.1673 35C24.1673 32.4263 26.2603 30.3333 28.834 30.3333C31.4076 30.3333 33.5007 32.4263 33.5007 35C33.5007 36.7197 32.5557 38.2083 31.1673 39.018Z" fill="currentColor" transform="translate(21.5, 22)"></path></svg>');
  function Pg(n) {
    p(n, Yv());
  }
  Ye(Pg, {}, [], [], !0);
  var Kv = M('<img alt="" class="kaching-bundles__deal-bar-progressive-gift__image"/>'), Xv = M('<img class="kaching-bundles__deal-bar-progressive-gift__image kaching-bundles__deal-bar-progressive-gift__image--locked-product"/>'), e_ = M('<span class="kaching-bundles__deal-bar-progressive-gift__lock-icon kaching-bundles__deal-bar-progressive-gift__image"><!></span>'), t_ = M('<img class="kaching-bundles__deal-bar-progressive-gift__image"/>'), n_ = M('<span class="kaching-bundles__deal-bar-progressive-gift__text"><!></span>'), r_ = M('<span class="kaching-bundles__deal-bar-progressive-gift__text"><!></span>'), a_ = M('<span class="kaching-bundles__deal-bar-progressive-gift__label-crossed-out"><!></span>'), i_ = M('<span class="kaching-bundles__deal-bar-progressive-gift__label"><!> <!></span>'), l_ = M('<div><div class="kaching-bundles__deal-bar-progressive-gift__main"><!> <div class="kaching-bundles__deal-bar-progressive-gift__content"><!> <!></div></div> <!></div>');
  function Sg(n, t) {
    nt(t, !0);
    const r = () => De(z, "$config", o), a = () => De(f, "$translate", o), s = () => De(m, "$getMediaImageUrl", o), [o, c] = _t(), l = k(t, "progressiveGifts", 7), i = k(t, "gift", 7), u = k(t, "product", 7), g = k(t, "selectedDealBarIndex", 7), x = k(t, "sellingPlan", 7), h = k(t, "selected", 7), b = k(t, "onChange", 7), f = Ot(), y = Bn(), m = jn(), z = $n(), S = d(() => i().differentVariantsEnabled), $ = d(() => {
      if (u()) return { ...u(), variants: Ii(u(), i(), r().preview) };
    });
    let E = Ge(ut([]));
    const q = d(() => (function(H, ee, ve) {
      return H.length > 0 ? H : ee != null && ee.availableForSale && ee.variants.length > 0 ? Array.from({ length: ve }, () => ee.variants[0].id) : [];
    })(e(E), e($), i().quantity)), W = d(() => u() && e(q).length > 0 ? e(q).map((H) => u().variants.find((ee) => ee.id === H)).filter((H) => H !== void 0) : []), Q = d(() => {
      var H;
      return Cn({ priceFormatter: De(y, "$formatPrice", o), product: u(), totalFullPrice: ((H = e(W)) == null ? void 0 : H.reduce((ee, ve) => {
        var D;
        return ee + ((D = ve == null ? void 0 : ve.price) != null ? D : 0);
      }, 0)) || 0, totalDiscountedPrice: 0, quantity: i().quantity, unitQuantity: Er(e(W).map((ee) => ({ variant: ee, quantity: 1 }))) });
    }), C = d(() => e(Q)(a()(i().title))), L = d(() => e(Q)(a()(i().lockedTitle))), I = d(() => e(Q)(a()(i().label))), N = d(() => e(Q)(a()(i().labelCrossedOut))), Y = d(() => g() === null || !Es(i(), g() + 1)), oe = d(() => e(Y) || tc(i(), x())), j = d(() => {
      var H, ee, ve;
      return i().giftType === "shipping" ? rc : ((ee = (H = e(W)) == null ? void 0 : H[0]) == null ? void 0 : ee.image) || ((ve = u()) == null ? void 0 : ve.image);
    }), v = d(() => i().mediaImageGID ? s()(i().mediaImageGID) : e(j)), B = d(() => l().dealBarStyle && s()(l().dealBarStyle.lockedMediaImageGID)), Z = d(() => l().showLockedGiftProducts && !e(B)), F = d(() => e(Z) && !!e(v));
    tt(() => {
      if (h()) if (u() && e(W) && !e(Y)) {
        const H = Object.values(e(W).reduce((ee, ve) => (ee[ve.id] ? ee[ve.id].quantity += 1 : ee[ve.id] = { variant: ve, quantity: 1 }, ee), {}));
        sn(() => b()({ product: u(), variants: H }));
      } else sn(() => b()(void 0));
      else sn(() => b()(void 0));
    }), yr(() => {
      i().productGID, te(E, [], !0);
    }), tt(() => {
      e(oe) && e(v) && (new Image().src = e(v));
    });
    const O = d(() => {
      var H;
      return i().giftType === "product" && !((H = u()) != null && H.availableForSale);
    });
    var ie = { get progressiveGifts() {
      return l();
    }, set progressiveGifts(H) {
      l(H), _();
    }, get gift() {
      return i();
    }, set gift(H) {
      i(H), _();
    }, get product() {
      return u();
    }, set product(H) {
      u(H), _();
    }, get selectedDealBarIndex() {
      return g();
    }, set selectedDealBarIndex(H) {
      g(H), _();
    }, get sellingPlan() {
      return x();
    }, set sellingPlan(H) {
      x(H), _();
    }, get selected() {
      return h();
    }, set selected(H) {
      h(H), _();
    }, get onChange() {
      return b();
    }, set onChange(H) {
      b(H), _();
    } }, G = $e(), A = _e(G), ce = (H) => {
      var ee = $e(), ve = _e(ee), D = (R) => {
        var de = l_();
        let pe;
        var ne = P(de), J = P(ne), K = (ye) => {
          var ze = $e(), Te = _e(ze), Re = (He) => {
            var Je = Kv();
            ke(() => Ie(Je, "src", e(B))), p(He, Je);
          }, Ve = (He) => {
            var Je = $e(), qe = _e(Je), re = (Me) => {
              var Oe = Xv();
              ke(() => {
                var Ue, be;
                Ie(Oe, "src", e(v)), Ie(Oe, "alt", (be = (Ue = u()) == null ? void 0 : Ue.title) != null ? be : "");
              }), p(Me, Oe);
            }, Ce = (Me) => {
              var Oe = $e(), Ue = _e(Oe), be = (he) => {
                var Ae = e_();
                Pg(P(Ae)), w(Ae), p(he, Ae);
              };
              T(Ue, (he) => {
                e(Z) || he(be);
              }, !0), p(Me, Oe);
            };
            T(qe, (Me) => {
              e(F) ? Me(re) : Me(Ce, !1);
            }, !0), p(He, Je);
          };
          T(Te, (He) => {
            e(B) ? He(Re) : He(Ve, !1);
          }), p(ye, ze);
        }, ae = (ye) => {
          var ze = $e(), Te = _e(ze), Re = (Ve) => {
            var He = t_();
            ke(() => {
              var Je, qe;
              Ie(He, "src", e(v)), Ie(He, "alt", (qe = (Je = u()) == null ? void 0 : Je.title) != null ? qe : "");
            }), p(Ve, He);
          };
          T(Te, (Ve) => {
            e(v) && Ve(Re);
          }, !0), p(ye, ze);
        };
        T(J, (ye) => {
          e(oe) ? ye(K) : ye(ae, !1);
        });
        var xe = V(J, 2), fe = P(xe), we = (ye) => {
          var ze = n_();
          Ee(P(ze), () => e(L)), w(ze), p(ye, ze);
        }, ge = (ye) => {
          var ze = $e(), Te = _e(ze), Re = (Ve) => {
            var He = r_();
            Ee(P(He), () => e(C)), w(He), p(Ve, He);
          };
          T(Te, (Ve) => {
            e(C) && Ve(Re);
          }, !0), p(ye, ze);
        };
        T(fe, (ye) => {
          e(oe) && !e(Z) ? ye(we) : ye(ge, !1);
        });
        var U = V(fe, 2), X = (ye) => {
          var ze = $e();
          Lt(_e(ze), 17, () => ({ length: e(S) ? i().quantity : 1 }), Yr, (Te, Re, Ve) => {
            var He = $e(), Je = _e(He), qe = (re) => {
              {
                let Ce = d(() => e(S) ? Ve + 1 : void 0);
                nr(re, { get product() {
                  return e($);
                }, get selectedVariantId() {
                  return e(q)[Ve];
                }, get number() {
                  return e(Ce);
                }, forceDropdown: !0, onChange: (Me) => (function(Oe, Ue) {
                  e(S) ? te(E, [...e(q).slice(0, Ue), Oe, ...e(q).slice(Ue + 1)], !0) : te(E, Array.from({ length: i().quantity }, () => Oe), !0);
                })(Me, Ve) });
              }
            };
            T(Je, (re) => {
              e(q)[Ve] !== void 0 && re(qe);
            }), p(Te, He);
          }), p(ye, ze);
        };
        T(U, (ye) => {
          h() && !e(oe) && e($) && e($).variants.length > 1 && e(q).length > 0 && ye(X);
        }), w(xe), w(ne);
        var se = V(ne, 2), me = (ye) => {
          var ze = $e(), Te = _e(ze), Re = (Ve) => {
            var He = i_(), Je = P(He), qe = (Me) => {
              var Oe = $e();
              Ee(_e(Oe), () => e(I)), p(Me, Oe);
            };
            T(Je, (Me) => {
              e(I) && Me(qe);
            });
            var re = V(Je, 2), Ce = (Me) => {
              var Oe = a_();
              Ee(P(Oe), () => e(N)), w(Oe), p(Me, Oe);
            };
            T(re, (Me) => {
              e(N) && Me(Ce);
            }), w(He), p(Ve, He);
          };
          T(Te, (Ve) => {
            e(oe) && !l().showLockedGiftLabels || Ve(Re);
          }), p(ye, ze);
        };
        T(se, (ye) => {
          (e(I) || e(N)) && ye(me);
        }), w(de), ke((ye) => pe = Rt(de, 1, "kaching-bundles__deal-bar-progressive-gift", null, pe, ye), [() => ({ "kaching-bundles__deal-bar-progressive-gift--locked": e(oe), "kaching-bundles__deal-bar-progressive-gift--out-of-stock": r().preview && e(O) })]), p(R, de);
      };
      T(ve, (R) => {
        var de;
        (u() && ((de = e(W)) != null && de.length) || i().giftType === "shipping") && R(D);
      }), p(H, ee);
    };
    T(A, (H) => {
      e(oe) && l().hideLockedGifts || H(ce);
    }), p(n, G);
    var ue = rt(ie);
    return c(), ue;
  }
  Ye(Sg, { progressiveGifts: {}, gift: {}, product: {}, selectedDealBarIndex: {}, sellingPlan: {}, selected: {}, onChange: {} }, [], [], !0);
  var s_ = M('<div class="kaching-bundles__deal-bar-progressive-gifts"></div>');
  function al(n, t) {
    nt(t, !0);
    const [r, a] = _t(), s = k(t, "progressiveGifts", 7), o = k(t, "dealBlock", 7), c = k(t, "dealBar", 7), l = k(t, "otherProducts", 7), i = k(t, "selectedDealBarIndex", 7), u = k(t, "sellingPlan", 7), g = k(t, "selected", 7), x = k(t, "onChange", 7), h = d(() => o().dealBars.findIndex((C) => C.id === c().id)), b = $n();
    let f = Ge(ut({}));
    const y = d(() => {
      var C, L;
      return ((I) => I ? Sn({ "kaching-deal-bar-progressive-gift-image-size": I.imageSize + "px", "kaching-deal-bar-progressive-gift-corner-radius": I.cornerRadius + "px", "kaching-deal-bar-progressive-gift-label-background-color": Ne(I.labelBackgroundColor), "kaching-deal-bar-progressive-gift-label-text-color": Ne(I.labelTextColor), "kaching-deal-bar-progressive-gift-label-text-size": I.labelTextSize + "px", "kaching-deal-bar-progressive-gift-background-color": Ne(I.backgroundColor), "kaching-deal-bar-progressive-gift-selected-background-color": Ne(I.selectedBackgroundColor), "kaching-deal-bar-progressive-gift-text-color": Ne(I.textColor), "kaching-deal-bar-progressive-gift-selected-text-color": Ne(I.selectedTextColor), "kaching-deal-bar-progressive-gift-text-size": I.textSize + "px", "kaching-deal-bar-progressive-gift-locked-label-background-color": Ne(I.lockedLabelBackgroundColor), "kaching-deal-bar-progressive-gift-locked-label-text-color": Ne(I.lockedLabelTextColor), "kaching-deal-bar-progressive-gift-locked-label-text-size": I.lockedLabelTextSize + "px", "kaching-deal-bar-progressive-gift-locked-text-color": Ne(I.lockedTextColor), "kaching-deal-bar-progressive-gift-locked-text-size": I.lockedTextSize + "px", "kaching-deal-bar-progressive-gift-locked-icon-color": Ne(I.lockedIconColor) }) : "")((L = (C = o().progressiveGifts) == null ? void 0 : C.dealBarStyle) != null ? L : null);
    });
    function m() {
      const C = Object.entries(e(f)).map(([L, I]) => ({ id: L, variants: I.variants, product: I.product }));
      x()(C);
    }
    const z = d(() => {
      var C, L, I;
      return (I = (L = (C = s()) == null ? void 0 : C.gifts) == null ? void 0 : L.filter((N) => Es(N, e(h) + 1))) != null ? I : [];
    }), S = d(() => e(z).flatMap((C) => {
      const L = C.giftType === "product" && C.productGID ? l().find((N) => N.id === Xt(C.productGID)) : void 0;
      if (!De(b, "$config", r).preview && C.giftType === "product" && !(L != null && L.availableForSale)) return [];
      const I = L && Fr(L);
      return { gift: C, product: I };
    }));
    tt(() => {
      const C = new Set(e(z).map((I) => I.id)), L = Object.keys(e(f)).filter((I) => !C.has(I));
      if (L.length) {
        for (const I of L) delete e(f)[I];
        g() && m();
      }
    });
    var $ = { get progressiveGifts() {
      return s();
    }, set progressiveGifts(C) {
      s(C), _();
    }, get dealBlock() {
      return o();
    }, set dealBlock(C) {
      o(C), _();
    }, get dealBar() {
      return c();
    }, set dealBar(C) {
      c(C), _();
    }, get otherProducts() {
      return l();
    }, set otherProducts(C) {
      l(C), _();
    }, get selectedDealBarIndex() {
      return i();
    }, set selectedDealBarIndex(C) {
      i(C), _();
    }, get sellingPlan() {
      return u();
    }, set sellingPlan(C) {
      u(C), _();
    }, get selected() {
      return g();
    }, set selected(C) {
      g(C), _();
    }, get onChange() {
      return x();
    }, set onChange(C) {
      x(C), _();
    } }, E = $e(), q = _e(E), W = (C) => {
      var L = s_();
      Lt(L, 21, () => e(S), ({ gift: I, product: N }) => I.id, (I, N) => {
        let Y = () => e(N).gift;
        Sg(I, { get selectedDealBarIndex() {
          return i();
        }, get selected() {
          return g();
        }, get gift() {
          return Y();
        }, get product() {
          return e(N).product;
        }, get progressiveGifts() {
          return s();
        }, get sellingPlan() {
          return u();
        }, onChange: (oe) => (function(j, v) {
          v ? e(f)[j] = v : delete e(f)[j], g() && m();
        })(Y().id, oe) });
      }), w(L), ke(() => Nt(L, e(y))), p(C, L);
    };
    T(q, (C) => {
      var L;
      o().progressiveGiftsEnabled && ((L = s()) == null ? void 0 : L.layout) === "deal-bar" && e(S).length > 0 && C(W);
    }), p(n, E);
    var Q = rt($);
    return a(), Q;
  }
  Ye(al, { progressiveGifts: {}, dealBlock: {}, dealBar: {}, otherProducts: {}, selectedDealBarIndex: {}, sellingPlan: {}, selected: {}, onChange: {} }, [], [], !0);
  var o_ = Ln('<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>');
  function Bg(n) {
    p(n, o_());
  }
  Ye(Bg, {}, [], [], !0);
  var c_ = Ln('<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.3307 4L5.9974 11.3333L2.66406 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>');
  function Cg(n) {
    p(n, c_());
  }
  Ye(Cg, {}, [], [], !0);
  var u_ = Ln('<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="3" fill="currentColor"></circle></svg>');
  function Ig(n) {
    p(n, u_());
  }
  Ye(Ig, {}, [], [], !0);
  var d_ = Ln('<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.9932 5.13581C9.9938 2.7984 6.65975 2.16964 4.15469 4.31001C1.64964 6.45038 1.29697 10.029 3.2642 12.5604C4.89982 14.6651 9.84977 19.1041 11.4721 20.5408C11.6536 20.7016 11.7444 20.7819 11.8502 20.8135C11.9426 20.8411 12.0437 20.8411 12.1361 20.8135C12.2419 20.7819 12.3327 20.7016 12.5142 20.5408C14.1365 19.1041 19.0865 14.6651 20.7221 12.5604C22.6893 10.029 22.3797 6.42787 19.8316 4.31001C17.2835 2.19216 13.9925 2.7984 11.9932 5.13581Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>');
  function Mg(n) {
    p(n, d_());
  }
  Ye(Mg, {}, [], [], !0);
  var g_ = Ln('<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.2787 3.45332C11.5092 2.98638 11.6245 2.75291 11.7809 2.67831C11.917 2.61341 12.0752 2.61341 12.2113 2.67831C12.3677 2.75291 12.483 2.98638 12.7135 3.45332L14.9002 7.88328C14.9682 8.02113 15.0022 8.09006 15.0519 8.14358C15.096 8.19096 15.1488 8.22935 15.2074 8.25662C15.2736 8.28742 15.3497 8.29854 15.5018 8.32077L20.3931 9.03571C20.9082 9.11099 21.1657 9.14863 21.2849 9.27444C21.3886 9.38389 21.4373 9.5343 21.4176 9.68377C21.3949 9.85558 21.2085 10.0372 20.8356 10.4004L17.2975 13.8464C17.1873 13.9538 17.1321 14.0076 17.0965 14.0715C17.065 14.128 17.0448 14.1902 17.037 14.2545C17.0282 14.3271 17.0412 14.403 17.0672 14.5547L17.9021 19.4221C17.9901 19.9355 18.0341 20.1922 17.9514 20.3445C17.8794 20.477 17.7514 20.57 17.6032 20.5975C17.4327 20.6291 17.2022 20.5078 16.7412 20.2654L12.3685 17.9658C12.2322 17.8942 12.1641 17.8584 12.0923 17.8443C12.0288 17.8318 11.9634 17.8318 11.8999 17.8443C11.8281 17.8584 11.76 17.8942 11.6237 17.9658L7.25102 20.2654C6.79001 20.5078 6.55951 20.6291 6.38907 20.5975C6.24078 20.57 6.11282 20.477 6.04083 20.3445C5.95809 20.1922 6.00212 19.9355 6.09017 19.4221L6.92498 14.5547C6.95101 14.403 6.96402 14.3271 6.95521 14.2545C6.94742 14.1902 6.92721 14.128 6.8957 14.0715C6.86012 14.0076 6.80497 13.9538 6.69468 13.8464L3.15665 10.4004C2.78376 10.0372 2.59731 9.85558 2.57462 9.68377C2.55488 9.5343 2.60365 9.38389 2.70734 9.27444C2.82653 9.14863 3.08407 9.11099 3.59914 9.03571L8.4904 8.32077C8.64252 8.29854 8.71857 8.28742 8.78481 8.25662C8.84346 8.22935 8.89626 8.19096 8.94028 8.14358C8.99 8.09006 9.02402 8.02113 9.09207 7.88328L11.2787 3.45332Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>');
  function zg(n) {
    p(n, g_());
  }
  Ye(zg, {}, [], [], !0);
  var h_ = Ln('<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 22V11M2 13V20C2 21.1046 2.89543 22 4 22H17.4262C18.907 22 20.1662 20.9197 20.3914 19.4562L21.4683 12.4562C21.7479 10.6389 20.3418 9 18.5032 9H15C14.4477 9 14 8.55228 14 8V4.46584C14 3.10399 12.896 2 11.5342 2C11.2093 2 10.915 2.1913 10.7831 2.48812L7.26394 10.4061C7.10344 10.7673 6.74532 11 6.35013 11H4C2.89543 11 2 11.8954 2 13Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>');
  function $g(n) {
    p(n, h_());
  }
  Ye($g, {}, [], [], !0);
  const Dg = { checkmark: Cg, dot: Ig, arrow: Bg, star: zg, heart: Mg, "thumbs-up": $g };
  var p_ = M('<span class="kaching-bundles__highlights__icon"><img alt=""/></span>'), b_ = M('<span class="kaching-bundles__highlights__icon"><!></span>'), f_ = M('<div class="kaching-bundles__highlights__item"><!> <span class="kaching-bundles__highlights__text"><!></span></div>'), v_ = M("<div></div>");
  function ti(n, t) {
    nt(t, !0);
    const [r, a] = _t(), s = k(t, "highlights", 7), o = k(t, "isSelected", 7), c = k(t, "replaceLiquid", 7), l = jn(), i = Ot(), u = d(() => s().items.map((E) => De(i, "$translate", r)(E)).map((E) => c() ? c()(E) : E).filter((E) => E !== "")), g = d(() => ((E) => Sn({ "kaching-highlights-icon-color": Ne(E.iconColor), "kaching-highlights-text-color": Ne(E.textColor), "kaching-highlights-icon-size": E.size + 2 + "px", "kaching-highlights-text-size": E.size + "px" }))(s())), x = d(() => {
      var E;
      return (E = s().layout) != null ? E : "vertical";
    }), h = d(() => {
      var E;
      return (E = s().iconType) != null ? E : "checkmark";
    }), b = d(() => Dg[e(h)]), f = d(() => {
      var E;
      return e(h) === "custom" ? De(l, "$getMediaImageUrl", r)((E = s().customIconGID) != null ? E : null) : void 0;
    });
    var y = { get highlights() {
      return s();
    }, set highlights(E) {
      s(E), _();
    }, get isSelected() {
      return o();
    }, set isSelected(E) {
      o(E), _();
    }, get replaceLiquid() {
      return c();
    }, set replaceLiquid(E) {
      c(E), _();
    } }, m = $e(), z = _e(m), S = (E) => {
      var q = v_();
      let W;
      Lt(q, 21, () => e(u), Yr, (Q, C) => {
        var L = f_(), I = P(L), N = (j) => {
          var v = p_(), B = P(v);
          w(v), ke(() => Ie(B, "src", e(f))), p(j, v);
        }, Y = (j) => {
          var v = $e(), B = _e(v), Z = (F) => {
            var O = b_();
            Vu(P(O), () => e(b), (ie, G) => {
              G(ie, {});
            }), w(O), p(F, O);
          };
          T(B, (F) => {
            e(b) && F(Z);
          }, !0), p(j, v);
        };
        T(I, (j) => {
          e(h) === "custom" && e(f) ? j(N) : j(Y, !1);
        });
        var oe = V(I, 2);
        Ee(P(oe), () => e(C)), w(oe), w(L), p(Q, L);
      }), w(q), ke((Q) => {
        W = Rt(q, 1, "kaching-bundles__highlights", null, W, Q), Nt(q, e(g));
      }, [() => ({ "kaching-bundles__highlights--horizontal": e(x) === "horizontal" })]), p(E, q);
    };
    T(z, (E) => {
      e(u).length > 0 && (!s().showOnlyWhenSelected || o()) && E(S);
    }), p(n, m);
    var $ = rt(y);
    return a(), $;
  }
  function __(n, t, r, a) {
    t()({ dealBarId: r().id, dealBarQuantity: a(r()), preselected: !1 });
  }
  Ye(ti, { highlights: {}, isSelected: {}, replaceLiquid: {} }, [], [], !0);
  var k_ = M('<img class="kaching-bundles__bar-image" alt=""/>'), m_ = M('<div class="kaching-bundles__bar-radio"></div>'), x_ = M('<span class="kaching-bundles__bar-title"><!></span>'), y_ = M('<span class="kaching-bundles__bar-label"><!></span>'), w_ = M('<div class="kaching-bundles__bar-subtitle"><!></div>'), P_ = M('<div class="kaching-bundles__bar-full-price"><!></div>'), S_ = M('<div class="kaching-bundles__bar-price"><!></div>'), B_ = M('<div class="kaching-bundles__bar-full-price"><!></div>'), C_ = M('<div class="kaching-bundles__bar-pricing-row kaching-bundles__bar-pricing-row--secondary"><!> <!></div>'), I_ = M('<div class="kaching-bundles__bar-pricing-row kaching-bundles__bar-pricing-row--main"><!> <!></div> <!>', 1), M_ = M('<div class="kaching-bundles__bar-full-price"><!></div>'), z_ = M('<div class="kaching-bundles__bar-unit-price"><!> </div>'), $_ = M('<div class="kaching-bundles__bar-pricing-row kaching-bundles__bar-pricing-row--primary"><!> <!></div> <div class="kaching-bundles__bar-pricing-row kaching-bundles__bar-pricing-row--secondary"><!></div>', 1), D_ = M('<div class="kaching-bundles__bar-full-price"><!></div>'), A_ = M("<!> <!>", 1), T_ = M('<!> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!> <!></div> <div class="kaching-bundles__bar-second-line"><!> <!></div></div> <div class="kaching-bundles__bar-pricing"><!></div></div>', 1), V_ = M('<div class="kaching-bundles__bar-selling-plan"><!></div>'), q_ = M('<div class="kaching-bundles__bar-variant-selector-wrapper"><!> <!></div>'), G_ = M('<div class="kaching-bundles__bar-variants"><!> <!></div>'), O_ = M('<!> <div class="kaching-bundles__bar-wrapper"><!> <!> <!> <!> <!> <!></div> <!> <!> <!> <!>', 1), F_ = M('<div><input type="radio"/> <!> <!></div>');
  function oc(n, t) {
    nt(t, !0);
    const r = () => De(j, "$config", o), a = () => De(Y, "$formatPrice", o), s = () => De(N, "$translate", o), [o, c] = _t();
    let l = k(t, "dealBlock", 7), i = k(t, "dealBar", 7), u = k(t, "product", 7), g = k(t, "otherProducts", 23, () => []), x = k(t, "complementaryProducts", 23, () => []), h = k(t, "customQuantity", 7, void 0), b = k(t, "currentVariantId", 7, void 0), f = k(t, "currentVariantSource", 7, void 0), y = k(t, "componentId", 7), m = k(t, "selected", 7, !1), z = k(t, "globalSellingPlan", 7, void 0), S = k(t, "selectedDealBarIndex", 7), $ = k(t, "selectedProgressiveGifts", 23, () => []), E = k(t, "onProgressiveGiftsChange", 7), q = k(t, "onDealBarSelect", 7), W = k(t, "onDealBarDeselect", 7), Q = k(t, "onVariantSelect", 7), C = k(t, "onVariantsChange", 7), L = k(t, "onPersonalisationsChange", 7), I = k(t, "personalisationInitialValues", 23, () => []);
    const N = Ot(), Y = Bn(), oe = jn(), j = $n(), v = Bi();
    let B = Ge(ut([])), Z = Ge(ut([])), F = Ge(ut([]));
    const O = d(() => l().priceRounding ? { perItem: l().showPricesPerItem, precision: l().priceRoundingPrecision, v2: r().featureFlags.price_rounding_v2 || !1 } : void 0), ie = d(() => {
      var Be, st;
      return l() && ((st = (Be = l().defaultVariantsV2) == null ? void 0 : Be.find((dt) => Xt(dt.productGID) === u().id && dt.dealBarId === i().id)) == null ? void 0 : st.variantGIDs) || [];
    });
    let G = d(() => ee(i())), A = Ge(ut(ee(i())));
    yr(() => {
      te(A, e(G), !0);
    });
    const ce = d(() => h() || e(A)), ue = d(() => Math.max(1, Math.floor(e(ce) / e(G)))), H = d(() => e(ce) && (function(Be) {
      return !Be.differentVariantsEnabled || u().variants.length === 1 ? !1 : Be.hideVariantPicker ? !0 : !(e(ce) == 1 && !Be.showVariantsForSingleQuantity);
    })(l()));
    function ee(Be) {
      return Be.dealBarType === rn.Bxgy ? Be.buyQuantity + Be.getQuantity : Number(Be.quantity);
    }
    let ve, D = Ge(ut([])), R = Ge(ut([])), de = !1;
    tt(() => {
      const Be = jt(e(ce), e(ie), b());
      if (JSON.stringify(e(D)) !== JSON.stringify(Be)) {
        const st = e(D).length === Be.length;
        te(D, Be, !0), e(R).length === 0 ? te(R, Be, !0) : st ? r().featureFlags.preserve_variant_selections && l().differentVariantsEnabled && new Set(e(R)).size !== 1 || r().featureFlags.propagate_picker_option_changes && f() === "bar" || te(R, Be, !0) : te(R, (function(dt, mt) {
          const yt = e(pe) ? null : dt[dt.length - 1];
          if (dt.length < mt) {
            const et = mt - dt.length;
            return [...dt, ...Array(et).fill(yt)];
          }
          return dt.slice(0, mt);
        })(e(R), e(ce)), !0);
      }
    }), tt(() => {
      if (!r().featureFlags.propagate_picker_option_changes) return;
      const Be = b(), st = f(), dt = ve;
      Be && (ve = Be), dt && Be && dt !== Be && st !== "bar" && (r().featureFlags.preserve_variant_selections && l().differentVariantsEnabled && de || sn(() => {
        te(R, (function(mt, yt, et) {
          const Pt = e(we).get(yt), Qt = e(we).get(et);
          if (!Pt || !Qt) return mt;
          const $t = Qt.options.flatMap((Wt, at) => Wt === Pt.options[at] ? [] : [at]);
          if ($t.length === 0) return mt;
          let bt = !1;
          const tn = mt.map((Wt) => {
            const at = Wt != null ? e(we).get(Wt) : void 0;
            if (!at) return Wt;
            const Ft = [...at.options];
            for (const Et of $t) Ft[Et] = Qt.options[Et];
            const ht = td(u().variants, Ft);
            return ht && ht.id !== Wt ? (bt = !0, ht.id) : Wt;
          });
          return bt ? tn : mt;
        })(e(R), dt, Be), !0);
      }));
    });
    const pe = d(() => {
      var Be;
      return (Be = i().requireVariantSelectionEnabled) != null && Be && !!e(H);
    });
    let ne = !1;
    yr(() => {
      const Be = !!e(H);
      Be && !ne && e(pe) && sn(() => {
        te(R, jt(e(ce), e(ie), b()), !0);
      }), ne = Be;
    });
    const J = d(() => e(pe) ? jt(e(ce), e(ie), b(), { fillUnselectedSlots: !0 }) : []), K = d(() => e(R).filter((Be) => Be != null)), ae = d(() => e(pe) ? e(R).map((Be, st) => {
      var dt;
      return (dt = Be != null ? Be : e(J)[st]) != null ? dt : null;
    }) : e(R)), xe = d(() => e(ae).filter((Be) => Be != null)), fe = d(() => dn(e(xe))), we = d(() => new Map(u().variants.map((Be) => [Be.id, Be])));
    let ge = Ge(void 0);
    const U = d(() => ql(u(), e(fe).map((Be) => Be.variant))), X = d(() => Gl(l(), i(), u().requiresSellingPlan) ? void 0 : z()), se = d(() => {
      var Be, st;
      return (i().sellingPlanEnabled || l().subscriptionsEnabled && ((Be = l().subscriptions) == null ? void 0 : Be.layout) === "link" && ((st = l().subscriptions) == null ? void 0 : st.subscribeByDefault)) && (!l().subscriptionsEnabled || !!e(X));
    }), me = d(() => e(se) ? Ho(i(), e(U), e(ge)) : void 0), ye = d(() => Uo(e(me), e(X), e(U), u().requiresSellingPlan)), ze = d(() => (function(Be, st, dt, mt) {
      return dt.map(({ variant: et, quantity: Pt }) => {
        let Qt = (function(bt, tn) {
          var Wt;
          if (!tn) return bt.price;
          const at = bt.sellingPlans.find((Ft) => Ft.id === tn.id);
          return at && at.perDeliveryPrice !== at.price ? Math.max((Wt = at.compareAtPrice) != null ? Wt : bt.price, bt.price) : bt.price;
        })(et, mt);
        const $t = Be.useProductCompareAtPrice || (st.dealBarType === void 0 || st.dealBarType === rn.QuantityBreak) && st.discountType === "default";
        return et.compareAtPrice && $t && (Qt = Math.max(Qt, et.compareAtPrice)), Qt * Pt;
      }).reduce((et, Pt) => et + Pt, 0);
    })(l(), i(), e(fe), e(ye))), Te = d(() => l().dealBars.findIndex((Be) => Be.id === i().id) + 1), Re = d(() => El([...e(B), ...Ll(e(Z)), ...Rl(l(), e(Te), g(), e(ye), $(), m())])), Ve = d(() => e(ze) + e(Re)), He = d(() => Math.ceil(e(ze) / e(ce))), Je = d(() => ec(e(ce) === 1, e(Ve), e(He))), qe = d(() => l() && Ze(e(fe), e(ye))), re = d(() => e(fe)[0] && No(e(fe)[0].variant)), Ce = d(() => Er(e(fe))), Me = d(() => e(Ce) ? e(qe) / e(Ce) : null), Oe = d(() => Cn({ priceFormatter: a(), product: u(), selectedVariants: e(fe), totalFullPrice: e(ze), totalCompareAtPrice: e(Ve), totalDiscountedPrice: e(qe), quantity: e(ce), dealBar: i(), legacySavedPercentage: r().featureFlags.legacy_saved_percentage || !1, unitQuantity: e(Ce), sellingPlan: e(ye) })), Ue = d(() => e(Oe)(s()(i().title))), be = d(() => e(Oe)(s()(i().subtitle))), he = d(() => e(Oe)(s()(i().label))), Ae = d(() => Ol(l(), i()).map((Be) => Ka(Be, s(), e(Oe)))), Ke = d(() => Xa(e(Ae)));
    function Ze(Be, st) {
      switch (i().dealBarType) {
        case void 0:
        case rn.QuantityBreak:
          return Wd(i(), Be, r().currencyRate, e(O), st, r().featureFlags.percentage_cents_rounding_workaround, Or);
        case rn.Bxgy:
          return Hd(i(), Be, r().currencyRate, e(O), st, Or);
      }
    }
    const je = d(() => Math.ceil(e(qe) / e(ce))), lt = d(() => e(Ve) > e(qe)), Xe = d(() => !!l().hideFullPrice), gt = d(() => jl(l(), i(), m(), e(F), { discountedPrice: e(qe), compareAtPrice: e(Ve) })), ft = d(() => e(gt).compareAtPrice > e(gt).discountedPrice), Bt = d(() => e(ce) > 1 || e(gt).discountedPrice !== e(qe) || e(gt).compareAtPrice !== e(Ve)), kt = d(() => r().featureFlags.variant_images && new Set(u().variants.map((Be) => Be.image).filter((Be) => Be)).size > 1), zt = d(() => `${i().id}_${y()}`);
    function Vt(Be) {
      m() && (Be.preventDefault(), Be.stopPropagation(), W()());
    }
    function jt(Be, st, dt, { fillUnselectedSlots: mt = !1 } = {}) {
      let yt = [];
      for (let et = 0; et < Be; et++) {
        let Pt = st[et];
        if (!Pt && Be > ee(i()) && st.filter((Qt) => Qt).length === ee(i()) && (Pt = st[st.length - 1]), Pt) {
          const Qt = Xt(Pt);
          if (u().variants.find(($t) => $t.id == Qt)) {
            yt.push(Qt);
            continue;
          }
        }
        e(pe) ? yt.push(mt && dt != null ? dt : null) : dt && yt.push(dt);
      }
      return yt;
    }
    function dn(Be) {
      return Be.reduce((st, dt) => {
        const mt = st.find(({ variant: yt }) => yt.id === dt);
        if (mt) mt.quantity += 1;
        else {
          const yt = u().variants.find((et) => et.id === dt);
          if (!yt) return st;
          st.push({ variant: yt, quantity: 1 });
        }
        return st;
      }, []);
    }
    Za(() => {
      m() && q()({ dealBarId: i().id, dealBarQuantity: ee(i()), preselected: !0 });
    });
    const bn = d(() => De(oe, "$getMediaImageUrl", o)(i().mediaImageGID) || Nl);
    tt(() => {
      m() && (e(R), e(xe), e(F), e(B), e(Z), e(ye), e(Re), sn(() => {
        (function() {
          if (!e(R).length) return;
          const Be = dn(e(K)), st = e(qe) + e(F).reduce(($t, bt) => $t + bt.discountedPrice, 0), dt = e(B).reduce(($t, bt) => bt.showPrice ? $t + bt.fullPrice : $t, 0) + e(Z).reduce(($t, bt) => $t + bt.fullPrice * bt.quantity, 0), mt = e(Ve) + e(F).reduce(($t, bt) => $t + bt.fullPrice, 0), yt = Ze(e(fe), void 0), et = u().sellingPlans.map(($t) => ({ sellingPlanId: $t.id, discountedPrice: Ze(e(fe), $t) })), Pt = { discountedPrice: st, fullPrice: mt, giftValue: dt, compareAtGiftValue: e(Re), discountedPricePerItem: e(je), fullPricePerItem: e(He), discountedPriceWithoutSellingPlan: yt, discountedPricesForSellingPlans: et }, Qt = e(K).length;
          C()({ variants: Be, freeGifts: [...e(B), ...e(Z)], upsells: e(F), dealBarSellingPlan: e(me), pricing: Pt, validation: { requiresItemSelection: e(pe), allItemsSelected: !e(pe) || Qt >= e(ce), missingItemsCount: e(pe) ? Math.max(0, e(ce) - Qt) : 0 } });
        })();
      }));
    });
    const In = d(() => i().showAsSoldOutEnabled && i().showAsSoldOut ? Wl(i().showAsSoldOut) : "");
    var Se = { get dealBlock() {
      return l();
    }, set dealBlock(Be) {
      l(Be), _();
    }, get dealBar() {
      return i();
    }, set dealBar(Be) {
      i(Be), _();
    }, get product() {
      return u();
    }, set product(Be) {
      u(Be), _();
    }, get otherProducts() {
      return g();
    }, set otherProducts(Be = []) {
      g(Be), _();
    }, get complementaryProducts() {
      return x();
    }, set complementaryProducts(Be = []) {
      x(Be), _();
    }, get customQuantity() {
      return h();
    }, set customQuantity(Be = void 0) {
      h(Be), _();
    }, get currentVariantId() {
      return b();
    }, set currentVariantId(Be = void 0) {
      b(Be), _();
    }, get currentVariantSource() {
      return f();
    }, set currentVariantSource(Be = void 0) {
      f(Be), _();
    }, get componentId() {
      return y();
    }, set componentId(Be) {
      y(Be), _();
    }, get selected() {
      return m();
    }, set selected(Be = !1) {
      m(Be), _();
    }, get globalSellingPlan() {
      return z();
    }, set globalSellingPlan(Be = void 0) {
      z(Be), _();
    }, get selectedDealBarIndex() {
      return S();
    }, set selectedDealBarIndex(Be) {
      S(Be), _();
    }, get selectedProgressiveGifts() {
      return $();
    }, set selectedProgressiveGifts(Be = []) {
      $(Be), _();
    }, get onProgressiveGiftsChange() {
      return E();
    }, set onProgressiveGiftsChange(Be) {
      E(Be), _();
    }, get onDealBarSelect() {
      return q();
    }, set onDealBarSelect(Be) {
      q(Be), _();
    }, get onDealBarDeselect() {
      return W();
    }, set onDealBarDeselect(Be) {
      W(Be), _();
    }, get onVariantSelect() {
      return Q();
    }, set onVariantSelect(Be) {
      Q(Be), _();
    }, get onVariantsChange() {
      return C();
    }, set onVariantsChange(Be) {
      C(Be), _();
    }, get onPersonalisationsChange() {
      return L();
    }, set onPersonalisationsChange(Be) {
      L(Be), _();
    }, get personalisationInitialValues() {
      return I();
    }, set personalisationInitialValues(Be = []) {
      I(Be), _();
    } }, Le = F_();
    let ct;
    var Ct = P(Le);
    Da(Ct), Ct.__change = [__, q, i, ee];
    var It = V(Ct, 2);
    Ci(It, { get for() {
      return e(zt);
    }, get soldOut() {
      return i().showAsSoldOutEnabled;
    }, get borderHost() {
      return e(Ke);
    }, children: (Be, st) => {
      var dt = O_(), mt = _e(dt);
      Lt(mt, 17, () => e(Ae), (Gt) => Gt.id, (Gt, Ht) => {
        Va(Gt, { get badge() {
          return e(Ht);
        }, get blockLayout() {
          return l().blockLayout;
        } });
      });
      var yt = V(mt, 2), et = P(yt);
      an(et, { element: "div", class: "kaching-bundles__bar-main", onclick: Vt, children: (Gt, Ht) => {
        var fn = T_(), Fn = _e(fn), Ir = (Dt) => {
          var on = k_();
          ke(() => Ie(on, "src", e(bn))), p(Dt, on);
        }, rr = (Dt) => {
          p(Dt, m_());
        };
        T(Fn, (Dt) => {
          i().mediaImageGID ? Dt(Ir) : Dt(rr, !1);
        });
        var Rn = V(Fn, 2), Jn = P(Rn), Yn = P(Jn), Pn = P(Yn);
        it(Pn, () => e(Ue), (Dt) => {
          var on = x_();
          Ee(P(on), () => e(Ue)), w(on), p(Dt, on);
        });
        var nn = V(Pn, 2), ln = (Dt) => {
          var on = $e();
          it(_e(on), () => e(he), (kn) => {
            var _n = y_();
            Ee(P(_n), () => e(he)), w(_n), p(kn, _n);
          }), p(Dt, on);
        };
        T(nn, (Dt) => {
          e(he) && Dt(ln);
        }), w(Yn);
        var vn = V(Yn, 2), gn = P(vn), Nn = (Dt) => {
          var on = $e();
          it(_e(on), () => e(be), (kn) => {
            var _n = w_();
            Ee(P(_n), () => e(be)), w(_n), p(kn, _n);
          }), p(Dt, on);
        };
        T(gn, (Dt) => {
          e(be) && Dt(Nn);
        });
        var Mn = V(gn, 2), Hn = (Dt) => {
          {
            let on = d(() => {
              var kn, _n;
              return (_n = (kn = e(fe)) == null ? void 0 : kn[0]) == null ? void 0 : _n.variant;
            });
            qa(Dt, { get dealBlock() {
              return l();
            }, get variant() {
              return e(on);
            } });
          }
        };
        T(Mn, (Dt) => {
          e(H) || Dt(Hn);
        }), w(vn), w(Jn);
        var Vn = V(Jn, 2), Dn = P(Vn), Kn = (Dt) => {
          var on = I_(), kn = _e(on), _n = P(kn);
          it(_n, () => e(je), (ar) => {
            va(ar, { get amount() {
              return e(je);
            }, get showPricesPerItem() {
              return l().showPricesPerItem;
            }, get unitLabel() {
              return l().unitLabel;
            } });
          });
          var Lr = V(_n, 2), gr = (ar) => {
            var Mr = $e();
            it(_e(Mr), () => e(Je), (_r) => {
              var Xn = P_();
              Ee(P(Xn), () => a()(e(Je))), w(Xn), ke((hr) => Ie(Xn, "data-a11y-label", hr), [() => s()("system.original_price")]), p(_r, Xn);
            }), p(ar, Mr);
          };
          T(Lr, (ar) => {
            e(lt) && !e(Xe) && ar(gr);
          }), w(kn);
          var jr = V(kn, 2), _a = (ar) => {
            var Mr = C_(), _r = P(Mr);
            it(_r, () => e(gt).discountedPrice, (qn) => {
              var ir = S_();
              Ee(P(ir), () => a()(e(gt).discountedPrice)), w(ir), ke((zr) => Ie(ir, "data-a11y-label", zr), [() => s()("system.price")]), p(qn, ir);
            });
            var Xn = V(_r, 2), hr = (qn) => {
              var ir = $e();
              it(_e(ir), () => e(gt).compareAtPrice, (zr) => {
                var na = B_();
                Ee(P(na), () => a()(e(gt).compareAtPrice)), w(na), ke((Qs) => Ie(na, "data-a11y-label", Qs), [() => s()("system.original_price")]), p(zr, na);
              }), p(qn, ir);
            };
            T(Xn, (qn) => {
              e(ft) && !e(Xe) && qn(hr);
            }), w(Mr), p(ar, Mr);
          };
          T(jr, (ar) => {
            e(Bt) && ar(_a);
          }), p(Dt, on);
        }, ta = (Dt) => {
          var on = $e(), kn = _e(on), _n = (gr) => {
            var jr = $_(), _a = _e(jr), ar = P(_a);
            it(ar, () => e(gt).discountedPrice, (hr) => {
              {
                let qn = d(() => l().showPricesPerItem ? e(je) : e(gt).discountedPrice);
                va(hr, { get amount() {
                  return e(qn);
                }, get showPricesPerItem() {
                  return l().showPricesPerItem;
                }, get unitLabel() {
                  return l().unitLabel;
                } });
              }
            });
            var Mr = V(ar, 2), _r = (hr) => {
              var qn = $e();
              it(_e(qn), () => l().showPricesPerItem ? e(Je) : e(gt).compareAtPrice, (ir) => {
                var zr = M_();
                Ee(P(zr), () => a()(l().showPricesPerItem ? e(Je) : e(gt).compareAtPrice)), w(zr), ke((na) => Ie(zr, "data-a11y-label", na), [() => s()("system.original_price")]), p(ir, zr);
              }), p(hr, qn);
            };
            T(Mr, (hr) => {
              (l().showPricesPerItem ? e(lt) : e(ft)) && !e(Xe) && hr(_r);
            }), w(_a);
            var Xn = V(_a, 2);
            it(P(Xn), () => e(Me), (hr) => {
              var qn = z_(), ir = P(qn);
              Ee(ir, () => a()(e(Me), { preserveDecimals: !0 }));
              var zr = V(ir);
              w(qn), ke(() => {
                var na;
                return pt(zr, ` /
                    ${(na = e(re)) != null ? na : ""}`);
              }), p(hr, qn);
            }), w(Xn), p(gr, jr);
          }, Lr = (gr) => {
            var jr = A_(), _a = _e(jr);
            it(_a, () => e(gt).discountedPrice, (_r) => {
              {
                let Xn = d(() => l().showPricesPerItem ? e(je) : e(gt).discountedPrice);
                va(_r, { get amount() {
                  return e(Xn);
                }, get showPricesPerItem() {
                  return l().showPricesPerItem;
                }, get unitLabel() {
                  return l().unitLabel;
                } });
              }
            });
            var ar = V(_a, 2), Mr = (_r) => {
              var Xn = $e();
              it(_e(Xn), () => l().showPricesPerItem ? e(Je) : e(gt).compareAtPrice, (hr) => {
                var qn = D_();
                Ee(P(qn), () => a()(l().showPricesPerItem ? e(Je) : e(gt).compareAtPrice)), w(qn), ke((ir) => Ie(qn, "data-a11y-label", ir), [() => s()("system.original_price")]), p(hr, qn);
              }), p(_r, Xn);
            };
            T(ar, (_r) => {
              (l().showPricesPerItem ? e(lt) : e(ft)) && !e(Xe) && _r(Mr);
            }), p(gr, jr);
          };
          T(kn, (gr) => {
            e(Me) && !r().ignoreUnitPrice ? gr(_n) : gr(Lr, !1);
          }, !0), p(Dt, on);
        };
        T(Dn, (Dt) => {
          l().showBothPrices ? Dt(Kn) : Dt(ta, !1);
        }), w(Vn), w(Rn), p(Gt, fn);
      }, $$slots: { default: !0 } });
      var Pt = V(et, 2), Qt = (Gt) => {
        ti(Gt, { get highlights() {
          return i().highlights;
        }, get isSelected() {
          return m();
        }, get replaceLiquid() {
          return e(Oe);
        } });
      };
      T(Pt, (Gt) => {
        i().highlights && Gt(Qt);
      });
      var $t = V(Pt, 2), bt = (Gt) => {
        var Ht = V_(), fn = P(Ht);
        {
          let Fn = d(() => e(me) || e(U)[0]);
          ei(fn, { get sellingPlans() {
            return e(U);
          }, get selectedSellingPlan() {
            return e(Fn);
          }, onChange: (Ir) => {
            te(ge, Ir, !0);
          } });
        }
        w(Ht), p(Gt, Ht);
      };
      T($t, (Gt) => {
        m() && e(se) && !i().sellingPlanGid && e(U).length > 1 && Gt(bt);
      });
      var tn = V($t, 2), Wt = (Gt) => {
        var Ht = G_(), fn = P(Ht);
        Aa(fn, { get product() {
          return u();
        } }), Lt(V(fn, 2), 17, () => ({ length: e(ce) }), Yr, (Fn, Ir, rr) => {
          var Rn = q_(), Jn = P(Rn);
          {
            let Pn = d(() => {
              var vn;
              return (vn = e(R)[rr]) != null ? vn : null;
            }), nn = d(() => e(pe) ? s()("system.select_variant_placeholder") : void 0), ln = d(() => e(ce) === 1);
            nr(Jn, { get product() {
              return u();
            }, get selectedVariantId() {
              return e(Pn);
            }, get placeholderText() {
              return e(nn);
            }, get showImage() {
              return e(kt);
            }, number: rr + 1, get numberHidden() {
              return e(ln);
            }, onChange: (vn) => (function(gn, Nn) {
              const Mn = [...e(R)];
              Mn[gn] = Nn, te(R, Mn, !0), de = !0, v.set(!1), m() && (Q()({ variantId: Nn }), ve = Nn);
            })(rr, vn), onOptionChange: (vn, gn, Nn) => (function(Mn, Hn, Vn, Dn) {
              if (l().disableVariantOptionSync || Mn !== 0) return;
              const Kn = Hn - 1, ta = e(R).map((Dt) => u().variants.find((on) => on.id === Dt)).filter((Dt) => Dt != null).slice(1);
              ta.length !== 0 && ta.every((Dt) => Dt.options[Kn] === Dn) && te(R, e(R).map((Dt) => {
                const on = u().variants.find((Lr) => Lr.id === Dt);
                if (!on || on.options[Kn] !== Dn) return Dt;
                const kn = [...on.options];
                kn[Kn] = Vn;
                const _n = td(u().variants, kn);
                return _n ? _n.id : Dt;
              }), !0);
            })(rr, vn, gn, Nn) });
          }
          var Yn = V(Jn, 2);
          {
            let Pn = d(() => e(R)[rr] != null ? e(we).get(e(R)[rr]) : void 0);
            qa(Yn, { get dealBlock() {
              return l();
            }, get variant() {
              return e(Pn);
            } });
          }
          w(Rn), p(Fn, Rn);
        }), w(Ht), p(Gt, Ht);
      };
      T(tn, (Gt) => {
        e(H) && Gt(Wt);
      });
      var at = V(tn, 2), Ft = (Gt) => {
        {
          let Ht = d(() => ee(i()));
          Hl(Gt, { get value() {
            return e(A);
          }, get min() {
            return e(Ht);
          }, onChange: (fn) => te(A, fn, !0) });
        }
      };
      T(at, (Gt) => {
        m() && i().dealBarType === rn.QuantityBreak && i().quantitySelector && Gt(Ft);
      });
      var ht = V(at, 2), Et = (Gt) => {
        Mi(Gt, { get product() {
          return u();
        }, get selectedVariantIds() {
          return e(xe);
        }, get productPersonalisation() {
          return i().productPersonalisation;
        }, get quantity() {
          return e(G);
        }, get addPersonalisationModal() {
          return l().addPersonalisationModal;
        }, get onPersonalisationsChange() {
          return L();
        }, get initialValues() {
          return I();
        } });
      };
      T(ht, (Gt) => {
        m() && i().productPersonalisation && (l().blockLayout === "vertical" || l().blockLayout === "plain") && Gt(Et);
      }), w(yt);
      var qt = V(yt, 2);
      {
        let Gt = d(() => i().upsells || []);
        tl(qt, { get dealBlock() {
          return l();
        }, get dealBarId() {
          return i().id;
        }, get upsells() {
          return e(Gt);
        }, get otherProducts() {
          return g();
        }, get complementaryProducts() {
          return x();
        }, get dealBarSelected() {
          return m();
        }, get dealSellingPlan() {
          return e(ye);
        }, onChange: (Ht) => {
          te(F, Ht, !0);
        } });
      }
      var wt = V(qt, 2);
      al(wt, { get selectedDealBarIndex() {
        return S();
      }, get onChange() {
        return E();
      }, get dealBlock() {
        return l();
      }, get dealBar() {
        return i();
      }, get selected() {
        return m();
      }, get otherProducts() {
        return g();
      }, get sellingPlan() {
        return e(ye);
      }, get progressiveGifts() {
        return l().progressiveGifts;
      } });
      var Tn = V(wt, 2);
      {
        let Gt = d(() => i().freeGifts || []), Ht = d(() => {
          var fn;
          return (fn = e(ae)[0]) != null ? fn : void 0;
        });
        el(Tn, { get dealBlock() {
          return l();
        }, get freeGifts() {
          return e(Gt);
        }, get freeGiftsSummary() {
          return i().freeGiftsSummary;
        }, get otherProducts() {
          return g();
        }, get dealBarSelected() {
          return m();
        }, get sellingPlan() {
          return e(ye);
        }, get mainProductVariantId() {
          return e(Ht);
        }, onChange: (fn) => {
          te(B, fn, !0);
        } });
      }
      var wn = V(Tn, 2);
      {
        let Gt = d(() => i().multipleGiftsSelectors || []);
        rl(wn, { get dealBlock() {
          return l();
        }, get multipleGiftsSelectors() {
          return e(Gt);
        }, get sellingPlan() {
          return e(ye);
        }, get otherProducts() {
          return g();
        }, get sets() {
          return e(ue);
        }, onChange: (Ht) => {
          te(Z, Ht, !0);
        } });
      }
      p(Be, dt);
    }, $$slots: { default: !0 } });
    var un = V(It, 2), en = (Be) => {
      nl(Be, { get showAsSoldOut() {
        return i().showAsSoldOut;
      }, get replaceLiquid() {
        return e(Oe);
      } });
    };
    T(un, (Be) => {
      i().showAsSoldOutEnabled && i().showAsSoldOut && Be(en);
    }), w(Le), ke((Be) => {
      var st;
      ct = Rt(Le, 1, "kaching-bundles__bar", null, ct, Be), Ie(Le, "data-deal-bar-id", i().id), Nt(Le, e(In)), Ie(Ct, "name", `kaching-bundles-deal-${(st = y()) != null ? st : ""}`), ki(Ct, i().id), Ie(Ct, "id", e(zt)), zl(Ct, m()), Ct.disabled = i().showAsSoldOutEnabled;
    }, [() => ({ "kaching-bundles__bar--selected": m() })]), p(n, Le);
    var xt = rt(Se);
    return c(), xt;
  }
  Wn(["change"]), Ye(oc, { dealBlock: {}, dealBar: {}, product: {}, otherProducts: {}, complementaryProducts: {}, customQuantity: {}, currentVariantId: {}, currentVariantSource: {}, componentId: {}, selected: {}, globalSellingPlan: {}, selectedDealBarIndex: {}, selectedProgressiveGifts: {}, onProgressiveGiftsChange: {}, onDealBarSelect: {}, onDealBarDeselect: {}, onVariantSelect: {}, onVariantsChange: {}, onPersonalisationsChange: {}, personalisationInitialValues: {} }, [], [], !0);
  var E_ = M('<div class="kaching-bundles"><!></div>');
  function Ag(n, t) {
    var r;
    nt(t, !0);
    const a = k(t, "config", 7), s = k(t, "dealBlock", 7), o = k(t, "dealBar", 7), c = k(t, "translations", 23, () => ({})), l = k(t, "product", 7), i = k(t, "mediaImages", 23, () => []), u = k(t, "currentVariantId", 7), g = k(t, "currentVariantSource", 7, void 0), x = k(t, "variantBadges", 23, () => []), h = d(() => Sr(s(), a().brandColors)), b = d(() => Sr(o(), a().brandColors)), f = Math.random().toString(16).slice(2), { setConfig: y } = mi(a());
    Gs(), Os();
    const { setMoneyFormat: m } = Yi(a().moneyFormat), { setTranslations: z } = Si(c()), { setMediaImages: S } = Vl(i()), { setSwatchSettings: $ } = Dl({ swatchOptions: e(h).swatchOptions || [], swatchSize: e(h).swatchSize, swatchShape: e(h).swatchShape, showSelectedSwatchName: (r = e(h).showSelectedSwatchName) != null && r, pillStyle: ba(e(h)) }), { setVariantBadges: E } = _g(x());
    tt(() => {
      y(a());
    }), tt(() => {
      m(a().moneyFormat, !!e(h).showPricesWithoutDecimals);
    }), tt(() => {
      z(c());
    }), tt(() => {
      S(i());
    }), tt(() => {
      var I;
      $({ swatchOptions: e(h).swatchOptions || [], swatchSize: e(h).swatchSize, swatchShape: e(h).swatchShape, showSelectedSwatchName: (I = e(h).showSelectedSwatchName) != null && I, pillStyle: ba(e(h)) });
    }), tt(() => {
      E(x());
    });
    const q = d(() => e(h) && Sd(e(h)));
    var W = { get config() {
      return a();
    }, set config(I) {
      a(I), _();
    }, get dealBlock() {
      return s();
    }, set dealBlock(I) {
      s(I), _();
    }, get dealBar() {
      return o();
    }, set dealBar(I) {
      o(I), _();
    }, get translations() {
      return c();
    }, set translations(I = {}) {
      c(I), _();
    }, get product() {
      return l();
    }, set product(I) {
      l(I), _();
    }, get mediaImages() {
      return i();
    }, set mediaImages(I = []) {
      i(I), _();
    }, get currentVariantId() {
      return u();
    }, set currentVariantId(I) {
      u(I), _();
    }, get currentVariantSource() {
      return g();
    }, set currentVariantSource(I = void 0) {
      g(I), _();
    }, get variantBadges() {
      return x();
    }, set variantBadges(I = []) {
      x(I), _();
    } }, Q = E_(), C = P(Q), L = (I) => {
      oc(I, { selectedDealBarIndex: null, get dealBlock() {
        return e(h);
      }, get dealBar() {
        return e(b);
      }, get product() {
        return l();
      }, get currentVariantId() {
        return u();
      }, get currentVariantSource() {
        return g();
      }, get componentId() {
        return f;
      }, selected: !0, onProgressiveGiftsChange: () => {
      }, onDealBarSelect: () => {
      }, onDealBarDeselect: () => {
      }, onVariantSelect: () => {
      }, onVariantsChange: () => {
      } });
    };
    return T(C, (I) => {
      e(b).dealBarType && e(b).dealBarType !== rn.QuantityBreak && e(b).dealBarType !== rn.Bxgy || I(L);
    }), w(Q), ke(() => Nt(Q, e(q))), p(n, Q), rt(W);
  }
  customElements.define("kaching-bundles-bar", Ye(Ag, { config: { attribute: "config", type: "Object" }, dealBlock: { attribute: "deal-block", type: "Object" }, dealBar: { attribute: "deal-bar", type: "Object" }, translations: { attribute: "translations", type: "Object" }, product: { attribute: "product", type: "Object" }, mediaImages: { attribute: "media-images", type: "Array" }, currentVariantId: { attribute: "current-variant-id", type: "Number" }, currentVariantSource: { attribute: "current-variant-source", type: "String" }, variantBadges: { attribute: "variant-badges", type: "Array" } }, [], [], !1, (n) => xi(class extends n {
    constructor() {
      super(), zn(this, "component"), this.component = this;
    }
  }, n)));
  var L_ = M('<img alt="" class="kaching-bundles__bundle-products__image"/>'), j_ = M('<div class="kaching-bundles__bundle-products__image-placeholder"></div>');
  function cc(n, t) {
    nt(t, !0);
    const r = k(t, "image", 7), a = k(t, "linkUrl", 7);
    var s = { get image() {
      return r();
    }, set image(u) {
      r(u), _();
    }, get linkUrl() {
      return a();
    }, set linkUrl(u) {
      a(u), _();
    } }, o = $e(), c = _e(o), l = (u) => {
      ur(u, { get url() {
        return a();
      }, class: "kaching-bundles__bundle-products__link", children: (g, x) => {
        var h = L_();
        Ie(h, "height", 50), Ie(h, "width", 50), ke(() => Ie(h, "src", r())), p(g, h);
      }, $$slots: { default: !0 } });
    }, i = (u) => {
      p(u, j_());
    };
    return T(c, (u) => {
      r() ? u(l) : u(i, !1);
    }), p(n, o), rt(s);
  }
  Ye(cc, { image: {}, linkUrl: {} }, [], [], !0);
  var R_ = M('<span class="kaching-bundles__bundle-products__quantity"> </span>'), N_ = M('<div class="kaching-bundles__bundle-products__title"><!> <span> </span></div>');
  function uc(n, t) {
    nt(t, !0);
    const r = k(t, "title", 7), a = k(t, "quantity", 7), s = k(t, "linkUrl", 7);
    var o = { get title() {
      return r();
    }, set title(c) {
      r(c), _();
    }, get quantity() {
      return a();
    }, set quantity(c) {
      a(c), _();
    }, get linkUrl() {
      return s();
    }, set linkUrl(c) {
      s(c), _();
    } };
    return ur(n, { get url() {
      return s();
    }, class: "kaching-bundles__bundle-products__link", children: (c, l) => {
      var i = N_(), u = P(i), g = (b) => {
        var f = R_(), y = P(f);
        w(f), ke(() => {
          var m;
          return pt(y, `${(m = a()) != null ? m : ""}x`);
        }), p(b, f);
      };
      T(u, (b) => {
        a() > 1 && b(g);
      });
      var x = V(u, 2), h = P(x, !0);
      w(x), w(i), ke(() => pt(h, r())), p(c, i);
    }, $$slots: { default: !0 } }), rt(o);
  }
  Ye(uc, { title: {}, quantity: {}, linkUrl: {} }, [], [], !0);
  var Q_ = M('<span class="kaching-bundles__bundle-products__price"><!></span>'), W_ = M('<span class="kaching-bundles__bundle-products__full-price"><!></span>'), H_ = M('<span class="kaching-bundles__bundle-products__unit-price"><!> </span>'), U_ = M("<div><!> <!> <!></div>");
  function js(n, t) {
    nt(t, !0);
    const r = () => De(g, "$formatPrice", a), [a, s] = _t();
    let o = k(t, "discountedPrice", 7), c = k(t, "fullPrice", 7), l = k(t, "unitPrice", 7), i = k(t, "unitPriceReference", 7), u = k(t, "ignoreUnitPrice", 7);
    const g = Bn(), x = d(() => !!l() && !!i() && !u());
    var h = { get discountedPrice() {
      return o();
    }, set discountedPrice(q) {
      o(q), _();
    }, get fullPrice() {
      return c();
    }, set fullPrice(q) {
      c(q), _();
    }, get unitPrice() {
      return l();
    }, set unitPrice(q) {
      l(q), _();
    }, get unitPriceReference() {
      return i();
    }, set unitPriceReference(q) {
      i(q), _();
    }, get ignoreUnitPrice() {
      return u();
    }, set ignoreUnitPrice(q) {
      u(q), _();
    } }, b = U_();
    let f;
    var y = P(b);
    it(y, o, (q) => {
      var W = Q_();
      Ee(P(W), () => r()(o())), w(W), p(q, W);
    });
    var m = V(y, 2), z = (q) => {
      var W = $e();
      it(_e(W), c, (Q) => {
        var C = W_();
        Ee(P(C), () => r()(c())), w(C), p(Q, C);
      }), p(q, W);
    };
    T(m, (q) => {
      o() < c() && q(z);
    });
    var S = V(m, 2), $ = (q) => {
      var W = $e();
      it(_e(W), l, (Q) => {
        var C = H_(), L = P(C);
        Ee(L, () => r()(l(), { preserveDecimals: !0 }));
        var I = V(L);
        w(C), ke(() => {
          var N;
          return pt(I, ` / ${(N = i()) != null ? N : ""}`);
        }), p(Q, C);
      }), p(q, W);
    };
    T(S, (q) => {
      l() && i() && !u() && q($);
    }), w(b), ke((q) => f = Rt(b, 1, "kaching-bundles__bundle-products__pricing", null, f, q), [() => ({ "kaching-bundles__bundle-products__pricing--with-unit-price": e(x) })]), p(n, b);
    var E = rt(h);
    return s(), E;
  }
  Ye(js, { discountedPrice: {}, fullPrice: {}, unitPrice: {}, unitPriceReference: {}, ignoreUnitPrice: {} }, [], [], !0);
  var Z_ = M("<!> <!> <!> <!> <!>", 1), J_ = M("<!> <!>", 1), Y_ = M('<div class="kaching-bundles__bundle-products__wrapper"><!> <div class="kaching-bundles__bundle-products__content"><!> <!> <!></div></div> <!>', 1), K_ = M('<div class="kaching-bundles__bundle-products__product"><!></div>');
  function Tg(n, t) {
    nt(t, !0);
    const r = () => De(S, "$config", s), a = () => De(E, "$translate", s), [s, o] = _t();
    let c = k(t, "dealBlock", 7), l = k(t, "layout", 7), i = k(t, "bundleProduct", 7), u = k(t, "product", 7), g = k(t, "dealBarSelected", 7), x = k(t, "currentVariantId", 7), h = k(t, "mainVariantId", 7), b = k(t, "priceRounding", 7), f = k(t, "sellingPlan", 7), y = k(t, "dealBar", 7), m = k(t, "sets", 7), z = k(t, "onChange", 7);
    const S = $n(), $ = Bn(), E = Ot(), q = Bi(), W = jn();
    let Q = Ge(void 0);
    const C = d(() => !!i().variantGIDs), L = d(() => {
      var ae, xe;
      return e(C) && u() ? u().variants.filter((fe) => i().variantGIDs.some((we) => Xt(we) === fe.id)) : (xe = (ae = u()) == null ? void 0 : ae.variants) != null ? xe : [];
    }), I = d(() => {
      var ae, xe, fe, we;
      const ge = i().productGID === "default", U = !!((ae = c().defaultVariantsV2) != null && ae.length);
      if (ge && U && u()) {
        const X = u().id, se = (we = (fe = (xe = c().defaultVariantsV2) == null ? void 0 : xe.find((me) => Xt(me.productGID) === X && me.dealBarId === y().id)) == null ? void 0 : fe.variantGIDs) == null ? void 0 : we[0];
        if (se) return Xt(se);
      }
      if (i().defaultVariantGID) return Xt(i().defaultVariantGID);
    }), N = d(() => {
      var ae;
      return (ae = y().requireVariantSelectionEnabled) != null && ae && e(L).length > 1;
    }), Y = d(() => {
      const ae = e(Q) || e(I);
      if (ae !== void 0 && e(L).some(({ id: xe }) => xe === ae))
        return ae;
    }), oe = d(() => e(N) && e(Y) === void 0), j = d(() => {
      const ae = e(Q) || e(I);
      return ae !== void 0 && e(L).some(({ id: xe }) => xe === ae) ? ae : i().productGID === "default" && x() ? x() : i().variantGIDs ? i().variantGIDs.length === 0 ? void 0 : Xt(i().variantGIDs[0]) : e(L).length > 0 ? e(L)[0].id : void 0;
    }), v = d(() => {
      var ae;
      return e(j) ? (ae = u()) == null ? void 0 : ae.variants.find((xe) => xe.id === e(j)) : void 0;
    }), B = d(() => u() && e(v) && dr(u(), e(v), f())), Z = d(() => i().quantity * m()), F = d(() => Ta({ discountType: i().discountType, discountValue: i().discountValue, discountQuantity: i().quantity, variantQuantities: e(v) ? [{ variant: e(v), quantity: e(Z) }] : [], currencyRate: r().currencyRate, priceRounding: b(), sellingPlan: e(B), onAmountDiscountExceedsPrice: Or })), O = d(() => (function(ae) {
      if (!ae) return 0;
      let xe = ae.price;
      return c().useProductCompareAtPrice && ae.compareAtPrice && (xe = Math.max(xe, ae.compareAtPrice)), xe * e(Z);
    })(e(v))), ie = d(() => e(v) ? No(e(v)) : null), G = d(() => e(v) ? Er([{ variant: e(v), quantity: e(Z) }]) : null), A = d(() => e(G) ? e(F) / e(G) : null), ce = d(() => {
      var ae;
      return (ae = u()) != null && ae.url && e(v) ? `${u().url}?variant=${e(v).id}` : void 0;
    }), ue = d(() => {
      var ae, xe;
      return De(W, "$getMediaImageUrl", s)(i().mediaImageGID) || ((ae = e(v)) == null ? void 0 : ae.image) || ((xe = u()) == null ? void 0 : xe.image);
    }), H = d(() => g() && u() && e(L).length > 1 && (e(j) || e(N))), ee = d(() => g() && i().productGID !== "default" ? e(ce) : void 0), ve = d(() => u() ? i().title ? Cn({ priceFormatter: De($, "$formatPrice", s), product: u(), totalFullPrice: e(O), totalDiscountedPrice: e(F), quantity: e(Z), unitQuantity: e(G) })(a()(i().title)) : u().title : "");
    function D(ae) {
      te(Q, ae, !0), q.set(!1);
    }
    let R;
    tt(() => {
      e(v) && e(Z) && (e(oe), sn(() => {
        z()({ variant: e(v), product: u(), quantity: e(Z), variantSelectionPending: e(oe) });
      }));
    }), yr(() => {
      i().productGID, te(Q, void 0), R = void 0;
    }), yr(() => {
      if (e(N)) return void (R !== void 0 && e(Q) === R && (te(Q, void 0), R = void 0));
      const ae = i().productGID === "default";
      if (!(ae || !c().disableVariantOptionSync)) return;
      const xe = ae ? x() : h();
      if (!xe || !u() || xe === R) return;
      const fe = R;
      if (R = xe, !e(L).some((U) => U.id === xe)) return;
      const we = e(Q) === void 0 && e(I) === void 0, ge = e(Q) === fe && fe !== void 0;
      (we || ge) && te(Q, xe, !0);
    });
    var de = { get dealBlock() {
      return c();
    }, set dealBlock(ae) {
      c(ae), _();
    }, get layout() {
      return l();
    }, set layout(ae) {
      l(ae), _();
    }, get bundleProduct() {
      return i();
    }, set bundleProduct(ae) {
      i(ae), _();
    }, get product() {
      return u();
    }, set product(ae) {
      u(ae), _();
    }, get dealBarSelected() {
      return g();
    }, set dealBarSelected(ae) {
      g(ae), _();
    }, get currentVariantId() {
      return x();
    }, set currentVariantId(ae) {
      x(ae), _();
    }, get mainVariantId() {
      return h();
    }, set mainVariantId(ae) {
      h(ae), _();
    }, get priceRounding() {
      return b();
    }, set priceRounding(ae) {
      b(ae), _();
    }, get sellingPlan() {
      return f();
    }, set sellingPlan(ae) {
      f(ae), _();
    }, get dealBar() {
      return y();
    }, set dealBar(ae) {
      y(ae), _();
    }, get sets() {
      return m();
    }, set sets(ae) {
      m(ae), _();
    }, get onChange() {
      return z();
    }, set onChange(ae) {
      z(ae), _();
    } }, pe = $e(), ne = _e(pe), J = (ae) => {
      var xe = K_(), fe = P(xe), we = (U) => {
        var X = Z_(), se = _e(X);
        cc(se, { get image() {
          return e(ue);
        }, get linkUrl() {
          return e(ee);
        } });
        var me = V(se, 2);
        uc(me, { get title() {
          return e(ve);
        }, get quantity() {
          return e(Z);
        }, get linkUrl() {
          return e(ee);
        } });
        var ye = V(me, 2), ze = (He) => {
          js(He, { get discountedPrice() {
            return e(F);
          }, get fullPrice() {
            return e(O);
          }, get unitPrice() {
            return e(A);
          }, get unitPriceReference() {
            return e(ie);
          }, get ignoreUnitPrice() {
            return r().ignoreUnitPrice;
          } });
        };
        T(ye, (He) => {
          i().hidePrice || He(ze);
        });
        var Te = V(ye, 2);
        qa(Te, { get dealBlock() {
          return c();
        }, get variant() {
          return e(v);
        } });
        var Re = V(Te, 2), Ve = (He) => {
          {
            let Je = d(() => ({ ...u(), variants: e(L) })), qe = d(() => {
              var Ce;
              return e(N) ? (Ce = e(Y)) != null ? Ce : null : e(j) || 0;
            }), re = d(() => e(N) ? a()("system.select_variant_placeholder") : void 0);
            nr(He, { get product() {
              return e(Je);
            }, get selectedVariantId() {
              return e(qe);
            }, get placeholderText() {
              return e(re);
            }, onChange: D });
          }
        };
        T(Re, (He) => {
          e(H) && He(Ve);
        }), p(U, X);
      }, ge = (U) => {
        var X = Y_(), se = _e(X), me = P(se);
        cc(me, { get image() {
          return e(ue);
        }, get linkUrl() {
          return e(ee);
        } });
        var ye = V(me, 2), ze = P(ye);
        uc(ze, { get title() {
          return e(ve);
        }, get quantity() {
          return e(Z);
        }, get linkUrl() {
          return e(ee);
        } });
        var Te = V(ze, 2);
        qa(Te, { get dealBlock() {
          return c();
        }, get variant() {
          return e(v);
        } });
        var Re = V(Te, 2), Ve = (qe) => {
          var re = J_(), Ce = _e(re);
          {
            let Oe = d(() => ({ ...u(), variants: e(L) }));
            Aa(Ce, { get product() {
              return e(Oe);
            } });
          }
          var Me = V(Ce, 2);
          {
            let Oe = d(() => ({ ...u(), variants: e(L) })), Ue = d(() => {
              var he;
              return e(N) ? (he = e(Y)) != null ? he : null : e(j) || 0;
            }), be = d(() => e(N) ? a()("system.select_variant_placeholder") : void 0);
            nr(Me, { get product() {
              return e(Oe);
            }, get selectedVariantId() {
              return e(Ue);
            }, get placeholderText() {
              return e(be);
            }, onChange: D });
          }
          p(qe, re);
        };
        T(Re, (qe) => {
          e(H) && qe(Ve);
        }), w(ye), w(se);
        var He = V(se, 2), Je = (qe) => {
          js(qe, { get discountedPrice() {
            return e(F);
          }, get fullPrice() {
            return e(O);
          }, get unitPrice() {
            return e(A);
          }, get unitPriceReference() {
            return e(ie);
          }, get ignoreUnitPrice() {
            return r().ignoreUnitPrice;
          } });
        };
        T(He, (qe) => {
          i().hidePrice || qe(Je);
        }), p(U, X);
      };
      T(fe, (U) => {
        l() === "horizontal" ? U(we) : U(ge, !1);
      }), w(xe), p(ae, xe);
    };
    T(ne, (ae) => {
      u() && ae(J);
    }), p(n, pe);
    var K = rt(de);
    return o(), K;
  }
  Ye(Tg, { dealBlock: {}, layout: {}, bundleProduct: {}, product: {}, dealBarSelected: {}, currentVariantId: {}, mainVariantId: {}, priceRounding: {}, sellingPlan: {}, dealBar: {}, sets: {}, onChange: {} }, [], [], !0);
  var X_ = Ln('<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="10" fill="currentColor"></circle><path fill="#fff" d="M5 9h10v2H5z"></path><path fill="#fff" d="M11 5v10H9V5z"></path></svg>');
  function Vg(n) {
    p(n, X_());
  }
  function e0(n, t, r) {
    t()({ dealBarId: r().id, preselected: !1 });
  }
  Ye(Vg, {}, [], [], !0);
  var t0 = M('<img class="kaching-bundles__bar-image" alt=""/>'), n0 = M('<div class="kaching-bundles__bar-radio"></div>'), r0 = M('<span class="kaching-bundles__bar-title"><!></span>'), a0 = M('<span class="kaching-bundles__bar-label"><!></span>'), i0 = M('<div class="kaching-bundles__bar-subtitle"><!></div>'), l0 = M('<div class="kaching-bundles__bar-full-price"><!></div>'), s0 = M('<div class="kaching-bundles__bar-price"><!></div>'), o0 = M('<div class="kaching-bundles__bar-full-price"><!></div>'), c0 = M('<div class="kaching-bundles__bar-pricing-row kaching-bundles__bar-pricing-row--secondary"><!> <!></div>'), u0 = M('<div class="kaching-bundles__bar-pricing-row kaching-bundles__bar-pricing-row--main"><!> <!></div> <!>', 1), d0 = M('<div class="kaching-bundles__bar-full-price"><!></div>'), g0 = M("<!> <!>", 1), h0 = M('<!> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!> <!></div> <!></div> <div class="kaching-bundles__bar-pricing"><!></div></div>', 1), p0 = M('<div class="kaching-bundles__bundle-products__product kaching-bundles__bundle-products__product--placeholder"><span>Select product</span></div>'), b0 = M('<div class="kaching-bundles__bundle-products__divider"><div class="kaching-bundles__bundle-products__divider-line">&ZeroWidthSpace;</div> <div class="kaching-bundles__bundle-products__divider-icon"><!></div> <div class="kaching-bundles__bundle-products__divider-line">&ZeroWidthSpace;</div></div>'), f0 = M("<!> <!>", 1), v0 = M("<div></div>"), _0 = M('<!> <div class="kaching-bundles__bar-wrapper"><!> <!> <!> <!> <!></div> <!> <!> <!> <!>', 1), k0 = M('<div><input type="radio"/> <!> <!></div>');
  function qg(n, t) {
    nt(t, !0);
    const r = () => De(Y, "$config", o), a = () => De(I, "$formatPrice", o), s = () => De(L, "$translate", o), [o, c] = _t(), l = k(t, "dealBlock", 7), i = k(t, "dealBar", 7), u = k(t, "product", 7), g = k(t, "otherProducts", 23, () => []), x = k(t, "complementaryProducts", 23, () => []), h = k(t, "currentVariantId", 7), b = k(t, "componentId", 7), f = k(t, "selectedDealBarIndex", 7), y = k(t, "selected", 7, !1), m = k(t, "sellingPlan", 7), z = k(t, "selectedProgressiveGifts", 23, () => []), S = k(t, "onProgressiveGiftsChange", 7), $ = k(t, "onDealBarSelect", 7), E = k(t, "onDealBarDeselect", 7), q = k(t, "onVariantSelect", 7), W = k(t, "onVariantsChange", 7), Q = k(t, "onPersonalisationsChange", 7), C = k(t, "personalisationInitialValues", 23, () => []), L = Ot(), I = Bn(), N = jn(), Y = $n();
    let oe = Ge(ut({})), j = Ge(ut([])), v = Ge(ut([])), B = Ge(ut([])), Z = Ge(1);
    const F = d(() => `${i().id}_${b()}`), O = d(() => i().bundleProducts.filter(({ productGID: be }) => be)), ie = d(() => e(O).every((be) => Je(be, u(), g()))), G = d(() => i().showProductsOnlyWhenSelected && !y()), A = d(() => e(O).every((be) => {
      var he;
      const Ae = Je(be, u(), g());
      return (he = Ae == null ? void 0 : Ae.availableForSale) != null && he;
    })), ce = d(() => l() ? (function(be, he) {
      return i().bundleProducts.map((Ke) => {
        const Ze = he[Ke.id];
        if (!Ze) return 0;
        const { variant: je, quantity: lt } = Ze;
        let Xe = je.price;
        return je.compareAtPrice && be.useProductCompareAtPrice && (Xe = Math.max(Xe, je.compareAtPrice)), Xe * lt;
      }).reduce((Ke, Ze) => Ke + Ze, 0);
    })(l(), e(oe)) : 0), ue = d(() => l().dealBars.findIndex((be) => be.id === i().id) + 1), H = d(() => El([...e(j), ...Ll(e(v)), ...Rl(l(), e(ue), g(), m(), z(), y())])), ee = d(() => e(ce) + e(H)), ve = d(() => l().priceRounding ? { perItem: l().showPricesPerItem, precision: l().priceRoundingPrecision, v2: r().featureFlags.price_rounding_v2 || !1 } : void 0), D = d(() => l() ? Zo(i(), e(oe), r().currencyRate, e(ve), m(), Or) : 0), R = d(() => e(O).reduce((be, he) => be + he.quantity, 0) * e(Z)), de = d(() => Math.ceil(e(D) / (e(R) || 1))), pe = d(() => Math.ceil(e(ce) / (e(R) || 1))), ne = d(() => ec(e(R) === 1, e(ee), e(pe))), J = d(() => e(ee) > e(D)), K = d(() => !!l().hideFullPrice), ae = d(() => jl(l(), i(), y(), e(B), { discountedPrice: e(D), compareAtPrice: e(ee) })), xe = d(() => e(ae).compareAtPrice > e(ae).discountedPrice), fe = d(() => e(R) > 1 || e(ae).discountedPrice !== e(D) || e(ae).compareAtPrice !== e(ee)), we = d(() => Er(Object.values(e(oe)))), ge = d(() => e(O).every((be) => be.productGID === "default" || Xt(be.productGID) === u().id)), U = d(() => {
      var be;
      const he = e(O)[0];
      if (he) return (be = e(oe)[he.id]) == null ? void 0 : be.variant.id;
    }), X = d(() => l().showPricesPerItem && e(ge)), se = d(() => Cn({ priceFormatter: a(), product: u(), dealBar: i(), totalFullPrice: e(ce), totalCompareAtPrice: e(ee), totalDiscountedPrice: e(D), quantity: 1, unitQuantity: e(we), sellingPlan: m() })), me = d(() => e(se)(s()(i().title))), ye = d(() => e(se)(s()(i().subtitle))), ze = d(() => e(se)(s()(i().label))), Te = d(() => Ol(l(), i()).map((be) => Ka(be, s(), e(se)))), Re = d(() => Xa(e(Te))), Ve = d(() => De(N, "$getMediaImageUrl", o)(i().mediaImageGID) || Nl);
    function He(be) {
      y() && (be.preventDefault(), be.stopPropagation(), E()());
    }
    function Je(be, he, Ae) {
      if (be.productGID) return be.productGID === "default" ? he : Ae.find((Ke) => Ke.id === Xt(be.productGID));
    }
    Za(() => {
      y() && $()({ dealBarId: i().id, preselected: !0 });
    }), tt(() => {
      y() && (Qa(e(oe)), Qa(e(B)), Qa(e(j)), Qa(e(v)), m(), e(H), sn(() => {
        (function() {
          var be;
          if (!i().bundleProducts.map(({ id: ft }) => ft).every((ft) => e(oe)[ft])) return;
          const he = [];
          for (const ft of i().bundleProducts) {
            const Bt = e(oe)[ft.id];
            Bt && he.push({ id: ft.id, variant: Bt.variant, product: Bt.product, quantity: Bt.quantity, variantSelectionPending: Bt.variantSelectionPending });
          }
          if (he.length === 0) return;
          const Ae = e(D) + e(B).reduce((ft, Bt) => ft + Bt.discountedPrice, 0), Ke = e(j).reduce((ft, Bt) => Bt.showPrice ? ft + Bt.fullPrice : ft, 0) + e(v).reduce((ft, Bt) => ft + Bt.fullPrice * Bt.quantity, 0), Ze = e(ee) + e(B).reduce((ft, Bt) => ft + Bt.fullPrice, 0), je = Zo(i(), e(oe), r().currencyRate, e(ve), void 0, Or), lt = u().sellingPlans.map((ft) => ({ sellingPlanId: ft.id, discountedPrice: Zo(i(), e(oe), r().currencyRate, e(ve), ft, Or) })), Xe = (be = i().requireVariantSelectionEnabled) != null && be, gt = Xe ? i().bundleProducts.filter(({ id: ft }) => {
            var Bt;
            return (Bt = e(oe)[ft]) == null ? void 0 : Bt.variantSelectionPending;
          }).length : 0;
          W()({ bundleProducts: he, freeGifts: [...e(j), ...e(v)], upsells: e(B), pricing: { discountedPrice: Ae, fullPrice: Ze, giftValue: Ke, compareAtGiftValue: e(H), discountedPricePerItem: e(D), fullPricePerItem: e(ce), discountedPriceWithoutSellingPlan: je, discountedPricesForSellingPlans: lt }, validation: { requiresItemSelection: Xe, allItemsSelected: gt === 0, missingItemsCount: gt } });
        })();
      }));
    });
    const qe = d(() => i().showAsSoldOutEnabled && i().showAsSoldOut ? Wl(i().showAsSoldOut) : "");
    var re = { get dealBlock() {
      return l();
    }, set dealBlock(be) {
      l(be), _();
    }, get dealBar() {
      return i();
    }, set dealBar(be) {
      i(be), _();
    }, get product() {
      return u();
    }, set product(be) {
      u(be), _();
    }, get otherProducts() {
      return g();
    }, set otherProducts(be = []) {
      g(be), _();
    }, get complementaryProducts() {
      return x();
    }, set complementaryProducts(be = []) {
      x(be), _();
    }, get currentVariantId() {
      return h();
    }, set currentVariantId(be) {
      h(be), _();
    }, get componentId() {
      return b();
    }, set componentId(be) {
      b(be), _();
    }, get selectedDealBarIndex() {
      return f();
    }, set selectedDealBarIndex(be) {
      f(be), _();
    }, get selected() {
      return y();
    }, set selected(be = !1) {
      y(be), _();
    }, get sellingPlan() {
      return m();
    }, set sellingPlan(be) {
      m(be), _();
    }, get selectedProgressiveGifts() {
      return z();
    }, set selectedProgressiveGifts(be = []) {
      z(be), _();
    }, get onProgressiveGiftsChange() {
      return S();
    }, set onProgressiveGiftsChange(be) {
      S(be), _();
    }, get onDealBarSelect() {
      return $();
    }, set onDealBarSelect(be) {
      $(be), _();
    }, get onDealBarDeselect() {
      return E();
    }, set onDealBarDeselect(be) {
      E(be), _();
    }, get onVariantSelect() {
      return q();
    }, set onVariantSelect(be) {
      q(be), _();
    }, get onVariantsChange() {
      return W();
    }, set onVariantsChange(be) {
      W(be), _();
    }, get onPersonalisationsChange() {
      return Q();
    }, set onPersonalisationsChange(be) {
      Q(be), _();
    }, get personalisationInitialValues() {
      return C();
    }, set personalisationInitialValues(be = []) {
      C(be), _();
    } }, Ce = $e(), Me = _e(Ce), Oe = (be) => {
      var he = k0();
      let Ae;
      var Ke = P(he);
      Da(Ke), Ke.__change = [e0, $, i];
      var Ze = V(Ke, 2);
      Ci(Ze, { get for() {
        return e(F);
      }, get soldOut() {
        return i().showAsSoldOutEnabled;
      }, get borderHost() {
        return e(Re);
      }, children: (Xe, gt) => {
        var ft = _0(), Bt = _e(ft);
        Lt(Bt, 17, () => e(Te), (xt) => xt.id, (xt, Be) => {
          Va(xt, { get badge() {
            return e(Be);
          }, get blockLayout() {
            return l().blockLayout;
          } });
        });
        var kt = V(Bt, 2), zt = P(kt);
        an(zt, { element: "div", class: "kaching-bundles__bar-main", onclick: He, children: (xt, Be) => {
          var st = h0(), dt = _e(st), mt = (qt) => {
            var wt = t0();
            ke(() => Ie(wt, "src", e(Ve))), p(qt, wt);
          }, yt = (qt) => {
            p(qt, n0());
          };
          T(dt, (qt) => {
            i().mediaImageGID ? qt(mt) : qt(yt, !1);
          });
          var et = V(dt, 2), Pt = P(et), Qt = P(Pt), $t = P(Qt);
          it($t, () => e(me), (qt) => {
            var wt = r0();
            Ee(P(wt), () => e(me)), w(wt), p(qt, wt);
          });
          var bt = V($t, 2), tn = (qt) => {
            var wt = $e();
            it(_e(wt), () => e(ze), (Tn) => {
              var wn = a0();
              Ee(P(wn), () => e(ze)), w(wn), p(Tn, wn);
            }), p(qt, wt);
          };
          T(bt, (qt) => {
            e(ze) && qt(tn);
          }), w(Qt);
          var Wt = V(Qt, 2), at = (qt) => {
            var wt = $e();
            it(_e(wt), () => e(ye), (Tn) => {
              var wn = i0();
              Ee(P(wn), () => e(ye)), w(wn), p(Tn, wn);
            }), p(qt, wt);
          };
          T(Wt, (qt) => {
            e(ye) && qt(at);
          }), w(Pt);
          var Ft = V(Pt, 2), ht = P(Ft), Et = (qt) => {
            var wt = $e(), Tn = _e(wt), wn = (Ht) => {
              var fn = u0(), Fn = _e(fn), Ir = P(Fn);
              it(Ir, () => e(de), (Pn) => {
                va(Pn, { get amount() {
                  return e(de);
                }, get showPricesPerItem() {
                  return e(X);
                }, get unitLabel() {
                  return l().unitLabel;
                } });
              });
              var rr = V(Ir, 2), Rn = (Pn) => {
                var nn = $e();
                it(_e(nn), () => e(ne), (ln) => {
                  var vn = l0();
                  Ee(P(vn), () => a()(e(ne))), w(vn), ke((gn) => Ie(vn, "data-a11y-label", gn), [() => s()("system.original_price")]), p(ln, vn);
                }), p(Pn, nn);
              };
              T(rr, (Pn) => {
                e(J) && !e(K) && Pn(Rn);
              }), w(Fn);
              var Jn = V(Fn, 2), Yn = (Pn) => {
                var nn = c0(), ln = P(nn);
                it(ln, () => e(ae).discountedPrice, (Nn) => {
                  var Mn = s0();
                  Ee(P(Mn), () => a()(e(ae).discountedPrice)), w(Mn), ke((Hn) => Ie(Mn, "data-a11y-label", Hn), [() => s()("system.price")]), p(Nn, Mn);
                });
                var vn = V(ln, 2), gn = (Nn) => {
                  var Mn = $e();
                  it(_e(Mn), () => e(ae).compareAtPrice, (Hn) => {
                    var Vn = o0();
                    Ee(P(Vn), () => a()(e(ae).compareAtPrice)), w(Vn), ke((Dn) => Ie(Vn, "data-a11y-label", Dn), [() => s()("system.original_price")]), p(Hn, Vn);
                  }), p(Nn, Mn);
                };
                T(vn, (Nn) => {
                  e(xe) && !e(K) && Nn(gn);
                }), w(nn), p(Pn, nn);
              };
              T(Jn, (Pn) => {
                e(fe) && Pn(Yn);
              }), p(Ht, fn);
            }, Gt = (Ht) => {
              var fn = g0(), Fn = _e(fn);
              it(Fn, () => e(ae).discountedPrice, (Rn) => {
                {
                  let Jn = d(() => e(X) ? e(de) : e(ae).discountedPrice);
                  va(Rn, { get amount() {
                    return e(Jn);
                  }, get showPricesPerItem() {
                    return e(X);
                  }, get unitLabel() {
                    return l().unitLabel;
                  } });
                }
              });
              var Ir = V(Fn, 2), rr = (Rn) => {
                var Jn = $e();
                it(_e(Jn), () => e(X) ? e(ne) : e(ae).compareAtPrice, (Yn) => {
                  var Pn = d0();
                  Ee(P(Pn), () => a()(e(X) ? e(ne) : e(ae).compareAtPrice)), w(Pn), ke((nn) => Ie(Pn, "data-a11y-label", nn), [() => s()("system.original_price")]), p(Yn, Pn);
                }), p(Rn, Jn);
              };
              T(Ir, (Rn) => {
                (e(X) ? e(J) : e(xe)) && !e(K) && Rn(rr);
              }), p(Ht, fn);
            };
            T(Tn, (Ht) => {
              l().showBothPrices && e(ge) ? Ht(wn) : Ht(Gt, !1);
            }), p(qt, wt);
          };
          T(ht, (qt) => {
            e(ie) && qt(Et);
          }), w(Ft), w(et), p(xt, st);
        }, $$slots: { default: !0 } });
        var Vt = V(zt, 2), jt = (xt) => {
          ti(xt, { get highlights() {
            return i().highlights;
          }, get isSelected() {
            return y();
          }, get replaceLiquid() {
            return e(se);
          } });
        };
        T(Vt, (xt) => {
          i().highlights && xt(jt);
        });
        var dn = V(Vt, 2), bn = (xt) => {
          Hl(xt, { get value() {
            return e(Z);
          }, onChange: (Be) => {
            te(Z, Be, !0);
          } });
        };
        T(dn, (xt) => {
          y() && i().quantitySelector && xt(bn);
        });
        var In = V(dn, 2), Se = (xt) => {
          var Be = v0();
          let st;
          Lt(Be, 23, () => i().bundleProducts, (dt) => dt.id, (dt, mt, yt) => {
            var et = f0(), Pt = _e(et), Qt = (Wt) => {
              {
                let at = d(() => Je(e(mt), u(), g())), Ft = d(() => i().layout || "horizontal");
                Tg(Wt, { get dealBar() {
                  return i();
                }, get bundleProduct() {
                  return e(mt);
                }, get product() {
                  return e(at);
                }, get dealBlock() {
                  return l();
                }, get layout() {
                  return e(Ft);
                }, get dealBarSelected() {
                  return y();
                }, get priceRounding() {
                  return e(ve);
                }, get currentVariantId() {
                  return h();
                }, get mainVariantId() {
                  return e(U);
                }, get sellingPlan() {
                  return m();
                }, get sets() {
                  return e(Z);
                }, onChange: (ht) => (function(Et, qt) {
                  const { variant: wt, product: Tn, quantity: wn, variantSelectionPending: Gt } = qt;
                  e(oe)[Et] = { variant: wt, product: Tn, quantity: wn, variantSelectionPending: Gt }, y() && i().bundleProducts.map(({ id: Ht }) => Ht).every((Ht) => e(oe)[Ht]) && (Et !== i().bundleProducts[0].id || Gt || q()({ variantId: wt.id }));
                })(e(mt).id, ht) });
              }
            }, $t = (Wt) => {
              var at = $e(), Ft = _e(at), ht = (Et) => {
                p(Et, p0());
              };
              T(Ft, (Et) => {
                r().preview && Et(ht);
              }, !0), p(Wt, at);
            };
            T(Pt, (Wt) => {
              e(mt).productGID ? Wt(Qt) : Wt($t, !1);
            });
            var bt = V(Pt, 2), tn = (Wt) => {
              var at = b0(), Ft = V(P(at), 2);
              Vg(P(Ft)), w(Ft), Ca(2), w(at), p(Wt, at);
            };
            T(bt, (Wt) => {
              e(yt) < i().bundleProducts.length - 1 && Wt(tn);
            }), p(dt, et);
          }), w(Be), ke((dt) => st = Rt(Be, 1, "kaching-bundles__bundle-products", null, st, dt), [() => ({ "kaching-bundles__bundle-products--vertical": i().layout === "vertical", "kaching-bundles__bundle-products--hidden": e(G) })]), p(xt, Be);
        };
        T(In, (xt) => {
          e(ie) && xt(Se);
        });
        var Le = V(In, 2), ct = (xt) => {
          {
            let Be = d(() => e(U) ? [e(U)] : []);
            Mi(xt, { get product() {
              return u();
            }, get productPersonalisation() {
              return i().productPersonalisation;
            }, get selectedVariantIds() {
              return e(Be);
            }, get quantity() {
              return e(Z);
            }, get addPersonalisationModal() {
              return l().addPersonalisationModal;
            }, get onPersonalisationsChange() {
              return Q();
            }, get initialValues() {
              return C();
            } });
          }
        };
        T(Le, (xt) => {
          y() && i().productPersonalisation && (l().blockLayout === "vertical" || l().blockLayout === "plain") && xt(ct);
        }), w(kt);
        var Ct = V(kt, 2);
        {
          let xt = d(() => i().upsells || []);
          tl(Ct, { get dealBlock() {
            return l();
          }, get dealBarId() {
            return i().id;
          }, get upsells() {
            return e(xt);
          }, get otherProducts() {
            return g();
          }, get complementaryProducts() {
            return x();
          }, get dealBarSelected() {
            return y();
          }, get dealSellingPlan() {
            return m();
          }, get sets() {
            return e(Z);
          }, onChange: (Be) => {
            te(B, Be, !0);
          } });
        }
        var It = V(Ct, 2);
        al(It, { get selectedDealBarIndex() {
          return f();
        }, get onChange() {
          return S();
        }, get dealBlock() {
          return l();
        }, get dealBar() {
          return i();
        }, get otherProducts() {
          return g();
        }, get selected() {
          return y();
        }, get sellingPlan() {
          return m();
        }, get progressiveGifts() {
          return l().progressiveGifts;
        } });
        var un = V(It, 2);
        {
          let xt = d(() => i().freeGifts || []);
          el(un, { get dealBlock() {
            return l();
          }, get freeGifts() {
            return e(xt);
          }, get freeGiftsSummary() {
            return i().freeGiftsSummary;
          }, get otherProducts() {
            return g();
          }, get dealBarSelected() {
            return y();
          }, get sellingPlan() {
            return m();
          }, get sets() {
            return e(Z);
          }, onChange: (Be) => {
            te(j, Be, !0);
          } });
        }
        var en = V(un, 2);
        {
          let xt = d(() => i().multipleGiftsSelectors || []);
          rl(en, { get dealBlock() {
            return l();
          }, get multipleGiftsSelectors() {
            return e(xt);
          }, get sellingPlan() {
            return m();
          }, get otherProducts() {
            return g();
          }, get sets() {
            return e(Z);
          }, onChange: (Be) => {
            te(v, Be, !0);
          } });
        }
        p(Xe, ft);
      }, $$slots: { default: !0 } });
      var je = V(Ze, 2), lt = (Xe) => {
        nl(Xe, { get showAsSoldOut() {
          return i().showAsSoldOut;
        }, get replaceLiquid() {
          return e(se);
        } });
      };
      T(je, (Xe) => {
        i().showAsSoldOutEnabled && i().showAsSoldOut && Xe(lt);
      }), w(he), ke((Xe) => {
        var gt;
        Ae = Rt(he, 1, "kaching-bundles__bar", null, Ae, Xe), Ie(he, "data-deal-bar-id", i().id), Nt(he, e(qe)), Ie(Ke, "name", `kaching-bundles-deal-${(gt = b()) != null ? gt : ""}`), ki(Ke, i().id), Ie(Ke, "id", e(F)), zl(Ke, y()), Ke.disabled = i().showAsSoldOutEnabled;
      }, [() => ({ "kaching-bundles__bar--selected": y(), "kaching-bundles__bar--disabled": !e(A) && r().preview })]), p(be, he);
    };
    T(Me, (be) => {
      (e(A) || r().preview) && be(Oe);
    }), p(n, Ce);
    var Ue = rt(re);
    return c(), Ue;
  }
  Wn(["change"]), Ye(qg, { dealBlock: {}, dealBar: {}, product: {}, otherProducts: {}, complementaryProducts: {}, currentVariantId: {}, componentId: {}, selectedDealBarIndex: {}, selected: {}, sellingPlan: {}, selectedProgressiveGifts: {}, onProgressiveGiftsChange: {}, onDealBarSelect: {}, onDealBarDeselect: {}, onVariantSelect: {}, onVariantsChange: {}, onPersonalisationsChange: {}, personalisationInitialValues: {} }, [], [], !0);
  var m0 = M('<img class="kaching-bundles__mix-and-match-choose-product__product-image" alt=""/>'), x0 = M('<span class="kaching-bundles__mix-and-match-choose-product__product-title"> </span>'), y0 = M('<span class="kaching-bundles__mix-and-match-choose-product__subtitle"><!></span>'), w0 = M('<div class="kaching-bundles__mix-and-match-choose-product__product-price"><!></div>'), P0 = M('<div class="kaching-bundles__mix-and-match-choose-product__product-compare-at-price"><!></div>'), S0 = M('<div class="kaching-bundles__mix-and-match-choose-product__product-price-container"><!> <!></div>'), B0 = M("<div><!> <!></div>"), C0 = M('<div class="kaching-bundles__mix-and-match-choose-product__product"><div class="kaching-bundles__mix-and-match-choose-product__product-container"><!> <div class="kaching-bundles__mix-and-match-choose-product__product-content"><!> <!> <!> <!> <!></div></div> <!></div>');
  function Gg(n, t) {
    var r;
    nt(t, !0);
    const a = () => De(y, "$config", c), s = () => De(f, "$formatPrice", c), o = () => De(b, "$translate", c), [c, l] = _t(), i = k(t, "product", 7), u = k(t, "dealBlock", 7), g = k(t, "dealBar", 7), x = k(t, "modal", 7), h = k(t, "onChoose", 7), b = Ot(), f = Bn(), y = $n();
    let m = Ge(ut(((r = i().variants.find((H) => H.availableForSale)) == null ? void 0 : r.id) || i().variants[0].id));
    const z = d(() => i().variants.find((H) => H.id === e(m)) || i().variants[0]), S = d(() => u().priceRounding ? { perItem: !1, precision: u().priceRoundingPrecision, v2: a().featureFlags.price_rounding_v2 || !1 } : void 0), $ = d(() => g().discountType === "percentage" ? Ta({ discountType: g().discountType, discountValue: g().discountValue, discountQuantity: 1, variantQuantities: [{ variant: e(z), quantity: 1 }], currencyRate: a().currencyRate, priceRounding: e(S), onAmountDiscountExceedsPrice: Or }) : e(z).price), E = d(() => u().useProductCompareAtPrice && e(z).compareAtPrice ? Math.max(e(z).price, e(z).compareAtPrice) : e(z).price), q = d(() => i().url ? `${i().url}?variant=${e(m)}` : void 0), W = d(() => Cn({ priceFormatter: s(), product: i(), totalFullPrice: e(E), totalDiscountedPrice: e($), quantity: 1, unitQuantity: null })), Q = d(() => e(W)(o()(x().subtitle || ""))), C = d(() => x().buttonText);
    function L(H) {
      te(m, H, !0);
    }
    var I = { get product() {
      return i();
    }, set product(H) {
      i(H), _();
    }, get dealBlock() {
      return u();
    }, set dealBlock(H) {
      u(H), _();
    }, get dealBar() {
      return g();
    }, set dealBar(H) {
      g(H), _();
    }, get modal() {
      return x();
    }, set modal(H) {
      x(H), _();
    }, get onChoose() {
      return h();
    }, set onChoose(H) {
      h(H), _();
    } }, N = C0(), Y = P(N), oe = P(Y), j = (H) => {
      ur(H, { get url() {
        return e(q);
      }, class: "kaching-bundles__mix-and-match-choose-product__product-image-link", children: (ee, ve) => {
        var D = m0();
        Ie(D, "width", 100), Ie(D, "height", 100), ke(() => Ie(D, "src", i().image)), p(ee, D);
      }, $$slots: { default: !0 } });
    };
    T(oe, (H) => {
      i().image && H(j);
    });
    var v = V(oe, 2), B = P(v);
    ur(B, { get url() {
      return e(q);
    }, class: "kaching-bundles__mix-and-match-choose-product__product-link", children: (H, ee) => {
      var ve = x0(), D = P(ve, !0);
      w(ve), ke(() => pt(D, i().title)), p(H, ve);
    }, $$slots: { default: !0 } });
    var Z = V(B, 2), F = (H) => {
      var ee = y0();
      Ee(P(ee), () => e(Q)), w(ee), p(H, ee);
    };
    T(Z, (H) => {
      e(Q) && H(F);
    });
    var O = V(Z, 2), ie = (H) => {
      var ee = S0(), ve = P(ee);
      it(ve, () => e($), (de) => {
        var pe = w0();
        Ee(P(pe), () => s()(e($))), w(pe), p(de, pe);
      });
      var D = V(ve, 2), R = (de) => {
        var pe = $e();
        it(_e(pe), () => e(E), (ne) => {
          var J = P0();
          Ee(P(J), () => s()(e(E))), w(J), p(ne, J);
        }), p(de, pe);
      };
      T(D, (de) => {
        e(E) && e(E) > e($) && de(R);
      }), w(ee), p(H, ee);
    };
    T(O, (H) => {
      g().discountType !== "specific" && H(ie);
    });
    var G = V(O, 2);
    $l(G, { get product() {
      return i();
    }, class: "kaching-bundles__mix-and-match-choose-product__product-variant-name" });
    var A = V(G, 2), ce = (H) => {
      var ee = B0(), ve = P(ee);
      Aa(ve, { get product() {
        return i();
      }, class: "kaching-bundles__mix-and-match-choose-product__product-option-names" }), nr(V(ve, 2), { get product() {
        return i();
      }, get selectedVariantId() {
        return e(m);
      }, onChange: L }), w(ee), p(H, ee);
    };
    T(A, (H) => {
      i().variants.length > 1 && H(ce);
    }), w(v), w(Y), an(V(Y, 2), { element: "span", class: "kaching-bundles__mix-and-match-choose-product__product-button", onclick: function() {
      h()({ product: i(), variant: e(z) });
    }, children: (H, ee) => {
      Ca();
      var ve = tr();
      ke((D) => pt(ve, D), [() => o()(e(C))]), p(H, ve);
    }, $$slots: { default: !0 } }), w(N), p(n, N);
    var ue = rt(I);
    return l(), ue;
  }
  Ye(Gg, { product: {}, dealBlock: {}, dealBar: {}, modal: {}, onChoose: {} }, [], [], !0);
  const I0 = { red: 0, green: 0, blue: 0, alpha: 0.5 }, M0 = { buttonSize: 16, textSize: 14, overlayColor: { red: 0, green: 0, blue: 0, alpha: 0.5 }, priceColor: { red: 0, green: 0, blue: 0, alpha: 1 }, compareAtPriceColor: { red: 128, green: 128, blue: 128, alpha: 1 }, textColor: { red: 0, green: 0, blue: 0, alpha: 1 }, buttonColor: { red: 0, green: 0, blue: 0, alpha: 1 }, buttonTextColor: { red: 255, green: 255, blue: 255, alpha: 1 }, productPhotoSize: 100, heading: "Select product", buttonText: "Choose" };
  var z0 = M('<img alt="Close"/>'), $0 = M('<div class="kaching-bundles__mix-and-match-choose-product__empty-state"> </div>'), D0 = M('<div class="kaching-bundles__mix-and-match-choose-product"><div class="kaching-bundles__mix-and-match-choose-product__header"><h2 class="kaching-bundles__mix-and-match-choose-product__heading"><!></h2> <!></div> <div class="kaching-bundles__mix-and-match-choose-product__products"><!></div></div>');
  function dc(n, t) {
    nt(t, !0);
    const r = () => De(g, "$translate", a), [a, s] = _t(), o = k(t, "dealBlock", 7), c = k(t, "dealBar", 7), l = k(t, "products", 23, () => []), i = k(t, "onChoose", 7), u = k(t, "onClose", 7), g = Ot(), x = d(() => {
      var I;
      return (I = o().mixAndMatchChooseProductModal) != null ? I : M0;
    }), h = d(() => ((I) => Sn({ "kaching-mix-and-match-choose-product-button-size": I.buttonSize + "px", "kaching-mix-and-match-choose-product-text-size": I.textSize + "px", "kaching-mix-and-match-choose-product-price-color": Ne(I.priceColor), "kaching-mix-and-match-choose-product-compare-at-price-color": Ne(I.compareAtPriceColor), "kaching-mix-and-match-choose-product-text-color": Ne(I.textColor), "kaching-mix-and-match-choose-product-button-color": Ne(I.buttonColor), "kaching-mix-and-match-choose-product-button-text-color": Ne(I.buttonTextColor), "kaching-mix-and-match-choose-product-photo-size": I.productPhotoSize + "px" }))(e(x)));
    var b = { get dealBlock() {
      return o();
    }, set dealBlock(I) {
      o(I), _();
    }, get dealBar() {
      return c();
    }, set dealBar(I) {
      c(I), _();
    }, get products() {
      return l();
    }, set products(I = []) {
      l(I), _();
    }, get onChoose() {
      return i();
    }, set onChoose(I) {
      i(I), _();
    }, get onClose() {
      return u();
    }, set onClose(I) {
      u(I), _();
    } }, f = D0(), y = P(f), m = P(y), z = P(m), S = (I) => {
      var N = tr();
      ke((Y) => pt(N, Y), [() => r()(e(x).heading)]), p(I, N);
    };
    T(z, (I) => {
      e(x).heading && I(S);
    }), w(m);
    var $ = V(m, 2), E = (I) => {
      an(I, { element: "span", class: "kaching-bundles__mix-and-match-choose-product__close", get onclick() {
        return u();
      }, children: (N, Y) => {
        var oe = z0();
        ke(() => Ie(oe, "src", Jo)), p(N, oe);
      }, $$slots: { default: !0 } });
    };
    T($, (I) => {
      u() && I(E);
    }), w(y);
    var q = V(y, 2), W = P(q), Q = (I) => {
      var N = $0(), Y = P(N, !0);
      w(N), ke((oe) => pt(Y, oe), [() => r()("system.no_products_available")]), p(I, N);
    }, C = (I) => {
      var N = $e();
      Lt(_e(N), 17, l, (Y) => Y.id, (Y, oe) => {
        Gg(Y, { get dealBlock() {
          return o();
        }, get dealBar() {
          return c();
        }, get modal() {
          return e(x);
        }, get product() {
          return e(oe);
        }, get onChoose() {
          return i();
        } });
      }), p(I, N);
    };
    T(W, (I) => {
      l().length === 0 ? I(Q) : I(C, !1);
    }), w(q), w(f), ke(() => Nt(f, e(h))), p(n, f);
    var L = rt(b);
    return s(), L;
  }
  function A0(n, t) {
    n.target === n.currentTarget && t()();
  }
  Ye(dc, { dealBlock: {}, dealBar: {}, products: {}, onChoose: {}, onClose: {} }, [], [], !0);
  var T0 = M('<div class="kaching-bundles"><div class="kaching-bundles__mix-and-match-choose-product-modal" role="none"><div class="kaching-bundles__mix-and-match-choose-product-modal__content"><!></div></div></div>');
  function Og(n, t) {
    nt(t, !0);
    const r = k(t, "dealBlock", 7), a = k(t, "dealBar", 7), s = k(t, "products", 23, () => []), o = k(t, "isOpen", 7), c = k(t, "onChoose", 7), l = k(t, "onClose", 7);
    var i = { get dealBlock() {
      return r();
    }, set dealBlock(h) {
      r(h), _();
    }, get dealBar() {
      return a();
    }, set dealBar(h) {
      a(h), _();
    }, get products() {
      return s();
    }, set products(h = []) {
      s(h), _();
    }, get isOpen() {
      return o();
    }, set isOpen(h) {
      o(h), _();
    }, get onChoose() {
      return c();
    }, set onChoose(h) {
      c(h), _();
    }, get onClose() {
      return l();
    }, set onClose(h) {
      l(h), _();
    } }, u = $e(), g = _e(u), x = (h) => {
      Ql(h, { target: "body", children: (b, f) => {
        var y = T0(), m = P(y);
        m.__click = [A0, l];
        var z = P(m);
        dc(P(z), { get dealBlock() {
          return r();
        }, get dealBar() {
          return a();
        }, get products() {
          return s();
        }, get onChoose() {
          return c();
        }, get onClose() {
          return l();
        } }), w(z), w(m), w(y), ke((S) => Nt(m, S), [() => (function(S) {
          var $;
          return Sn({ "kaching-mix-and-match-choose-product-overlay-color": Ne((($ = S.mixAndMatchChooseProductModal) == null ? void 0 : $.overlayColor) || I0) });
        })(r())]), p(b, y);
      }, $$slots: { default: !0 } });
    };
    return T(g, (h) => {
      o() && h(x);
    }), p(n, u), rt(i);
  }
  Wn(["click"]), Ye(Og, { dealBlock: {}, dealBar: {}, products: {}, isOpen: {}, onChoose: {}, onClose: {} }, [], [], !0);
  var V0 = M('<img alt="" class="kaching-bundles__mix-and-match-product__image"/>'), q0 = M('<div class="kaching-bundles__mix-and-match-product__image-placeholder"></div>'), G0 = M('<div class="kaching-bundles__mix-and-match-product__title"> </div>'), O0 = M('<div class="kaching-bundles__mix-and-match-product__pricing"><!></div>'), F0 = M('<div class="kaching-bundles__mix-and-match-product"><!> <div class="kaching-bundles__mix-and-match-product__content"><!> <!> <!> <!></div> <!> <!></div> <!>', 1);
  function Fg(n, t) {
    nt(t, !0);
    const r = () => De(z, "$translate", a), [a, s] = _t();
    let o = k(t, "dealBlock", 7), c = k(t, "dealBar", 7), l = k(t, "bundleProduct", 7), i = k(t, "product", 7), u = k(t, "swapProducts", 7), g = k(t, "dealBarSelected", 7), x = k(t, "currentVariantId", 7), h = k(t, "mainVariantId", 7), b = k(t, "pricing", 7), f = k(t, "onSwap", 7), y = k(t, "onChange", 7);
    const m = Bn(), z = Ot(), S = Bi();
    let $ = Ge(void 0), E = Ge(!1);
    const q = d(() => g() && u().length > 1), W = d(() => r()(c().buttonText || "Change"));
    function Q() {
      te(E, !0);
    }
    function C(D) {
      te(E, !1), te($, D.variant.id, !0), S.set(!1), f()(D.product);
    }
    function L() {
      te(E, !1);
    }
    const I = d(() => {
      var D, R;
      return (R = (D = i()) == null ? void 0 : D.variants) != null ? R : [];
    }), N = d(() => {
      var D;
      return (D = c().requireVariantSelectionEnabled) != null && D && e(I).length > 1;
    }), Y = d(() => {
      if (e($) !== void 0 && e(I).some(({ id: D }) => D === e($)))
        return e($);
    }), oe = d(() => e(N) && e(Y) === void 0), j = d(() => {
      var D, R;
      return e($) !== void 0 && e(I).some(({ id: de }) => de === e($)) ? e($) : l().productGID === "default" && x() && e(I).some(({ id: de }) => de === x()) ? x() : e(I).length > 0 ? (R = (D = e(I).find((de) => de.availableForSale)) == null ? void 0 : D.id) != null ? R : e(I)[0].id : void 0;
    }), v = d(() => {
      var D;
      return e(j) ? (D = i()) == null ? void 0 : D.variants.find((R) => R.id === e(j)) : void 0;
    }), B = d(() => {
      var D;
      return (D = i()) != null && D.url && e(v) ? `${i().url}?variant=${e(v).id}` : void 0;
    }), Z = d(() => {
      var D, R;
      return ((D = e(v)) == null ? void 0 : D.image) || ((R = i()) == null ? void 0 : R.image);
    }), F = d(() => g() && i() && e(I).length > 1 && (e(j) || e(N))), O = d(() => g() && l().productGID !== "default" ? e(B) : void 0), ie = d(() => i() ? l().title ? Cn({ priceFormatter: De(m, "$formatPrice", a), product: i(), totalFullPrice: 0, totalDiscountedPrice: 0, quantity: 1, unitQuantity: null })(r()(l().title)) : i().title : "");
    function G(D) {
      te($, D, !0), S.set(!1);
    }
    let A;
    tt(() => {
      e(v) && (e(oe), sn(() => {
        y()({ variant: e(v), product: i(), variantSelectionPending: e(oe) });
      }));
    }), yr(() => {
      l().productGID, te($, void 0), A = void 0;
    }), yr(() => {
      if (e(N)) return void (A !== void 0 && e($) === A && (te($, void 0), A = void 0));
      const D = l().productGID === "default";
      if (!(D || !o().disableVariantOptionSync)) return;
      const R = D ? x() : h();
      if (!R || !i() || R === A) return;
      const de = A;
      if (A = R, !e(I).some((J) => J.id === R)) return;
      const pe = e($) === void 0, ne = e($) === de && de !== void 0;
      (pe || ne) && te($, R, !0);
    });
    var ce = { get dealBlock() {
      return o();
    }, set dealBlock(D) {
      o(D), _();
    }, get dealBar() {
      return c();
    }, set dealBar(D) {
      c(D), _();
    }, get bundleProduct() {
      return l();
    }, set bundleProduct(D) {
      l(D), _();
    }, get product() {
      return i();
    }, set product(D) {
      i(D), _();
    }, get swapProducts() {
      return u();
    }, set swapProducts(D) {
      u(D), _();
    }, get dealBarSelected() {
      return g();
    }, set dealBarSelected(D) {
      g(D), _();
    }, get currentVariantId() {
      return x();
    }, set currentVariantId(D) {
      x(D), _();
    }, get mainVariantId() {
      return h();
    }, set mainVariantId(D) {
      h(D), _();
    }, get pricing() {
      return b();
    }, set pricing(D) {
      b(D), _();
    }, get onSwap() {
      return f();
    }, set onSwap(D) {
      f(D), _();
    }, get onChange() {
      return y();
    }, set onChange(D) {
      y(D), _();
    } }, ue = $e(), H = _e(ue), ee = (D) => {
      var R = F0(), de = _e(R), pe = P(de), ne = (ze) => {
        ur(ze, { get url() {
          return e(O);
        }, class: "kaching-bundles__mix-and-match-product__image-link", children: (Te, Re) => {
          var Ve = V0();
          Ie(Ve, "height", 50), Ie(Ve, "width", 50), ke(() => Ie(Ve, "src", e(Z))), p(Te, Ve);
        }, $$slots: { default: !0 } });
      }, J = (ze) => {
        p(ze, q0());
      };
      T(pe, (ze) => {
        e(Z) ? ze(ne) : ze(J, !1);
      });
      var K = V(pe, 2), ae = P(K);
      ur(ae, { get url() {
        return e(O);
      }, class: "kaching-bundles__mix-and-match-product__title-link", children: (ze, Te) => {
        var Re = G0(), Ve = P(Re, !0);
        w(Re), ke(() => pt(Ve, e(ie))), p(ze, Re);
      }, $$slots: { default: !0 } });
      var xe = V(ae, 2);
      qa(xe, { get dealBlock() {
        return o();
      }, get variant() {
        return e(v);
      } });
      var fe = V(xe, 2), we = (ze) => {
        $l(ze, { get product() {
          return i();
        } });
      };
      T(fe, (ze) => {
        g() && ze(we);
      });
      var ge = V(fe, 2), U = (ze) => {
        {
          let Te = d(() => {
            var Ve;
            return e(N) ? (Ve = e(Y)) != null ? Ve : null : e(j) || 0;
          }), Re = d(() => e(N) ? r()("system.select_variant_placeholder") : void 0);
          nr(ze, { get product() {
            return i();
          }, get selectedVariantId() {
            return e(Te);
          }, get placeholderText() {
            return e(Re);
          }, onChange: G });
        }
      };
      T(ge, (ze) => {
        e(F) && ze(U);
      }), w(K);
      var X = V(K, 2), se = (ze) => {
        var Te = O0();
        js(P(Te), { get discountedPrice() {
          return b().discountedPrice;
        }, get fullPrice() {
          return b().fullPrice;
        }, unitPrice: null, unitPriceReference: null, ignoreUnitPrice: !0 }), w(Te), p(ze, Te);
      };
      T(X, (ze) => {
        b() && ze(se);
      });
      var me = V(X, 2), ye = (ze) => {
        an(ze, { element: "div", class: "kaching-bundles__mix-and-match-product__swap-button", onclick: Q, children: (Te, Re) => {
          Ca();
          var Ve = tr();
          ke(() => pt(Ve, e(W))), p(Te, Ve);
        }, $$slots: { default: !0 } });
      };
      T(me, (ze) => {
        e(q) && ze(ye);
      }), w(de), Og(V(de, 2), { get dealBlock() {
        return o();
      }, get dealBar() {
        return c();
      }, get products() {
        return u();
      }, get isOpen() {
        return e(E);
      }, onChoose: C, onClose: L }), p(D, R);
    };
    T(H, (D) => {
      i() && D(ee);
    }), p(n, ue);
    var ve = rt(ce);
    return s(), ve;
  }
  Ye(Fg, { dealBlock: {}, dealBar: {}, bundleProduct: {}, product: {}, swapProducts: {}, dealBarSelected: {}, currentVariantId: {}, mainVariantId: {}, pricing: {}, onSwap: {}, onChange: {} }, [], [], !0);
  const Eg = (n, t) => {
    if (!t || t.length === 0) return n;
    const r = t.map(Xt);
    return { ...n, variants: n.variants.filter((a) => r.includes(a.id)) };
  };
  var E0 = Ln('<svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.5 6.5V14.5M6.5 10.5H14.5M20.5 10.5C20.5 16.0228 16.0228 20.5 10.5 20.5C4.97715 20.5 0.5 16.0228 0.5 10.5C0.5 4.97715 4.97715 0.5 10.5 0.5C16.0228 0.5 20.5 4.97715 20.5 10.5Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"></path></svg>');
  function Lg(n) {
    p(n, E0());
  }
  function L0(n, t, r) {
    t()({ dealBarId: r().id, preselected: !1 });
  }
  Ye(Lg, {}, [], [], !0);
  var j0 = M('<img class="kaching-bundles__bar-image" alt=""/>'), R0 = M('<div class="kaching-bundles__bar-radio"></div>'), N0 = M('<span class="kaching-bundles__bar-title"><!></span>'), Q0 = M('<span class="kaching-bundles__bar-label"><!></span>'), W0 = M('<div class="kaching-bundles__bar-subtitle"><!></div>'), H0 = M('<div class="kaching-bundles__bar-full-price"><!></div>'), U0 = M("<!> <!>", 1), Z0 = M('<!> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!> <!></div> <!></div> <div class="kaching-bundles__bar-pricing"><!></div></div>', 1), J0 = M('<div class="kaching-bundles__mix-and-match-products__placeholder"><span>Select product</span></div>'), Y0 = M('<div class="kaching-bundles__mix-and-match-products__divider"><div class="kaching-bundles__mix-and-match-products__divider-line">&ZeroWidthSpace;</div> <div class="kaching-bundles__mix-and-match-products__divider-icon"><!></div> <div class="kaching-bundles__mix-and-match-products__divider-line">&ZeroWidthSpace;</div></div>'), K0 = M("<!> <!>", 1), X0 = M("<div></div>"), ek = M('<!> <div class="kaching-bundles__bar-wrapper"><!> <!> <!> <!></div> <!> <!> <!> <!>', 1), tk = M('<div><input type="radio"/> <!> <!></div>');
  function jg(n, t) {
    nt(t, !0);
    const r = () => De(Y, "$config", o), a = () => De(I, "$formatPrice", o), s = () => De(L, "$translate", o), [o, c] = _t(), l = k(t, "dealBlock", 7), i = k(t, "dealBar", 7), u = k(t, "product", 7), g = k(t, "otherProducts", 23, () => []), x = k(t, "complementaryProducts", 23, () => []), h = k(t, "currentVariantId", 7), b = k(t, "componentId", 7), f = k(t, "selectedDealBarIndex", 7), y = k(t, "selected", 7, !1), m = k(t, "sellingPlan", 7), z = k(t, "selectedProgressiveGifts", 23, () => []), S = k(t, "onProgressiveGiftsChange", 7), $ = k(t, "onDealBarSelect", 7), E = k(t, "onDealBarDeselect", 7), q = k(t, "onVariantSelect", 7), W = k(t, "onVariantsChange", 7), Q = k(t, "onPersonalisationsChange", 7), C = k(t, "personalisationInitialValues", 23, () => []), L = Ot(), I = Bn(), N = jn(), Y = $n();
    let oe = Ge(ut({})), j = Ge(ut({}));
    const v = d(() => Object.fromEntries(i().bundleProducts.map((re) => [re.id, B(re).filter(Z)])));
    function B(re) {
      var Ce;
      const Me = new Map(((Ce = re.selectedProducts) != null ? Ce : []).map((be) => [Xt(be.id), be.variantGIDs])), Oe = g().filter((be) => Me.has(be.id)).map((be) => Eg(be, Me.get(be.id))), Ue = (function(be) {
        if (!be) return;
        if (be === "default") return u();
        const he = Xt(be);
        return g().find((Ae) => Ae.id === he);
      })(re.productGID);
      return Ue ? [Eg(Ue, re.variantGIDs), ...Oe.filter((be) => be.id !== Ue.id)] : Oe;
    }
    function Z(re) {
      return re.availableForSale && re.variants.some((Ce) => Ce.availableForSale);
    }
    let F = Ge(ut([])), O = Ge(ut([])), ie = Ge(ut([]));
    const G = d(() => `${i().id}_${b()}`), A = d(() => i().bundleProducts.filter(({ productGID: re }) => re)), ce = d(() => e(A).every((re) => ze(re))), ue = d(() => i().showProductsOnlyWhenSelected && !y()), H = d(() => e(A).every((re) => {
      var Ce, Me;
      return ((Me = (Ce = e(v)[re.id]) == null ? void 0 : Ce.length) != null ? Me : 0) > 0;
    })), ee = d(() => {
      return l() ? (re = l(), Ce = e(oe), i().bundleProducts.map((Me) => {
        const Oe = Ce[Me.id];
        if (!Oe) return 0;
        const { variant: Ue } = Oe;
        let be = Ue.price;
        return Ue.compareAtPrice && re.useProductCompareAtPrice && (be = Math.max(be, Ue.compareAtPrice)), be;
      }).reduce((Me, Oe) => Me + Oe, 0)) : 0;
      var re, Ce;
    }), ve = d(() => l().dealBars.findIndex((re) => re.id === i().id) + 1), D = d(() => El([...e(F), ...Ll(e(O)), ...Rl(l(), e(ve), g(), m(), z(), y())])), R = d(() => e(ee) + e(D)), de = d(() => l().priceRounding ? { perItem: !1, precision: l().priceRoundingPrecision, v2: r().featureFlags.price_rounding_v2 || !1 } : void 0), pe = d(() => l() ? qs(i(), e(oe), r().currencyRate, e(de), m()) : 0), ne = d(() => jl(l(), i(), y(), e(ie), { discountedPrice: e(pe), compareAtPrice: e(R) })), J = d(() => e(ne).compareAtPrice > e(ne).discountedPrice), K = d(() => !!l().hideFullPrice), ae = d(() => i().showProductPrices ? (function(re, Ce, Me, Oe, Ue, be) {
      const he = re.bundleProducts.filter(({ productGID: lt }) => lt).flatMap((lt) => {
        const Xe = Ce[lt.id];
        if (!Xe) return [];
        const gt = dr(Xe.product, Xe.variant, Ue), ft = gt ? Wo(Xe.variant.price, gt) : Xe.variant.price, { price: Bt, compareAtPrice: kt } = Xe.variant, zt = be && kt ? Math.max(Bt, kt) : Bt;
        return [{ id: lt.id, basisPrice: ft, fullPrice: zt }];
      }), Ae = he.reduce((lt, Xe) => lt + Xe.basisPrice, 0);
      if (Ae === 0) return Object.fromEntries(he.map((lt) => [lt.id, { discountedPrice: 0, fullPrice: lt.fullPrice }]));
      const Ke = qs(re, Ce, Me, Oe, Ue), Ze = he.map((lt) => {
        const Xe = Ke * lt.basisPrice / Ae;
        return { ...lt, share: Math.floor(Xe), remainder: Xe % 1 };
      });
      let je = Ke - Ze.reduce((lt, { share: Xe }) => lt + Xe, 0);
      for (const lt of [...Ze].sort((Xe, gt) => gt.remainder - Xe.remainder)) {
        if (je <= 0) break;
        lt.share += 1, je -= 1;
      }
      return Object.fromEntries(Ze.map((lt) => [lt.id, { discountedPrice: lt.share, fullPrice: lt.fullPrice }]));
    })(i(), e(oe), r().currencyRate, e(de), m(), l().useProductCompareAtPrice) : void 0), xe = d(() => {
      var re;
      const Ce = e(A)[0];
      if (Ce) return (re = e(oe)[Ce.id]) == null ? void 0 : re.variant.id;
    }), fe = d(() => Cn({ priceFormatter: a(), product: u(), dealBar: i(), totalFullPrice: e(ee), totalCompareAtPrice: e(R), totalDiscountedPrice: e(pe), quantity: 1, unitQuantity: null, sellingPlan: m() })), we = d(() => e(fe)(s()(i().title))), ge = d(() => e(fe)(s()(i().subtitle))), U = d(() => e(fe)(s()(i().label))), X = d(() => Ol(l(), i()).map((re) => Ka(re, s(), e(fe)))), se = d(() => Xa(e(X))), me = d(() => De(N, "$getMediaImageUrl", o)(i().mediaImageGID) || Nl);
    function ye(re) {
      y() && (re.preventDefault(), re.stopPropagation(), E()());
    }
    function ze(re) {
      var Ce, Me;
      return (Me = e(j)[re.id]) != null ? Me : (Ce = e(v)[re.id]) == null ? void 0 : Ce[0];
    }
    Za(() => {
      y() && $()({ dealBarId: i().id, preselected: !0 });
    }), tt(() => {
      y() && (Qa(e(oe)), Qa(e(ie)), Qa(e(F)), Qa(e(O)), m(), e(D), sn(() => {
        (function() {
          var re;
          if (!i().bundleProducts.map(({ id: Ze }) => Ze).every((Ze) => e(oe)[Ze])) return;
          const Ce = [];
          for (const Ze of i().bundleProducts) {
            const je = e(oe)[Ze.id];
            je && Ce.push({ id: Ze.id, variant: je.variant, product: je.product, quantity: 1, variantSelectionPending: je.variantSelectionPending });
          }
          if (Ce.length === 0) return;
          const Me = e(pe) + e(ie).reduce((Ze, je) => Ze + je.discountedPrice, 0), Oe = e(F).reduce((Ze, je) => je.showPrice ? Ze + je.fullPrice : Ze, 0) + e(O).reduce((Ze, je) => Ze + je.fullPrice * je.quantity, 0), Ue = e(R) + e(ie).reduce((Ze, je) => Ze + je.fullPrice, 0), be = qs(i(), e(oe), r().currencyRate, e(de), void 0), he = u().sellingPlans.map((Ze) => ({ sellingPlanId: Ze.id, discountedPrice: qs(i(), e(oe), r().currencyRate, e(de), Ze) })), Ae = (re = i().requireVariantSelectionEnabled) != null && re, Ke = Ae ? i().bundleProducts.filter(({ id: Ze }) => {
            var je;
            return (je = e(oe)[Ze]) == null ? void 0 : je.variantSelectionPending;
          }).length : 0;
          W()({ bundleProducts: Ce, freeGifts: [...e(F), ...e(O)], upsells: e(ie), pricing: { discountedPrice: Me, fullPrice: Ue, giftValue: Oe, compareAtGiftValue: e(D), discountedPricePerItem: e(pe), fullPricePerItem: e(ee), discountedPriceWithoutSellingPlan: be, discountedPricesForSellingPlans: he }, validation: { requiresItemSelection: Ae, allItemsSelected: Ke === 0, missingItemsCount: Ke } });
        })();
      }));
    });
    const Te = d(() => i().showAsSoldOutEnabled && i().showAsSoldOut ? Wl(i().showAsSoldOut) : "");
    var Re = { get dealBlock() {
      return l();
    }, set dealBlock(re) {
      l(re), _();
    }, get dealBar() {
      return i();
    }, set dealBar(re) {
      i(re), _();
    }, get product() {
      return u();
    }, set product(re) {
      u(re), _();
    }, get otherProducts() {
      return g();
    }, set otherProducts(re = []) {
      g(re), _();
    }, get complementaryProducts() {
      return x();
    }, set complementaryProducts(re = []) {
      x(re), _();
    }, get currentVariantId() {
      return h();
    }, set currentVariantId(re) {
      h(re), _();
    }, get componentId() {
      return b();
    }, set componentId(re) {
      b(re), _();
    }, get selectedDealBarIndex() {
      return f();
    }, set selectedDealBarIndex(re) {
      f(re), _();
    }, get selected() {
      return y();
    }, set selected(re = !1) {
      y(re), _();
    }, get sellingPlan() {
      return m();
    }, set sellingPlan(re) {
      m(re), _();
    }, get selectedProgressiveGifts() {
      return z();
    }, set selectedProgressiveGifts(re = []) {
      z(re), _();
    }, get onProgressiveGiftsChange() {
      return S();
    }, set onProgressiveGiftsChange(re) {
      S(re), _();
    }, get onDealBarSelect() {
      return $();
    }, set onDealBarSelect(re) {
      $(re), _();
    }, get onDealBarDeselect() {
      return E();
    }, set onDealBarDeselect(re) {
      E(re), _();
    }, get onVariantSelect() {
      return q();
    }, set onVariantSelect(re) {
      q(re), _();
    }, get onVariantsChange() {
      return W();
    }, set onVariantsChange(re) {
      W(re), _();
    }, get onPersonalisationsChange() {
      return Q();
    }, set onPersonalisationsChange(re) {
      Q(re), _();
    }, get personalisationInitialValues() {
      return C();
    }, set personalisationInitialValues(re = []) {
      C(re), _();
    } }, Ve = $e(), He = _e(Ve), Je = (re) => {
      var Ce = tk();
      let Me;
      var Oe = P(Ce);
      Da(Oe), Oe.__change = [L0, $, i];
      var Ue = V(Oe, 2);
      Ci(Ue, { get for() {
        return e(G);
      }, get soldOut() {
        return i().showAsSoldOutEnabled;
      }, get borderHost() {
        return e(se);
      }, children: (Ae, Ke) => {
        var Ze = ek(), je = _e(Ze);
        Lt(je, 17, () => e(X), (Se) => Se.id, (Se, Le) => {
          Va(Se, { get badge() {
            return e(Le);
          }, get blockLayout() {
            return l().blockLayout;
          } });
        });
        var lt = V(je, 2), Xe = P(lt);
        an(Xe, { element: "div", class: "kaching-bundles__bar-main", onclick: ye, children: (Se, Le) => {
          var ct = Z0(), Ct = _e(ct), It = (bt) => {
            var tn = j0();
            ke(() => Ie(tn, "src", e(me))), p(bt, tn);
          }, un = (bt) => {
            p(bt, R0());
          };
          T(Ct, (bt) => {
            i().mediaImageGID ? bt(It) : bt(un, !1);
          });
          var en = V(Ct, 2), xt = P(en), Be = P(xt), st = P(Be);
          it(st, () => e(we), (bt) => {
            var tn = N0();
            Ee(P(tn), () => e(we)), w(tn), p(bt, tn);
          });
          var dt = V(st, 2), mt = (bt) => {
            var tn = $e();
            it(_e(tn), () => e(U), (Wt) => {
              var at = Q0();
              Ee(P(at), () => e(U)), w(at), p(Wt, at);
            }), p(bt, tn);
          };
          T(dt, (bt) => {
            e(U) && bt(mt);
          }), w(Be);
          var yt = V(Be, 2), et = (bt) => {
            var tn = $e();
            it(_e(tn), () => e(ge), (Wt) => {
              var at = W0();
              Ee(P(at), () => e(ge)), w(at), p(Wt, at);
            }), p(bt, tn);
          };
          T(yt, (bt) => {
            e(ge) && bt(et);
          }), w(xt);
          var Pt = V(xt, 2), Qt = P(Pt), $t = (bt) => {
            var tn = U0(), Wt = _e(tn);
            it(Wt, () => e(ne).discountedPrice, (ht) => {
              va(ht, { get amount() {
                return e(ne).discountedPrice;
              }, showPricesPerItem: !1, get unitLabel() {
                return l().unitLabel;
              } });
            });
            var at = V(Wt, 2), Ft = (ht) => {
              var Et = $e();
              it(_e(Et), () => e(ne).compareAtPrice, (qt) => {
                var wt = H0();
                Ee(P(wt), () => a()(e(ne).compareAtPrice)), w(wt), ke((Tn) => Ie(wt, "data-a11y-label", Tn), [() => s()("system.original_price")]), p(qt, wt);
              }), p(ht, Et);
            };
            T(at, (ht) => {
              e(J) && !e(K) && ht(Ft);
            }), p(bt, tn);
          };
          T(Qt, (bt) => {
            e(ce) && bt($t);
          }), w(Pt), w(en), p(Se, ct);
        }, $$slots: { default: !0 } });
        var gt = V(Xe, 2), ft = (Se) => {
          ti(Se, { get highlights() {
            return i().highlights;
          }, get isSelected() {
            return y();
          }, get replaceLiquid() {
            return e(fe);
          } });
        };
        T(gt, (Se) => {
          i().highlights && Se(ft);
        });
        var Bt = V(gt, 2), kt = (Se) => {
          var Le = X0();
          let ct;
          Lt(Le, 23, () => i().bundleProducts, (Ct) => Ct.id, (Ct, It, un) => {
            var en = K0(), xt = _e(en), Be = (yt) => {
              {
                let et = d(() => ze(e(It))), Pt = d(() => {
                  var Qt;
                  return (Qt = e(ae)) == null ? void 0 : Qt[e(It).id];
                });
                Fg(yt, { get bundleProduct() {
                  return e(It);
                }, get product() {
                  return e(et);
                }, get swapProducts() {
                  return e(v)[e(It).id];
                }, get dealBlock() {
                  return l();
                }, get dealBar() {
                  return i();
                }, get dealBarSelected() {
                  return y();
                }, get currentVariantId() {
                  return h();
                }, get mainVariantId() {
                  return e(xe);
                }, get pricing() {
                  return e(Pt);
                }, onSwap: (Qt) => (function($t, bt) {
                  e(j)[$t] = bt;
                })(e(It).id, Qt), onChange: (Qt) => (function($t, bt) {
                  const { variant: tn, product: Wt, variantSelectionPending: at } = bt;
                  e(oe)[$t] = { variant: tn, product: Wt, variantSelectionPending: at }, y() && i().bundleProducts.map(({ id: Ft }) => Ft).every((Ft) => e(oe)[Ft]) && ($t !== i().bundleProducts[0].id || at || q()({ variantId: tn.id }));
                })(e(It).id, Qt) });
              }
            }, st = (yt) => {
              var et = $e(), Pt = _e(et), Qt = ($t) => {
                p($t, J0());
              };
              T(Pt, ($t) => {
                r().preview && $t(Qt);
              }, !0), p(yt, et);
            };
            T(xt, (yt) => {
              e(It).productGID ? yt(Be) : yt(st, !1);
            });
            var dt = V(xt, 2), mt = (yt) => {
              var et = Y0(), Pt = V(P(et), 2);
              Lg(P(Pt)), w(Pt), Ca(2), w(et), p(yt, et);
            };
            T(dt, (yt) => {
              e(un) < i().bundleProducts.length - 1 && yt(mt);
            }), p(Ct, en);
          }), w(Le), ke((Ct) => ct = Rt(Le, 1, "kaching-bundles__mix-and-match-products", null, ct, Ct), [() => ({ "kaching-bundles__mix-and-match-products--hidden": e(ue) })]), p(Se, Le);
        };
        T(Bt, (Se) => {
          e(ce) && Se(kt);
        });
        var zt = V(Bt, 2), Vt = (Se) => {
          {
            let Le = d(() => e(xe) ? [e(xe)] : []);
            Mi(Se, { get product() {
              return u();
            }, get productPersonalisation() {
              return i().productPersonalisation;
            }, get selectedVariantIds() {
              return e(Le);
            }, quantity: 1, get addPersonalisationModal() {
              return l().addPersonalisationModal;
            }, get onPersonalisationsChange() {
              return Q();
            }, get initialValues() {
              return C();
            } });
          }
        };
        T(zt, (Se) => {
          y() && i().productPersonalisation && (l().blockLayout === "vertical" || l().blockLayout === "plain") && Se(Vt);
        }), w(lt);
        var jt = V(lt, 2);
        {
          let Se = d(() => i().upsells || []);
          tl(jt, { get dealBlock() {
            return l();
          }, get dealBarId() {
            return i().id;
          }, get upsells() {
            return e(Se);
          }, get otherProducts() {
            return g();
          }, get complementaryProducts() {
            return x();
          }, get dealBarSelected() {
            return y();
          }, get dealSellingPlan() {
            return m();
          }, sets: 1, onChange: (Le) => {
            te(ie, Le, !0);
          } });
        }
        var dn = V(jt, 2);
        {
          let Se = d(() => ({ ...i(), dealBarType: rn.Bundle, quantitySelector: !1, bundleProducts: i().bundleProducts.map((Le) => ({ ...Le, quantity: 1, variantGIDs: null, defaultVariantGID: null, mediaImageGID: null, discountType: "default", discountValue: 0 })) }));
          al(dn, { get selectedDealBarIndex() {
            return f();
          }, get onChange() {
            return S();
          }, get dealBlock() {
            return l();
          }, get sellingPlan() {
            return m();
          }, get dealBar() {
            return e(Se);
          }, get otherProducts() {
            return g();
          }, get selected() {
            return y();
          }, get progressiveGifts() {
            return l().progressiveGifts;
          } });
        }
        var bn = V(dn, 2);
        {
          let Se = d(() => i().freeGifts || []);
          el(bn, { get dealBlock() {
            return l();
          }, get freeGifts() {
            return e(Se);
          }, get freeGiftsSummary() {
            return i().freeGiftsSummary;
          }, get otherProducts() {
            return g();
          }, get dealBarSelected() {
            return y();
          }, get sellingPlan() {
            return m();
          }, sets: 1, onChange: (Le) => {
            te(F, Le, !0);
          } });
        }
        var In = V(bn, 2);
        {
          let Se = d(() => i().multipleGiftsSelectors || []);
          rl(In, { get dealBlock() {
            return l();
          }, get multipleGiftsSelectors() {
            return e(Se);
          }, get sellingPlan() {
            return m();
          }, get otherProducts() {
            return g();
          }, onChange: (Le) => {
            te(O, Le, !0);
          } });
        }
        p(Ae, Ze);
      }, $$slots: { default: !0 } });
      var be = V(Ue, 2), he = (Ae) => {
        nl(Ae, { get showAsSoldOut() {
          return i().showAsSoldOut;
        }, get replaceLiquid() {
          return e(fe);
        } });
      };
      T(be, (Ae) => {
        i().showAsSoldOutEnabled && i().showAsSoldOut && Ae(he);
      }), w(Ce), ke((Ae) => {
        var Ke;
        Me = Rt(Ce, 1, "kaching-bundles__bar", null, Me, Ae), Ie(Ce, "data-deal-bar-id", i().id), Nt(Ce, e(Te)), Ie(Oe, "name", `kaching-bundles-deal-${(Ke = b()) != null ? Ke : ""}`), ki(Oe, i().id), Ie(Oe, "id", e(G)), zl(Oe, y()), Oe.disabled = i().showAsSoldOutEnabled;
      }, [() => ({ "kaching-bundles__bar--selected": y(), "kaching-bundles__bar--disabled": !e(H) && r().preview })]), p(re, Ce);
    };
    T(He, (re) => {
      (e(H) || r().preview) && re(Je);
    }), p(n, Ve);
    var qe = rt(Re);
    return c(), qe;
  }
  Wn(["change"]), Ye(jg, { dealBlock: {}, dealBar: {}, product: {}, otherProducts: {}, complementaryProducts: {}, currentVariantId: {}, componentId: {}, selectedDealBarIndex: {}, selected: {}, sellingPlan: {}, selectedProgressiveGifts: {}, onProgressiveGiftsChange: {}, onDealBarSelect: {}, onDealBarDeselect: {}, onVariantSelect: {}, onVariantsChange: {}, onPersonalisationsChange: {}, personalisationInitialValues: {} }, [], [], !0);
  var nk = Ln('<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M27.2008 16C27.2008 18.9705 26.0208 21.8192 23.9204 23.9196C21.82 26.0201 18.9712 27.2 16.0008 27.2C13.0304 27.2 10.1816 26.0201 8.08119 23.9196C5.98078 21.8192 4.80078 18.9705 4.80078 16C4.80078 13.0296 5.98078 10.1809 8.08119 8.08045C10.1816 5.98005 13.0304 4.80005 16.0008 4.80005C18.9712 4.80005 21.82 5.98005 23.9204 8.08045C26.0208 10.1809 27.2008 13.0296 27.2008 16ZM10.0008 16C10.0008 15.6818 10.1272 15.3766 10.3523 15.1515C10.5773 14.9265 10.8825 14.8 11.2008 14.8H14.8008V11.2C14.8008 10.8818 14.9272 10.5766 15.1523 10.3515C15.3773 10.1265 15.6825 10 16.0008 10C16.319 10 16.6243 10.1265 16.8493 10.3515C17.0744 10.5766 17.2008 10.8818 17.2008 11.2V14.8H20.8008C21.119 14.8 21.4243 14.9265 21.6493 15.1515C21.8744 15.3766 22.0008 15.6818 22.0008 16C22.0008 16.3183 21.8744 16.6235 21.6493 16.8486C21.4243 17.0736 21.119 17.2 20.8008 17.2H17.2008V20.8C17.2008 21.1183 17.0744 21.4235 16.8493 21.6486C16.6243 21.8736 16.319 22 16.0008 22C15.6825 22 15.3773 21.8736 15.1523 21.6486C14.9272 21.4235 14.8008 21.1183 14.8008 20.8V17.2H11.2008C10.8825 17.2 10.5773 17.0736 10.3523 16.8486C10.1272 16.6235 10.0008 16.3183 10.0008 16Z" fill="currentColor"></path></svg>');
  function Rg(n, t) {
    nt(t, !0);
    let r = k(t, "class", 7);
    var a = { get class() {
      return r();
    }, set class(o) {
      r(o), _();
    } }, s = nk();
    return ke(() => Rt(s, 0, Ri(r()))), p(n, s), rt(a);
  }
  Ye(Rg, { class: {} }, [], [], !0);
  const rk = (n) => {
    const { collectionBreaks: t, colors: r, cornerRadius: a } = n;
    return t ? Sn({ "kaching-collection-breaks-product-photo-size": t.productPhotoSize + "px", "kaching-collection-breaks-button-color": t.buttonColor && Ne(t.buttonColor), "kaching-collection-breaks-product-title-color": Ne(r.title), "kaching-collection-breaks-image-border-radius": (a || 0) / 2 + "px" }) : "";
  };
  function ak(n, t) {
    n.target === n.currentTarget && te(t, !1);
  }
  var ik = M('<img class="kaching-bundles__collection-product__image" alt=""/>'), lk = M('<span class="kaching-bundles__collection-product__title"> </span>'), sk = M("<!> <!>", 1), ok = M('<img alt=""/>'), ck = M('<div class="kaching-bundles__collection-product"><div class="kaching-bundles__collection-product__main"><!> <div class="kaching-bundles__collection-product__content"><!> <!> <!> <!></div></div> <!></div>'), uk = M('<img class="kaching-bundles__collection-product__image" alt="" height="40" width="40"/>'), dk = M('<div class="kaching-bundles"><div class="kaching-bundles__choose-product-modal" role="none"><div class="kaching-bundles__choose-product-modal__content"><!></div></div></div>'), gk = M('<div><div class="kaching-bundles__collection-product__main"><!> <!></div> <!></div>');
  function gc(n, t) {
    nt(t, !0);
    const r = () => De(f, "$config", a), [a, s] = _t(), o = k(t, "dealBlock", 7), c = k(t, "dealBar", 7), l = k(t, "mainProduct", 7, null), i = k(t, "products", 7), u = k(t, "selectedProductVariant", 7, null), g = k(t, "onChange", 7), x = k(t, "onRemove", 7), h = Ot(), b = jn(), f = $n(), y = Bi();
    let m = Ge(!1);
    const z = d(() => o().collectionBreaks), S = d(() => {
      var O;
      return ((O = u()) == null ? void 0 : O.product) || l();
    }), $ = d(() => {
      var O, ie;
      return ((O = u()) == null ? void 0 : O.variant) || ((ie = e(S)) == null ? void 0 : ie.variants[0]) || null;
    }), E = d(() => De(b, "$getMediaImageUrl", a)(e(z).mediaImageGID)), q = d(() => De(h, "$translate", a)(e(z).buttonText)), W = d(() => e(z).requireItemSelectionAlert), Q = d(() => e(z).requireItemSelectionEnabled), C = d(() => r().preview && r().previewAlerts || De(y, "$requireSelectionError", a)), L = d(() => {
      var O, ie;
      return (O = e(S)) != null && O.url ? `${e(S).url}?variant=${(ie = e($)) == null ? void 0 : ie.id}` : void 0;
    });
    function I(O) {
      te(m, !1), g()(O);
    }
    function N() {
      var O;
      (O = x()) == null || O();
    }
    function Y(O) {
      const ie = e(S).variants.find((G) => G.id === O);
      ie && g()({ product: e(S), variant: ie });
    }
    var oe = { get dealBlock() {
      return o();
    }, set dealBlock(O) {
      o(O), _();
    }, get dealBar() {
      return c();
    }, set dealBar(O) {
      c(O), _();
    }, get mainProduct() {
      return l();
    }, set mainProduct(O = null) {
      l(O), _();
    }, get products() {
      return i();
    }, set products(O) {
      i(O), _();
    }, get selectedProductVariant() {
      return u();
    }, set selectedProductVariant(O = null) {
      u(O), _();
    }, get onChange() {
      return g();
    }, set onChange(O) {
      g(O), _();
    }, get onRemove() {
      return x();
    }, set onRemove(O) {
      x(O), _();
    } }, j = $e(), v = _e(j), B = (O) => {
      var ie = ck(), G = P(ie), A = P(G);
      {
        let pe = d(() => l() ? void 0 : e(L));
        ur(A, { get url() {
          return e(pe);
        }, class: "kaching-bundles__collection-product__link", children: (ne, J) => {
          var K = ik();
          ke(() => Ie(K, "src", e($).image || e(S).image)), p(ne, K);
        }, $$slots: { default: !0 } });
      }
      var ce = V(A, 2), ue = P(ce), H = (pe) => {
        {
          let ne = d(() => l() ? void 0 : e(L));
          ur(pe, { get url() {
            return e(ne);
          }, class: "kaching-bundles__collection-product__link", children: (J, K) => {
            var ae = lk(), xe = P(ae, !0);
            w(ae), ke(() => pt(xe, e(S).title)), p(J, ae);
          }, $$slots: { default: !0 } });
        }
      };
      T(ue, (pe) => {
        e(z).showProductName && pe(H);
      });
      var ee = V(ue, 2);
      $l(ee, { get product() {
        return e(S);
      } });
      var ve = V(ee, 2), D = (pe) => {
        var ne = sk(), J = _e(ne);
        Aa(J, { get product() {
          return e(S);
        } });
        var K = V(J, 2);
        {
          let ae = d(() => {
            var xe;
            return (xe = e($)) == null ? void 0 : xe.id;
          });
          nr(K, { get product() {
            return e(S);
          }, get selectedVariantId() {
            return e(ae);
          }, onChange: Y });
        }
        p(pe, ne);
      };
      T(ve, (pe) => {
        e(S).variants.length > 1 && pe(D);
      }), qa(V(ve, 2), { get dealBlock() {
        return o();
      }, get variant() {
        return e($);
      } }), w(ce), w(G);
      var R = V(G, 2), de = (pe) => {
        an(pe, { element: "div", class: "kaching-bundles__collection-product__remove-button", "aria-label": "Remove product", onclick: N, children: (ne, J) => {
          var K = ok();
          ke(() => Ie(K, "src", "data:image/svg+xml,%3csvg%20width='12'%20height='12'%20viewBox='0%200%2012%2012'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M11%201L1%2011M1%201L11%2011'%20stroke='%23344054'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e")), p(ne, K);
        }, $$slots: { default: !0 } });
      };
      T(R, (pe) => {
        l() || pe(de);
      }), w(ie), p(O, ie);
    }, Z = (O) => {
      var ie = gk();
      let G;
      var A = P(ie), ce = P(A);
      an(ce, { element: "div", class: "kaching-bundles__collection-product__choose-product-image", onclick: () => {
        te(m, !0);
      }, children: (D, R) => {
        var de = $e(), pe = _e(de), ne = (K) => {
          var ae = $e(), xe = _e(ae), fe = (we) => {
            var ge = uk();
            ke(() => Ie(ge, "src", e(E))), p(we, ge);
          };
          T(xe, (we) => {
            e(E) && we(fe);
          }), p(K, ae);
        }, J = (K) => {
          Rg(K, { class: "kaching-bundles__collection-product__image kaching-bundles__collection-product__image--default" });
        };
        T(pe, (K) => {
          e(z).mediaImageGID ? K(ne) : K(J, !1);
        }), p(D, de);
      }, $$slots: { default: !0 } });
      var ue = V(ce, 2), H = (D) => {
        an(D, { element: "div", class: "kaching-bundles__collection-product__choose-product-button", onclick: () => {
          te(m, !0);
        }, children: (R, de) => {
          Ca();
          var pe = tr();
          ke(() => pt(pe, e(q))), p(R, pe);
        }, $$slots: { default: !0 } });
      };
      T(ue, (D) => {
        e(q) && D(H);
      }), w(A);
      var ee = V(A, 2), ve = (D) => {
        Ql(D, { target: "body", children: (R, de) => {
          var pe = dk(), ne = P(pe);
          ne.__click = [ak, m];
          var J = P(ne);
          Yo(P(J), { get dealBlock() {
            return o();
          }, get dealBar() {
            return c();
          }, get products() {
            return i();
          }, onChoose: I, onClose: () => {
            te(m, !1);
          } }), w(J), w(ne), w(pe), ke((K) => Nt(ne, K), [() => (function(K) {
            return Sn({ "kaching-choose-product-overlay-color": Ne(K.chooseProductModal.overlayColor) });
          })(o())]), p(R, pe);
        }, $$slots: { default: !0 } });
      };
      T(ee, (D) => {
        e(m) && D(ve);
      }), w(ie), ke((D) => G = Rt(ie, 1, "kaching-bundles__collection-product", null, G, D), [() => ({ "kaching-bundles__collection-product--require-selection": e(C) && e(Q) && e(W) })]), p(O, ie);
    };
    T(v, (O) => {
      e(S) && e($) ? O(B) : O(Z, !1);
    }), p(n, j);
    var F = rt(oe);
    return s(), F;
  }
  Wn(["click"]), Ye(gc, { dealBlock: {}, dealBar: {}, mainProduct: {}, products: {}, selectedProductVariant: {}, onChange: {}, onRemove: {} }, [], [], !0);
  const hc = Kr({});
  function Rs(n, t) {
    hc.update((r) => ({ ...r, [n]: t }));
  }
  function hk(n, t, r, a) {
    t()({ dealBarId: r().id, dealBarQuantity: a(r()), preselected: !1 });
  }
  var pk = M('<img class="kaching-bundles__bar-image" alt=""/>'), bk = M('<div class="kaching-bundles__bar-radio"></div>'), fk = M('<span class="kaching-bundles__bar-title"><!></span>'), vk = M('<span class="kaching-bundles__bar-label"><!></span>'), _k = M('<div class="kaching-bundles__bar-subtitle"><!></div>'), kk = M('<div class="kaching-bundles__bar-full-price"><!></div>'), mk = M('<div class="kaching-bundles__bar-price"><!></div>'), xk = M('<div class="kaching-bundles__bar-full-price"><!></div>'), yk = M('<div class="kaching-bundles__bar-pricing-row kaching-bundles__bar-pricing-row--secondary"><!> <!></div>'), wk = M('<div class="kaching-bundles__bar-pricing-row kaching-bundles__bar-pricing-row--main"><!> <!></div> <!>', 1), Pk = M('<div class="kaching-bundles__bar-full-price"><!></div>'), Sk = M("<!> <!>", 1), Bk = M('<!> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!> <!></div> <!></div> <div class="kaching-bundles__bar-pricing"><!></div></div>', 1), Ck = M('<div class="kaching-bundles__bar-selling-plan"><!></div>'), Ik = M('<div class="kaching-bundles__bar-collection-products"></div>'), Mk = M('<!> <div class="kaching-bundles__bar-wrapper"><!> <!> <!> <!> <!> <!></div> <!> <!> <!> <!>', 1), zk = M('<div><input type="radio"/> <!> <!></div>');
  function Ng(n, t) {
    nt(t, !0);
    const r = () => De(B, "$config", c), a = () => De(hc, "$chosenCollectionBreaksProducts", c), s = () => De(j, "$formatPrice", c), o = () => De(Y, "$translate", c), [c, l] = _t();
    let i = k(t, "dealBlock", 7), u = k(t, "dealBar", 7), g = k(t, "product", 7), x = k(t, "collectionBreaksProducts", 23, () => []), h = k(t, "otherProducts", 23, () => []), b = k(t, "selectedDealBarIndex", 7, null), f = k(t, "complementaryProducts", 23, () => []), y = k(t, "customQuantity", 7, void 0), m = k(t, "currentVariantId", 7, void 0), z = k(t, "componentId", 7), S = k(t, "selected", 7, !1), $ = k(t, "globalSellingPlan", 7, void 0), E = k(t, "selectedProgressiveGifts", 23, () => []), q = k(t, "onDealBarSelect", 7), W = k(t, "onDealBarDeselect", 7), Q = k(t, "onVariantSelect", 7), C = k(t, "onVariantsChange", 7), L = k(t, "onPersonalisationsChange", 7), I = k(t, "personalisationInitialValues", 23, () => []), N = k(t, "onProgressiveGiftsChange", 7);
    const Y = Ot(), oe = Bi(), j = Bn(), v = jn(), B = $n();
    let Z = Ge(ut([])), F = Ge(ut([])), O = Ge(ut([]));
    const ie = new dg(), G = d(() => {
      var Se, Le;
      return (Le = (Se = i().collectionBreaks) == null ? void 0 : Se.autoFillNotChosenItems) != null && Le;
    }), A = d(() => i().priceRounding ? { perItem: i().showPricesPerItem, precision: i().priceRoundingPrecision, v2: r().featureFlags.price_rounding_v2 || !1 } : void 0), ce = d(() => {
      var Se, Le;
      return i() && ((Le = (Se = i().defaultVariantsV2) == null ? void 0 : Se.find((ct) => Xt(ct.productGID) === g().id && ct.dealBarId === u().id)) == null ? void 0 : Le.variantGIDs) || [];
    });
    let ue = d(() => D(u())), H = Ge(ut(D(u())));
    yr(() => {
      te(H, e(ue), !0);
    });
    const ee = d(() => y() || e(H)), ve = d(() => Math.max(1, Math.floor(e(ee) / e(ue))));
    function D(Se) {
      return Se.dealBarType === rn.Bxgy ? Se.buyQuantity + Se.getQuantity : Number(Se.quantity);
    }
    tt(() => {
      m() && sn(() => {
        (function(Se, Le) {
          if (Object.keys(a()).length === 0 && Se[0]) {
            const Ct = Xt(Se[0]), It = g().variants.find((un) => un.id == Ct);
            if (It) return void Rs(0, { product: g(), variant: It });
          }
          const ct = g().variants.find((Ct) => Ct.id == Le);
          if (ct) return void Rs(0, { product: g(), variant: ct });
          Object.keys(a()).length === 0 && g().variants[0] && Rs(0, { product: g(), variant: g().variants[0] });
        })(e(ce), m());
      });
    }), tt(() => {
      S() || ie.clear();
    });
    const R = d(() => x().length === 0 || x().some((Se) => Se.id === g().id)), de = d(() => {
      const Se = Object.fromEntries(Object.entries(a()).filter(([ct]) => Number(ct) < e(ee)));
      if (!S() || !e(G)) return Se;
      const Le = { ...Se };
      for (let ct = 1; ct < e(ee); ct++) Le[ct] || ie.has(ct) || (e(R) && Se[0] ? Le[ct] = { product: g(), variant: Se[0].variant } : Se[1] && (Le[ct] = { product: Se[1].product, variant: Se[1].variant }));
      return Le;
    }), pe = d(() => S() ? Object.values(e(de)).map((Se) => ({ variant: Se.variant, quantity: 1 })) : []), ne = d(() => (function({ selectedProductVariants: Se, mainProductIsInCollection: Le, collectionBreaksProducts: ct, dealBlock: Ct, quantity: It }) {
      var un;
      const en = Se.map((mt) => ({ quantity: 1, variant: mt.variant }));
      if (en.length === 0 || en.length >= It || (un = Ct.collectionBreaks) != null && un.showChosenProductsPriceOnly) return en;
      const xt = It - en.length;
      if (Le) {
        const mt = Array.from({ length: xt }, () => en[0]);
        return [...en, ...mt];
      }
      const Be = ct.flatMap((mt) => mt.variants).filter((mt) => mt.availableForSale);
      if (Be.length === 0) return en;
      const st = Be.reduce((mt, yt) => yt.price < mt.price ? yt : mt, Be[0]), dt = Array.from({ length: xt }, () => ({ quantity: 1, variant: st }));
      return [...en, ...dt];
    })({ selectedProductVariants: Object.values(e(de)), mainProductIsInCollection: e(R), collectionBreaksProducts: x(), dealBlock: i(), quantity: e(ee) }));
    let J = Ge(void 0);
    const K = d(() => ql(g(), e(ne).map((Se) => Se.variant))), ae = d(() => Gl(i(), u(), g().requiresSellingPlan) ? void 0 : $()), xe = d(() => {
      var Se, Le;
      return (u().sellingPlanEnabled || i().subscriptionsEnabled && ((Se = i().subscriptions) == null ? void 0 : Se.layout) === "link" && ((Le = i().subscriptions) == null ? void 0 : Le.subscribeByDefault)) && (!i().subscriptionsEnabled || !!e(ae));
    }), fe = d(() => e(xe) ? Ho(u(), e(K), e(J)) : void 0), we = d(() => Uo(e(fe), e(ae), e(K), g().requiresSellingPlan)), ge = d(() => Object.entries(e(de)).sort(([Se], [Le]) => Number(Se) - Number(Le)).map(([Se, Le]) => ({ key: Se, product: Le.product, variant: Le.variant }))), U = d(() => (function(Se, Le, ct) {
      return ct.map(({ variant: It, quantity: un }) => {
        let en = It.price;
        const xt = Se.useProductCompareAtPrice || (Le.dealBarType === void 0 || Le.dealBarType === rn.QuantityBreak) && Le.discountType === "default";
        return It.compareAtPrice && xt && (en = Math.max(en, It.compareAtPrice)), en * un;
      }).reduce((It, un) => It + un, 0);
    })(i(), u(), e(ne))), X = d(() => i().dealBars.findIndex((Se) => Se.id === u().id) + 1), se = d(() => El([...e(Z), ...Ll(e(F)), ...Rl(i(), e(X), h(), e(we), E(), S())])), me = d(() => e(U) + e(se)), ye = d(() => Math.ceil(e(U) / e(ne).length)), ze = d(() => ec(e(ee) === 1, e(me), e(ye))), Te = d(() => i() && Ce(e(ne), e(we))), Re = d(() => Cn({ priceFormatter: s(), product: g(), selectedVariants: e(pe), dealBar: u(), totalFullPrice: e(U), totalCompareAtPrice: e(me), totalDiscountedPrice: e(Te), quantity: e(ee), legacySavedPercentage: r().featureFlags.legacy_saved_percentage || !1, unitQuantity: Er(e(ne)), sellingPlan: e(we) })), Ve = d(() => e(Re)(o()(u().title))), He = d(() => e(Re)(o()(u().subtitle))), Je = d(() => e(Re)(o()(u().label))), qe = d(() => Ol(i(), u()).map((Se) => Ka(Se, o(), e(Re)))), re = d(() => Xa(e(qe)));
    function Ce(Se, Le) {
      switch (u().dealBarType) {
        case void 0:
        case rn.QuantityBreak:
          return Wd(u(), Se, r().currencyRate, e(A), Le, r().featureFlags.percentage_cents_rounding_workaround, Or);
        case rn.Bxgy:
          return Hd(u(), Se, r().currencyRate, e(A), Le, Or);
      }
    }
    const Me = d(() => Math.ceil(e(Te) / e(ne).length)), Oe = d(() => e(me) > e(Te)), Ue = d(() => !!i().hideFullPrice), be = d(() => jl(i(), u(), S(), e(O), { discountedPrice: e(Te), compareAtPrice: e(me) })), he = d(() => e(be).compareAtPrice > e(be).discountedPrice), Ae = d(() => e(ee) > 1 || e(be).discountedPrice !== e(Te) || e(be).compareAtPrice !== e(me)), Ke = d(() => `${u().id}_${z()}`);
    function Ze(Se) {
      S() && (Se.preventDefault(), Se.stopPropagation(), W()());
    }
    Za(() => {
      S() && q()({ dealBarId: u().id, dealBarQuantity: D(u()), preselected: !0 });
    });
    const je = d(() => De(v, "$getMediaImageUrl", c)(u().mediaImageGID) || Nl);
    tt(() => {
      var Se;
      S() && Object.keys(e(de)).length > 0 && (e(O), e(Z), e(F), e(we), e(se), (Se = i().collectionBreaks) == null || Se.requireItemSelectionEnabled, sn(() => {
        (function() {
          var Le, ct;
          const Ct = Object.values(e(de)).map((et) => ({ variant: et.variant, product: et.product, quantity: 1 })), It = e(Te) + e(O).reduce((et, Pt) => et + Pt.discountedPrice, 0), un = e(Z).reduce((et, Pt) => Pt.showPrice ? et + Pt.fullPrice : et, 0) + e(F).reduce((et, Pt) => et + Pt.fullPrice * Pt.quantity, 0), en = e(me) + e(O).reduce((et, Pt) => et + Pt.fullPrice, 0), xt = Ce(e(ne), void 0), Be = g().sellingPlans.map((et) => ({ sellingPlanId: et.id, discountedPrice: Ce(e(ne), et) })), st = (ct = (Le = i().collectionBreaks) == null ? void 0 : Le.requireItemSelectionEnabled) != null && ct, dt = Ct.length, mt = !st || dt >= e(ee), yt = st ? Math.max(0, e(ee) - dt) : 0;
          C()({ variants: Ct, personalisationItems: e(ge), freeGifts: [...e(Z), ...e(F)], upsells: e(O), dealBarSellingPlan: e(fe), pricing: { discountedPrice: It, fullPrice: en, giftValue: un, compareAtGiftValue: e(se), discountedPricePerItem: e(Me), fullPricePerItem: e(ye), discountedPriceWithoutSellingPlan: xt, discountedPricesForSellingPlans: Be }, validation: { requiresItemSelection: st, allItemsSelected: mt, missingItemsCount: yt } });
        })();
      }));
    });
    const lt = d(() => u().showAsSoldOutEnabled && u().showAsSoldOut ? Wl(u().showAsSoldOut) : ""), Xe = d(() => [rk(i()), e(lt)].filter(Boolean).join(";"));
    function gt(Se, Le) {
      Se === 0 && Q()({ variantId: Le.variant.id }), Rs(Se, Le), oe.set(!1), e(G) && ie.delete(Se);
    }
    function ft(Se) {
      (function(Le) {
        hc.update((ct) => {
          const { [Le]: Ct, ...It } = ct;
          return It;
        });
      })(Se), e(G) && ie.add(Se);
    }
    var Bt = { get dealBlock() {
      return i();
    }, set dealBlock(Se) {
      i(Se), _();
    }, get dealBar() {
      return u();
    }, set dealBar(Se) {
      u(Se), _();
    }, get product() {
      return g();
    }, set product(Se) {
      g(Se), _();
    }, get collectionBreaksProducts() {
      return x();
    }, set collectionBreaksProducts(Se = []) {
      x(Se), _();
    }, get otherProducts() {
      return h();
    }, set otherProducts(Se = []) {
      h(Se), _();
    }, get selectedDealBarIndex() {
      return b();
    }, set selectedDealBarIndex(Se = null) {
      b(Se), _();
    }, get complementaryProducts() {
      return f();
    }, set complementaryProducts(Se = []) {
      f(Se), _();
    }, get customQuantity() {
      return y();
    }, set customQuantity(Se = void 0) {
      y(Se), _();
    }, get currentVariantId() {
      return m();
    }, set currentVariantId(Se = void 0) {
      m(Se), _();
    }, get componentId() {
      return z();
    }, set componentId(Se) {
      z(Se), _();
    }, get selected() {
      return S();
    }, set selected(Se = !1) {
      S(Se), _();
    }, get globalSellingPlan() {
      return $();
    }, set globalSellingPlan(Se = void 0) {
      $(Se), _();
    }, get selectedProgressiveGifts() {
      return E();
    }, set selectedProgressiveGifts(Se = []) {
      E(Se), _();
    }, get onDealBarSelect() {
      return q();
    }, set onDealBarSelect(Se) {
      q(Se), _();
    }, get onDealBarDeselect() {
      return W();
    }, set onDealBarDeselect(Se) {
      W(Se), _();
    }, get onVariantSelect() {
      return Q();
    }, set onVariantSelect(Se) {
      Q(Se), _();
    }, get onVariantsChange() {
      return C();
    }, set onVariantsChange(Se) {
      C(Se), _();
    }, get onPersonalisationsChange() {
      return L();
    }, set onPersonalisationsChange(Se) {
      L(Se), _();
    }, get personalisationInitialValues() {
      return I();
    }, set personalisationInitialValues(Se = []) {
      I(Se), _();
    }, get onProgressiveGiftsChange() {
      return N();
    }, set onProgressiveGiftsChange(Se) {
      N(Se), _();
    } }, kt = zk();
    let zt;
    var Vt = P(kt);
    Da(Vt), Vt.__change = [hk, q, u, D];
    var jt = V(Vt, 2);
    Ci(jt, { get for() {
      return e(Ke);
    }, get soldOut() {
      return u().showAsSoldOutEnabled;
    }, get borderHost() {
      return e(re);
    }, children: (Se, Le) => {
      var ct = Mk(), Ct = _e(ct);
      Lt(Ct, 17, () => e(qe), (at) => at.id, (at, Ft) => {
        Va(at, { get badge() {
          return e(Ft);
        }, get blockLayout() {
          return i().blockLayout;
        } });
      });
      var It = V(Ct, 2), un = P(It);
      an(un, { element: "div", class: "kaching-bundles__bar-main", onclick: Ze, children: (at, Ft) => {
        var ht = Bk(), Et = _e(ht), qt = (nn) => {
          var ln = pk();
          ke(() => Ie(ln, "src", e(je))), p(nn, ln);
        }, wt = (nn) => {
          p(nn, bk());
        };
        T(Et, (nn) => {
          u().mediaImageGID ? nn(qt) : nn(wt, !1);
        });
        var Tn = V(Et, 2), wn = P(Tn), Gt = P(wn), Ht = P(Gt);
        it(Ht, () => e(Ve), (nn) => {
          var ln = fk();
          Ee(P(ln), () => e(Ve)), w(ln), p(nn, ln);
        });
        var fn = V(Ht, 2), Fn = (nn) => {
          var ln = $e();
          it(_e(ln), () => e(Je), (vn) => {
            var gn = vk();
            Ee(P(gn), () => e(Je)), w(gn), p(vn, gn);
          }), p(nn, ln);
        };
        T(fn, (nn) => {
          e(Je) && nn(Fn);
        }), w(Gt);
        var Ir = V(Gt, 2), rr = (nn) => {
          var ln = $e();
          it(_e(ln), () => e(He), (vn) => {
            var gn = _k();
            Ee(P(gn), () => e(He)), w(gn), p(vn, gn);
          }), p(nn, ln);
        };
        T(Ir, (nn) => {
          e(He) && nn(rr);
        }), w(wn);
        var Rn = V(wn, 2), Jn = P(Rn), Yn = (nn) => {
          var ln = wk(), vn = _e(ln), gn = P(vn);
          it(gn, () => e(Me), (Dn) => {
            va(Dn, { get amount() {
              return e(Me);
            }, get showPricesPerItem() {
              return i().showPricesPerItem;
            }, get unitLabel() {
              return i().unitLabel;
            } });
          });
          var Nn = V(gn, 2), Mn = (Dn) => {
            var Kn = $e();
            it(_e(Kn), () => e(ze), (ta) => {
              var Dt = kk();
              Ee(P(Dt), () => s()(e(ze))), w(Dt), ke((on) => Ie(Dt, "data-a11y-label", on), [() => o()("system.original_price")]), p(ta, Dt);
            }), p(Dn, Kn);
          };
          T(Nn, (Dn) => {
            e(Oe) && !e(Ue) && Dn(Mn);
          }), w(vn);
          var Hn = V(vn, 2), Vn = (Dn) => {
            var Kn = yk(), ta = P(Kn);
            it(ta, () => e(be).discountedPrice, (kn) => {
              var _n = mk();
              Ee(P(_n), () => s()(e(be).discountedPrice)), w(_n), ke((Lr) => Ie(_n, "data-a11y-label", Lr), [() => o()("system.price")]), p(kn, _n);
            });
            var Dt = V(ta, 2), on = (kn) => {
              var _n = $e();
              it(_e(_n), () => e(be).compareAtPrice, (Lr) => {
                var gr = xk();
                Ee(P(gr), () => s()(e(be).compareAtPrice)), w(gr), ke((jr) => Ie(gr, "data-a11y-label", jr), [() => o()("system.original_price")]), p(Lr, gr);
              }), p(kn, _n);
            };
            T(Dt, (kn) => {
              e(he) && !e(Ue) && kn(on);
            }), w(Kn), p(Dn, Kn);
          };
          T(Hn, (Dn) => {
            e(Ae) && Dn(Vn);
          }), p(nn, ln);
        }, Pn = (nn) => {
          var ln = Sk(), vn = _e(ln);
          it(vn, () => e(be).discountedPrice, (Mn) => {
            {
              let Hn = d(() => i().showPricesPerItem ? e(Me) : e(be).discountedPrice);
              va(Mn, { get amount() {
                return e(Hn);
              }, get showPricesPerItem() {
                return i().showPricesPerItem;
              }, get unitLabel() {
                return i().unitLabel;
              } });
            }
          });
          var gn = V(vn, 2), Nn = (Mn) => {
            var Hn = $e();
            it(_e(Hn), () => i().showPricesPerItem ? e(ze) : e(be).compareAtPrice, (Vn) => {
              var Dn = Pk();
              Ee(P(Dn), () => s()(i().showPricesPerItem ? e(ze) : e(be).compareAtPrice)), w(Dn), ke((Kn) => Ie(Dn, "data-a11y-label", Kn), [() => o()("system.original_price")]), p(Vn, Dn);
            }), p(Mn, Hn);
          };
          T(gn, (Mn) => {
            (i().showPricesPerItem ? e(Oe) : e(he)) && !e(Ue) && Mn(Nn);
          }), p(nn, ln);
        };
        T(Jn, (nn) => {
          i().showBothPrices ? nn(Yn) : nn(Pn, !1);
        }), w(Rn), w(Tn), p(at, ht);
      }, $$slots: { default: !0 } });
      var en = V(un, 2), xt = (at) => {
        ti(at, { get highlights() {
          return u().highlights;
        }, get isSelected() {
          return S();
        }, get replaceLiquid() {
          return e(Re);
        } });
      };
      T(en, (at) => {
        u().highlights && at(xt);
      });
      var Be = V(en, 2), st = (at) => {
        var Ft = Ck(), ht = P(Ft);
        {
          let Et = d(() => e(fe) || e(K)[0]);
          ei(ht, { get sellingPlans() {
            return e(K);
          }, get selectedSellingPlan() {
            return e(Et);
          }, onChange: (qt) => {
            te(J, qt, !0);
          } });
        }
        w(Ft), p(at, Ft);
      };
      T(Be, (at) => {
        S() && e(xe) && !u().sellingPlanGid && e(K).length > 1 && at(st);
      });
      var dt = V(Be, 2), mt = (at) => {
        var Ft = Ik();
        Lt(Ft, 21, () => ({ length: e(ee) }), Yr, (ht, Et, qt) => {
          var wt = $e(), Tn = _e(wt), wn = (Ht) => {
            {
              let fn = d(() => e(de)[qt] || null);
              gc(Ht, { get dealBlock() {
                return i();
              }, get dealBar() {
                return u();
              }, get mainProduct() {
                return g();
              }, products: [], get selectedProductVariant() {
                return e(fn);
              }, onChange: (Fn) => gt(qt, Fn) });
            }
          }, Gt = (Ht) => {
            {
              let fn = d(() => e(de)[qt] || null);
              gc(Ht, { get dealBlock() {
                return i();
              }, get dealBar() {
                return u();
              }, get products() {
                return x();
              }, get selectedProductVariant() {
                return e(fn);
              }, onChange: (Fn) => gt(qt, Fn), onRemove: () => ft(qt) });
            }
          };
          T(Tn, (Ht) => {
            qt === 0 ? Ht(wn) : Ht(Gt, !1);
          }), p(ht, wt);
        }), w(Ft), p(at, Ft);
      };
      T(dt, (at) => {
        S() && at(mt);
      });
      var yt = V(dt, 2), et = (at) => {
        {
          let Ft = d(() => D(u()));
          Hl(at, { get value() {
            return e(H);
          }, get min() {
            return e(Ft);
          }, onChange: (ht) => te(H, ht, !0) });
        }
      };
      T(yt, (at) => {
        S() && u().dealBarType === rn.QuantityBreak && u().quantitySelector && at(et);
      });
      var Pt = V(yt, 2), Qt = (at) => {
        Mi(at, { get product() {
          return g();
        }, get productPersonalisation() {
          return u().productPersonalisation;
        }, get personalisationItems() {
          return e(ge);
        }, get quantity() {
          return e(ge).length;
        }, get addPersonalisationModal() {
          return i().addPersonalisationModal;
        }, get onPersonalisationsChange() {
          return L();
        }, get initialValues() {
          return I();
        } });
      };
      T(Pt, (at) => {
        S() && u().productPersonalisation && (i().blockLayout === "vertical" || i().blockLayout === "plain") && at(Qt);
      }), w(It);
      var $t = V(It, 2);
      {
        let at = d(() => u().upsells || []);
        tl($t, { get dealBlock() {
          return i();
        }, get dealBarId() {
          return u().id;
        }, get upsells() {
          return e(at);
        }, get otherProducts() {
          return h();
        }, get complementaryProducts() {
          return f();
        }, get dealBarSelected() {
          return S();
        }, get dealSellingPlan() {
          return e(we);
        }, onChange: (Ft) => {
          te(O, Ft, !0);
        } });
      }
      var bt = V($t, 2);
      al(bt, { get selectedDealBarIndex() {
        return b();
      }, get onChange() {
        return N();
      }, get dealBlock() {
        return i();
      }, get dealBar() {
        return u();
      }, get otherProducts() {
        return h();
      }, get selected() {
        return S();
      }, get sellingPlan() {
        return e(we);
      }, get progressiveGifts() {
        return i().progressiveGifts;
      } });
      var tn = V(bt, 2);
      {
        let at = d(() => u().freeGifts || []);
        el(tn, { get dealBlock() {
          return i();
        }, get freeGifts() {
          return e(at);
        }, get freeGiftsSummary() {
          return u().freeGiftsSummary;
        }, get otherProducts() {
          return h();
        }, get dealBarSelected() {
          return S();
        }, get sellingPlan() {
          return e(we);
        }, onChange: (Ft) => {
          te(Z, Ft, !0);
        } });
      }
      var Wt = V(tn, 2);
      {
        let at = d(() => u().multipleGiftsSelectors || []);
        rl(Wt, { get dealBlock() {
          return i();
        }, get multipleGiftsSelectors() {
          return e(at);
        }, get sellingPlan() {
          return e(we);
        }, get otherProducts() {
          return h();
        }, get sets() {
          return e(ve);
        }, onChange: (Ft) => {
          te(F, Ft, !0);
        } });
      }
      p(Se, ct);
    }, $$slots: { default: !0 } });
    var dn = V(jt, 2), bn = (Se) => {
      nl(Se, { get showAsSoldOut() {
        return u().showAsSoldOut;
      }, get replaceLiquid() {
        return e(Re);
      } });
    };
    T(dn, (Se) => {
      u().showAsSoldOutEnabled && u().showAsSoldOut && Se(bn);
    }), w(kt), ke((Se) => {
      var Le;
      zt = Rt(kt, 1, "kaching-bundles__bar", null, zt, Se), Ie(kt, "data-deal-bar-id", u().id), Nt(kt, e(Xe)), Ie(Vt, "name", `kaching-bundles-deal-${(Le = z()) != null ? Le : ""}`), ki(Vt, u().id), Ie(Vt, "id", e(Ke)), zl(Vt, S()), Vt.disabled = u().showAsSoldOutEnabled;
    }, [() => ({ "kaching-bundles__bar--selected": S() })]), p(n, kt);
    var In = rt(Bt);
    return l(), In;
  }
  Wn(["change"]), Ye(Ng, { dealBlock: {}, dealBar: {}, product: {}, collectionBreaksProducts: {}, otherProducts: {}, selectedDealBarIndex: {}, complementaryProducts: {}, customQuantity: {}, currentVariantId: {}, componentId: {}, selected: {}, globalSellingPlan: {}, selectedProgressiveGifts: {}, onDealBarSelect: {}, onDealBarDeselect: {}, onVariantSelect: {}, onVariantsChange: {}, onPersonalisationsChange: {}, personalisationInitialValues: {}, onProgressiveGiftsChange: {} }, [], [], !0);
  var pc = {};
  (function n(t, r, a, s) {
    var o = !!(t.Worker && t.Blob && t.Promise && t.OffscreenCanvas && t.OffscreenCanvasRenderingContext2D && t.HTMLCanvasElement && t.HTMLCanvasElement.prototype.transferControlToOffscreen && t.URL && t.URL.createObjectURL), c = typeof Path2D == "function" && typeof DOMMatrix == "function";
    function l() {
    }
    function i(v) {
      var B = r.exports.Promise, Z = B !== void 0 ? B : t.Promise;
      return typeof Z == "function" ? new Z(v) : (v(l, l), null);
    }
    var u, g, x, h, b, f, y = /* @__PURE__ */ (function(v, B) {
      return { transform: function(Z) {
        if (v) return Z;
        if (B.has(Z)) return B.get(Z);
        var F = new OffscreenCanvas(Z.width, Z.height);
        return F.getContext("2d").drawImage(Z, 0, 0), B.set(Z, F), F;
      }, clear: function() {
        B.clear();
      } };
    })((function() {
      if (!t.OffscreenCanvas) return !1;
      try {
        var v = new OffscreenCanvas(1, 1), B = v.getContext("2d");
        B.fillRect(0, 0, 1, 1);
        var Z = v.transferToImageBitmap();
        B.createPattern(Z, "no-repeat");
      } catch {
        return !1;
      }
      return !0;
    })(), /* @__PURE__ */ new Map()), m = (x = Math.floor(1e3 / 60), h = {}, b = 0, typeof requestAnimationFrame == "function" && typeof cancelAnimationFrame == "function" ? (u = function(v) {
      var B = Math.random();
      return h[B] = requestAnimationFrame(function Z(F) {
        b === F || b + x - 1 < F ? (b = F, delete h[B], v()) : h[B] = requestAnimationFrame(Z);
      }), B;
    }, g = function(v) {
      h[v] && cancelAnimationFrame(h[v]);
    }) : (u = function(v) {
      return setTimeout(v, x);
    }, g = function(v) {
      return clearTimeout(v);
    }), { frame: u, cancel: g }), z = /* @__PURE__ */ (function() {
      var v, B, Z = {};
      return function() {
        if (v) return v;
        if (!a && o) {
          var F = ["var CONFETTI, SIZE = {}, module = {};", "(" + n.toString() + ")(this, module, true, SIZE);", "onmessage = function(msg) {", "  if (msg.data.options) {", "    CONFETTI(msg.data.options).then(function () {", "      if (msg.data.callback) {", "        postMessage({ callback: msg.data.callback });", "      }", "    });", "  } else if (msg.data.reset) {", "    CONFETTI && CONFETTI.reset();", "  } else if (msg.data.resize) {", "    SIZE.width = msg.data.resize.width;", "    SIZE.height = msg.data.resize.height;", "  } else if (msg.data.canvas) {", "    SIZE.width = msg.data.canvas.width;", "    SIZE.height = msg.data.canvas.height;", "    CONFETTI = module.exports.create(msg.data.canvas);", "  }", "}"].join(`
`);
          try {
            v = new Worker(URL.createObjectURL(new Blob([F])));
          } catch (O) {
            return typeof console != "undefined" && typeof console.warn == "function" && console.warn("🎊 Could not load worker", O), null;
          }
          (function(O) {
            function ie(G, A) {
              O.postMessage({ options: G || {}, callback: A });
            }
            O.init = function(G) {
              var A = G.transferControlToOffscreen();
              O.postMessage({ canvas: A }, [A]);
            }, O.fire = function(G, A, ce) {
              if (B) return ie(G, null), B;
              var ue = Math.random().toString(36).slice(2);
              return B = i(function(H) {
                function ee(ve) {
                  ve.data.callback === ue && (delete Z[ue], O.removeEventListener("message", ee), B = null, y.clear(), ce(), H());
                }
                O.addEventListener("message", ee), ie(G, ue), Z[ue] = ee.bind(null, { data: { callback: ue } });
              });
            }, O.reset = function() {
              for (var G in O.postMessage({ reset: !0 }), Z) Z[G](), delete Z[G];
            };
          })(v);
        }
        return v;
      };
    })(), S = { particleCount: 50, angle: 90, spread: 45, startVelocity: 45, decay: 0.9, gravity: 1, drift: 0, ticks: 200, x: 0.5, y: 0.5, shapes: ["square", "circle"], zIndex: 100, colors: ["#26ccff", "#a25afd", "#ff5e7e", "#88ff5a", "#fcff42", "#ffa62d", "#ff36ff"], disableForReducedMotion: !1, scalar: 1 };
    function $(v, B, Z) {
      return (function(F, O) {
        return O ? O(F) : F;
      })(v && v[B] != null ? v[B] : S[B], Z);
    }
    function E(v) {
      return v < 0 ? 0 : Math.floor(v);
    }
    function q(v, B) {
      return Math.floor(Math.random() * (B - v)) + v;
    }
    function W(v) {
      return parseInt(v, 16);
    }
    function Q(v) {
      return v.map(C);
    }
    function C(v) {
      var B = String(v).replace(/[^0-9a-f]/gi, "");
      return B.length < 6 && (B = B[0] + B[0] + B[1] + B[1] + B[2] + B[2]), { r: W(B.substring(0, 2)), g: W(B.substring(2, 4)), b: W(B.substring(4, 6)) };
    }
    function L(v) {
      v.width = document.documentElement.clientWidth, v.height = document.documentElement.clientHeight;
    }
    function I(v) {
      var B = v.getBoundingClientRect();
      v.width = B.width, v.height = B.height;
    }
    function N(v) {
      var B = v.angle * (Math.PI / 180), Z = v.spread * (Math.PI / 180);
      return { x: v.x, y: v.y, wobble: 10 * Math.random(), wobbleSpeed: Math.min(0.11, 0.1 * Math.random() + 0.05), velocity: 0.5 * v.startVelocity + Math.random() * v.startVelocity, angle2D: -B + (0.5 * Z - Math.random() * Z), tiltAngle: (0.5 * Math.random() + 0.25) * Math.PI, color: v.color, shape: v.shape, tick: 0, totalTicks: v.ticks, decay: v.decay, drift: v.drift, random: Math.random() + 2, tiltSin: 0, tiltCos: 0, wobbleX: 0, wobbleY: 0, gravity: 3 * v.gravity, ovalScalar: 0.6, scalar: v.scalar, flat: v.flat };
    }
    function Y(v, B) {
      B.x += Math.cos(B.angle2D) * B.velocity + B.drift, B.y += Math.sin(B.angle2D) * B.velocity + B.gravity, B.velocity *= B.decay, B.flat ? (B.wobble = 0, B.wobbleX = B.x + 10 * B.scalar, B.wobbleY = B.y + 10 * B.scalar, B.tiltSin = 0, B.tiltCos = 0, B.random = 1) : (B.wobble += B.wobbleSpeed, B.wobbleX = B.x + 10 * B.scalar * Math.cos(B.wobble), B.wobbleY = B.y + 10 * B.scalar * Math.sin(B.wobble), B.tiltAngle += 0.1, B.tiltSin = Math.sin(B.tiltAngle), B.tiltCos = Math.cos(B.tiltAngle), B.random = Math.random() + 2);
      var Z = B.tick++ / B.totalTicks, F = B.x + B.random * B.tiltCos, O = B.y + B.random * B.tiltSin, ie = B.wobbleX + B.random * B.tiltCos, G = B.wobbleY + B.random * B.tiltSin;
      if (v.fillStyle = "rgba(" + B.color.r + ", " + B.color.g + ", " + B.color.b + ", " + (1 - Z) + ")", v.beginPath(), c && B.shape.type === "path" && typeof B.shape.path == "string" && Array.isArray(B.shape.matrix)) v.fill((function(xe, fe, we, ge, U, X, se) {
        var me = new Path2D(xe), ye = new Path2D();
        ye.addPath(me, new DOMMatrix(fe));
        var ze = new Path2D();
        return ze.addPath(ye, new DOMMatrix([Math.cos(se) * U, Math.sin(se) * U, -Math.sin(se) * X, Math.cos(se) * X, we, ge])), ze;
      })(B.shape.path, B.shape.matrix, B.x, B.y, 0.1 * Math.abs(ie - F), 0.1 * Math.abs(G - O), Math.PI / 10 * B.wobble));
      else if (B.shape.type === "bitmap") {
        var A = Math.PI / 10 * B.wobble, ce = 0.1 * Math.abs(ie - F), ue = 0.1 * Math.abs(G - O), H = B.shape.bitmap.width * B.scalar, ee = B.shape.bitmap.height * B.scalar, ve = new DOMMatrix([Math.cos(A) * ce, Math.sin(A) * ce, -Math.sin(A) * ue, Math.cos(A) * ue, B.x, B.y]);
        ve.multiplySelf(new DOMMatrix(B.shape.matrix));
        var D = v.createPattern(y.transform(B.shape.bitmap), "no-repeat");
        D.setTransform(ve), v.globalAlpha = 1 - Z, v.fillStyle = D, v.fillRect(B.x - H / 2, B.y - ee / 2, H, ee), v.globalAlpha = 1;
      } else if (B.shape === "circle") v.ellipse ? v.ellipse(B.x, B.y, Math.abs(ie - F) * B.ovalScalar, Math.abs(G - O) * B.ovalScalar, Math.PI / 10 * B.wobble, 0, 2 * Math.PI) : (function(xe, fe, we, ge, U, X, se, me, ye) {
        xe.save(), xe.translate(fe, we), xe.rotate(X), xe.scale(ge, U), xe.arc(0, 0, 1, se, me, ye), xe.restore();
      })(v, B.x, B.y, Math.abs(ie - F) * B.ovalScalar, Math.abs(G - O) * B.ovalScalar, Math.PI / 10 * B.wobble, 0, 2 * Math.PI);
      else if (B.shape === "star") for (var R = Math.PI / 2 * 3, de = 4 * B.scalar, pe = 8 * B.scalar, ne = B.x, J = B.y, K = 5, ae = Math.PI / K; K--; ) ne = B.x + Math.cos(R) * pe, J = B.y + Math.sin(R) * pe, v.lineTo(ne, J), R += ae, ne = B.x + Math.cos(R) * de, J = B.y + Math.sin(R) * de, v.lineTo(ne, J), R += ae;
      else v.moveTo(Math.floor(B.x), Math.floor(B.y)), v.lineTo(Math.floor(B.wobbleX), Math.floor(O)), v.lineTo(Math.floor(ie), Math.floor(G)), v.lineTo(Math.floor(F), Math.floor(B.wobbleY));
      return v.closePath(), v.fill(), B.tick < B.totalTicks;
    }
    function oe(v, B) {
      var Z, F = !v, O = !!$(B || {}, "resize"), ie = !1, G = $(B, "disableForReducedMotion", Boolean), A = o && $(B || {}, "useWorker") ? z() : null, ce = F ? L : I, ue = !(!v || !A) && !!v.__confetti_initialized, H = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion)").matches;
      function ee(D, R, de) {
        for (var pe = $(D, "particleCount", E), ne = $(D, "angle", Number), J = $(D, "spread", Number), K = $(D, "startVelocity", Number), ae = $(D, "decay", Number), xe = $(D, "gravity", Number), fe = $(D, "drift", Number), we = $(D, "colors", Q), ge = $(D, "ticks", Number), U = $(D, "shapes"), X = $(D, "scalar"), se = !!$(D, "flat"), me = (function(Ve) {
          var He = $(Ve, "origin", Object);
          return He.x = $(He, "x", Number), He.y = $(He, "y", Number), He;
        })(D), ye = pe, ze = [], Te = v.width * me.x, Re = v.height * me.y; ye--; ) ze.push(N({ x: Te, y: Re, angle: ne, spread: J, startVelocity: K, color: we[ye % we.length], shape: U[q(0, U.length)], ticks: ge, decay: ae, gravity: xe, drift: fe, scalar: X, flat: se }));
        return Z ? Z.addFettis(ze) : (Z = (function(Ve, He, Je, qe, re) {
          var Ce, Me, Oe = He.slice(), Ue = Ve.getContext("2d"), be = i(function(he) {
            function Ae() {
              Ce = Me = null, Ue.clearRect(0, 0, qe.width, qe.height), y.clear(), re(), he();
            }
            Ce = m.frame(function Ke() {
              !a || qe.width === s.width && qe.height === s.height || (qe.width = Ve.width = s.width, qe.height = Ve.height = s.height), qe.width || qe.height || (Je(Ve), qe.width = Ve.width, qe.height = Ve.height), Ue.clearRect(0, 0, qe.width, qe.height), (Oe = Oe.filter(function(Ze) {
                return Y(Ue, Ze);
              })).length ? Ce = m.frame(Ke) : Ae();
            }), Me = Ae;
          });
          return { addFettis: function(he) {
            return Oe = Oe.concat(he), be;
          }, canvas: Ve, promise: be, reset: function() {
            Ce && m.cancel(Ce), Me && Me();
          } };
        })(v, ze, ce, R, de), Z.promise);
      }
      function ve(D) {
        var R = G || $(D, "disableForReducedMotion", Boolean), de = $(D, "zIndex", Number);
        if (R && H) return i(function(K) {
          K();
        });
        F && Z ? v = Z.canvas : F && !v && (v = (function(K) {
          var ae = document.createElement("canvas");
          return ae.style.position = "fixed", ae.style.top = "0px", ae.style.left = "0px", ae.style.pointerEvents = "none", ae.style.zIndex = K, ae;
        })(de), document.body.appendChild(v)), O && !ue && ce(v);
        var pe = { width: v.width, height: v.height };
        function ne() {
          if (A) {
            var K = { getBoundingClientRect: function() {
              if (!F) return v.getBoundingClientRect();
            } };
            return ce(K), void A.postMessage({ resize: { width: K.width, height: K.height } });
          }
          pe.width = pe.height = null;
        }
        function J() {
          Z = null, O && (ie = !1, t.removeEventListener("resize", ne)), F && v && (document.body.contains(v) && document.body.removeChild(v), v = null, ue = !1);
        }
        return A && !ue && A.init(v), ue = !0, A && (v.__confetti_initialized = !0), O && !ie && (ie = !0, t.addEventListener("resize", ne, !1)), A ? A.fire(D, pe, J) : ee(D, pe, J);
      }
      return ve.reset = function() {
        A && A.reset(), Z && Z.reset();
      }, ve;
    }
    function j() {
      return f || (f = oe(null, { useWorker: !0, resize: !0 })), f;
    }
    r.exports = function() {
      return j().apply(this, arguments);
    }, r.exports.reset = function() {
      j().reset();
    }, r.exports.create = oe, r.exports.shapeFromPath = function(v) {
      if (!c) throw new Error("path confetti are not supported in this browser");
      var B, Z;
      typeof v == "string" ? B = v : (B = v.path, Z = v.matrix);
      var F = new Path2D(B), O = document.createElement("canvas").getContext("2d");
      if (!Z) {
        for (var ie, G, A = 1e3, ce = A, ue = A, H = 0, ee = 0, ve = 0; ve < A; ve += 2) for (var D = 0; D < A; D += 2) O.isPointInPath(F, ve, D, "nonzero") && (ce = Math.min(ce, ve), ue = Math.min(ue, D), H = Math.max(H, ve), ee = Math.max(ee, D));
        ie = H - ce, G = ee - ue;
        var R = Math.min(10 / ie, 10 / G);
        Z = [R, 0, 0, R, -Math.round(ie / 2 + ce) * R, -Math.round(G / 2 + ue) * R];
      }
      return { type: "path", path: B, matrix: Z };
    }, r.exports.shapeFromText = function(v) {
      var B, Z = 1, F = "#000000", O = '"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';
      typeof v == "string" ? B = v : (B = v.text, Z = "scalar" in v ? v.scalar : Z, O = "fontFamily" in v ? v.fontFamily : O, F = "color" in v ? v.color : F);
      var ie = 10 * Z, G = ie + "px " + O, A = new OffscreenCanvas(ie, ie), ce = A.getContext("2d");
      ce.font = G;
      var ue = ce.measureText(B), H = Math.ceil(ue.actualBoundingBoxRight + ue.actualBoundingBoxLeft), ee = Math.ceil(ue.actualBoundingBoxAscent + ue.actualBoundingBoxDescent), ve = ue.actualBoundingBoxLeft + 2, D = ue.actualBoundingBoxAscent + 2;
      H += 4, ee += 4, (ce = (A = new OffscreenCanvas(H, ee)).getContext("2d")).font = G, ce.fillStyle = F, ce.fillText(B, ve, D);
      var R = 1 / Z;
      return { type: "bitmap", bitmap: A.transferToImageBitmap(), matrix: [R, 0, 0, R, -H * R / 2, -ee * R / 2] };
    };
  })(/* @__PURE__ */ (function() {
    return typeof window != "undefined" ? window : typeof self != "undefined" ? self : this || {};
  })(), pc, !1);
  const $k = pc.exports;
  pc.exports.create;
  var Dk = Ln('<svg viewBox="0 0 361 163" fill="none" aria-hidden="true"><path class="kaching-bundles__scratch-off-hint-path" d="M22 113.859C23.9107 84.035 22.7293 20.8901 54.8299 45.9835C94.9555 77.3502 81.1193 164.847 101.209 103.575C108.48 64.2518 127.202 -4.91471 143.923 33.0046C164.824 80.4037 155.535 144.223 184.564 113.859C213.593 83.495 160.179 15.685 201.982 45.9835C243.784 76.2821 263.524 183.445 278.619 122.651C293.714 61.8562 268.168 7.24414 303.004 33.0046C337.839 58.765 330.872 64.2534 339 92.7687" stroke="white" stroke-opacity="0.7" stroke-width="44" stroke-linecap="round"></path></svg>');
  function Qg(n, t) {
    nt(t, !0);
    let r = k(t, "hidden", 7);
    var a = { get hidden() {
      return r();
    }, set hidden(c) {
      r(c), _();
    } }, s = Dk();
    let o;
    return ke((c) => o = Rt(s, 0, "kaching-bundles__scratch-off-hint", null, o, c), [() => ({ "kaching-bundles__scratch-off-hint--hidden": r() })]), p(n, s), rt(a);
  }
  function Ak(n, t) {
    n.key !== "Enter" && n.key !== " " || (n.preventDefault(), t());
  }
  Ye(Qg, { hidden: {} }, [], [], !0);
  var Tk = M('<canvas role="button" tabindex="0"></canvas> <!> <div aria-hidden="true"> </div>', 1), Vk = M("<div><!> <!></div>");
  function Wg(n, t) {
    nt(t, !0);
    const r = () => De(u, "$config", a), [a, s] = _t(), o = 317 / 361;
    let c = k(t, "settings", 7), l = k(t, "onReveal", 7), i = k(t, "children", 7);
    const u = $n(), g = Ot();
    let x = d(() => De(g, "$translate", a)(c().title)), h = Ge(ut(r().preview && !r().previewScratchOff)), b = Ge(!1), f = Ge(void 0), y = Ge(!1), m = d(() => Sn({ "scratch-off-title-color": Ne(c().titleColor), "scratch-off-title-size": `${c().titleSize}px` })), z = !1, S = null, $ = null, E = 22, q = null, W = Ge(!1), Q = Ge(!1);
    const C = new Image();
    C.src = "https://bundles-assets.kachingappz.app/widget/scratch-off-background-v2.webp", q = C, C.complete ? te(W, !0) : (C.addEventListener("load", () => {
      te(W, !0);
    }, { once: !0 }), C.addEventListener("error", () => {
      te(Q, !0);
    }, { once: !0 }));
    let L = d(() => e(W) || e(Q));
    function I() {
      if (!e(f)) return;
      const H = e(f).getBoundingClientRect();
      if (H.width === 0 || H.height === 0) return;
      const ee = window.devicePixelRatio || 1;
      e(f).width = Math.floor(H.width * ee), e(f).height = Math.floor(H.height * ee);
      const ve = e(f).getContext("2d");
      if (!ve) return;
      ve.scale(ee, ee), E = 44 * Math.min((H.width - 10) / 361, (H.height - 10) / 163, o) / 2, ve.fillStyle = Ne(c().backgroundColor), ve.fillRect(0, 0, H.width, H.height), e(W) && q && (ve.globalAlpha = 0.6, ve.drawImage(q, 0, 0, H.width, H.height), ve.globalAlpha = 1), ve.globalCompositeOperation = "destination-out";
    }
    function N(H) {
      if (!e(f)) return null;
      const ee = e(f).getBoundingClientRect();
      return { x: H.clientX - ee.left, y: H.clientY - ee.top };
    }
    function Y(H) {
      var ee;
      e(h) || e(b) || (z = !0, te(y, !0), $ === null && ($ = setTimeout(B, 1500)), (ee = e(f)) == null || ee.setPointerCapture(H.pointerId), S = N(H), (function(ve) {
        if (!e(f) || !ve) return;
        const D = e(f).getContext("2d");
        D && (D.beginPath(), D.arc(ve.x, ve.y, E, 0, 2 * Math.PI), D.fill());
      })(S));
    }
    function oe(H) {
      if (!z || e(h) || e(b)) return;
      const ee = N(H);
      ee && S && ((function(ve, D) {
        if (!e(f)) return;
        const R = e(f).getContext("2d");
        if (!R) return;
        const de = D.x - ve.x, pe = D.y - ve.y, ne = Math.hypot(de, pe), J = Math.max(1, Math.ceil(ne / 4));
        for (let K = 0; K <= J; K++) {
          const ae = K / J;
          R.beginPath(), R.arc(ve.x + de * ae, ve.y + pe * ae, E, 0, 2 * Math.PI), R.fill();
        }
      })(S, ee), S = ee);
    }
    function j(H) {
      var ee;
      z = !1, (ee = e(f)) == null || ee.releasePointerCapture(H.pointerId), S = null, B();
    }
    function v() {
      $ !== null && (clearTimeout($), $ = null);
    }
    function B() {
      var H;
      e(h) || e(b) || (v(), te(b, !0), (function() {
        if (!e(f)) return;
        const ee = e(f).getBoundingClientRect();
        $k({ particleCount: 120, spread: 70, startVelocity: 45, origin: { x: (ee.left + ee.width / 2) / window.innerWidth, y: (ee.top + ee.height / 2) / window.innerHeight } });
      })(), (H = l()) == null || H(), setTimeout(() => {
        te(h, !0), te(b, !1);
      }, 300));
    }
    tt(() => {
      if (e(L)) return;
      const H = setTimeout(() => {
        te(Q, !0);
      }, 5e3);
      return () => clearTimeout(H);
    }), tt(() => () => v()), tt(() => {
      if (e(h) || e(b) || !e(f)) return;
      I();
      const H = new ResizeObserver(() => {
        e(h) || e(b) || I();
      });
      return H.observe(e(f)), () => H.disconnect();
    });
    let Z = JSON.stringify(c());
    tt(() => {
      const H = JSON.stringify(c());
      H !== Z && (Z = H, r().preview && r().previewScratchOff && (te(h, !1), te(b, !1), te(y, !1), v()));
    });
    var F = { get settings() {
      return c();
    }, set settings(H) {
      c(H), _();
    }, get onReveal() {
      return l();
    }, set onReveal(H) {
      l(H), _();
    }, get children() {
      return i();
    }, set children(H) {
      i(H), _();
    } }, O = Vk();
    let ie;
    var G = P(O);
    ks(G, i);
    var A = V(G, 2), ce = (H) => {
      var ee = Tk(), ve = _e(ee);
      let D;
      ve.__pointerdown = Y, ve.__pointermove = oe, ve.__pointerup = j, ve.__keydown = [Ak, B], Wi(ve, (J) => te(f, J), () => e(f));
      var R = V(ve, 2);
      {
        let J = d(() => e(y) || e(b));
        Qg(R, { get hidden() {
          return e(J);
        } });
      }
      var de = V(R, 2);
      let pe;
      var ne = P(de, !0);
      w(de), ke((J, K) => {
        D = Rt(ve, 1, "kaching-bundles__scratch-off-canvas", null, D, J), Ie(ve, "aria-label", e(x)), pe = Rt(de, 1, "kaching-bundles__scratch-off-title", null, pe, K), pt(ne, e(x));
      }, [() => ({ "kaching-bundles__scratch-off-canvas--revealing": e(b) }), () => ({ "kaching-bundles__scratch-off-title--hidden": e(y) || e(b) })]), _s("pointercancel", ve, j), p(H, ee);
    };
    T(A, (H) => {
      e(h) || H(ce);
    }), w(O), ke((H) => {
      ie = Rt(O, 1, "kaching-bundles__scratch-off", null, ie, H), Nt(O, e(m));
    }, [() => ({ "kaching-bundles__scratch-off--unscratched": !e(h), "kaching-bundles__scratch-off--revealing": e(b), "kaching-bundles__scratch-off--loading": !e(h) && !e(L) })]), p(n, O);
    var ue = rt(F);
    return s(), ue;
  }
  Wn(["pointerdown", "pointermove", "pointerup", "keydown"]), Ye(Wg, { settings: {}, onReveal: {}, children: {} }, [], [], !0);
  var qk = M('<div class="kaching-bundles__bar-price"><!></div>'), Gk = M('<div class="kaching-bundles__bar-full-price"><!></div>'), Ok = M('<div class="kaching-bundles__bar-pricing"><!> <!></div>');
  function Ns(n, t) {
    nt(t, !0);
    const r = () => De(i, "$translate", s), a = () => De(u, "$formatPrice", s), [s, o] = _t(), c = k(t, "discountedPrice", 7), l = k(t, "fullPrice", 7), i = Ot(), u = Bn();
    var g = { get discountedPrice() {
      return c();
    }, set discountedPrice(m) {
      c(m), _();
    }, get fullPrice() {
      return l();
    }, set fullPrice(m) {
      l(m), _();
    } }, x = Ok(), h = P(x);
    it(h, c, (m) => {
      var z = qk();
      Ee(P(z), () => a()(c())), w(z), ke((S) => Ie(z, "data-a11y-label", S), [() => r()("system.price")]), p(m, z);
    });
    var b = V(h, 2), f = (m) => {
      var z = $e();
      it(_e(z), l, (S) => {
        var $ = Gk();
        Ee(P($), () => a()(l())), w($), ke((E) => Ie($, "data-a11y-label", E), [() => r()("system.original_price")]), p(S, $);
      }), p(m, z);
    };
    T(b, (m) => {
      l() > c() && m(f);
    }), w(x), p(n, x);
    var y = rt(g);
    return o(), y;
  }
  Ye(Ns, { discountedPrice: {}, fullPrice: {} }, [], [], !0);
  const Hg = "selectedDealBar", bc = () => {
    const n = Ia(Hg);
    if (!n) throw new Error("getSelectedDealBar must be called within a component tree that has setupSelectedDealBar initialized");
    return n;
  }, fc = (n) => Sn({ "kaching-subscriptions-title-color": Ne(n.titleColor), "kaching-subscriptions-subtitle-color": Ne(n.subtitleColor), "kaching-subscriptions-title-font-size": n.titleSize + "px", "kaching-subscriptions-subtitle-font-size": n.subtitleSize + "px" });
  var Fk = M('<div class="kaching-bundles__bar-radio"></div>'), Ek = M('<div class="kaching-bundles__subscriptions__title"><!></div>'), Lk = M('<div class="kaching-bundles__subscriptions__subtitle"><!></div>'), jk = M('<div class="kaching-bundles__bar-variants"><!></div>'), Rk = M('<div class="kaching-bundles__subscriptions__card kaching-bundles__bar-container"><div class="kaching-bundles__bar-wrapper"><div class="kaching-bundles__bar-main"><!> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!></div> <!></div> <!></div></div> <!> <!></div></div>'), Nk = M('<div class="kaching-bundles__bar-radio"></div>'), Qk = M('<div class="kaching-bundles__subscriptions__title"><!></div>'), Wk = M('<div class="kaching-bundles__subscriptions__subtitle"><!></div>'), Hk = M('<div class="kaching-bundles__subscriptions__card kaching-bundles__bar-container"><div class="kaching-bundles__bar-wrapper"><div class="kaching-bundles__bar-main"><!> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!></div> <!></div> <!></div></div></div></div>'), Uk = M("<div></div>");
  function Ug(n, t) {
    nt(t, !0);
    const r = () => De(f, "$selectedDealBarStore", o), a = () => De(b, "$formatPrice", o), s = () => De(h, "$translate", o), [o, c] = _t(), l = k(t, "subscriptions", 7), i = k(t, "sellingPlans", 7), u = k(t, "selectedSellingPlan", 7), g = k(t, "hideSellingPlanSelector", 7, !1), x = k(t, "onChange", 7), h = Ot(), b = Bn(), f = bc();
    let y = Ge(ut(l().subscribeByDefault || u() ? "subscribe" : "one-time")), m = Ge(ut(u() || i()[0])), z = Ge(!1), S = d(() => l().subscribeByDefault), $ = d(() => e(S) ? ["subscribe", "one-time"] : ["one-time", "subscribe"]);
    const E = d(() => fc(l())), q = d(() => {
      var F, O;
      const ie = (O = (F = r()) == null ? void 0 : F.dealBar) == null ? void 0 : O.sellingPlanGid;
      if (ie) return i().find((G) => G.id === Xt(ie));
    }), W = d(() => {
      var F;
      return (F = e(q)) != null ? F : e(m);
    }), Q = d(() => {
      var F, O, ie, G, A;
      return (A = (G = (O = (F = r()) == null ? void 0 : F.pricing.discountedPricesForSellingPlans.find((ce) => {
        var ue;
        return ce.sellingPlanId === ((ue = e(W)) == null ? void 0 : ue.id);
      })) == null ? void 0 : O.discountedPrice) != null ? G : (ie = r()) == null ? void 0 : ie.pricing.discountedPrice) != null ? A : 0;
    }), C = d(() => {
      var F, O;
      return (O = (F = r()) == null ? void 0 : F.pricing.discountedPriceWithoutSellingPlan) != null ? O : 0;
    }), L = d(() => {
      var F, O;
      return (O = (F = r()) == null ? void 0 : F.pricing.fullPrice) != null ? O : 0;
    }), I = d(() => {
      var F, O, ie;
      return Cn({ priceFormatter: a(), product: (F = r()) == null ? void 0 : F.product, totalFullPrice: e(L), totalDiscountedPrice: e(Q), quantity: (ie = (O = r()) == null ? void 0 : O.quantity) != null ? ie : 1, sellingPlan: e(W), unitQuantity: null });
    }), N = d(() => {
      var F, O, ie;
      return Cn({ priceFormatter: a(), product: (F = r()) == null ? void 0 : F.product, totalFullPrice: e(L), totalDiscountedPrice: e(C), quantity: (ie = (O = r()) == null ? void 0 : O.quantity) != null ? ie : 1, unitQuantity: null });
    });
    function Y(F) {
      te(z, !0), te(y, F, !0), x()(F === "subscribe" ? e(m) : void 0);
    }
    function oe(F) {
      te(m, F, !0), e(y) === "subscribe" && x()(F);
    }
    Za(() => {
      e(y) === "subscribe" && x()(e(m));
    }), tt(() => {
      if (u()) return te(m, u(), !0), void te(y, "subscribe");
      if (i().length === 0) return void te(y, "one-time");
      i().some((F) => {
        var O;
        return F.id === ((O = e(m)) == null ? void 0 : O.id);
      }) || te(m, i()[0], !0), e(z) || te(y, e(S) ? "subscribe" : "one-time", !0), x()(e(y) === "subscribe" ? e(m) : void 0);
    });
    var j = { get subscriptions() {
      return l();
    }, set subscriptions(F) {
      l(F), _();
    }, get sellingPlans() {
      return i();
    }, set sellingPlans(F) {
      i(F), _();
    }, get selectedSellingPlan() {
      return u();
    }, set selectedSellingPlan(F) {
      u(F), _();
    }, get hideSellingPlanSelector() {
      return g();
    }, set hideSellingPlanSelector(F = !1) {
      g(F), _();
    }, get onChange() {
      return x();
    }, set onChange(F) {
      x(F), _();
    } }, v = Uk();
    let B;
    Lt(v, 20, () => e($), (F) => F, (F, O) => {
      var ie = $e(), G = _e(ie), A = (ue) => {
        {
          let H = d(() => ["kaching-bundles__bar", i().length === 0 && "kaching-bundles__bar--disabled", e(y) === "subscribe" && "kaching-bundles__bar--selected"]);
          an(ue, { element: "div", get class() {
            return e(H);
          }, onclick: () => Y("subscribe"), children: (ee, ve) => {
            var D = Rk(), R = P(D), de = P(R), pe = P(de), ne = (Te) => {
              p(Te, Fk());
            };
            T(pe, (Te) => {
              l().layout === "vertical" && Te(ne);
            });
            var J = V(pe, 2), K = P(J), ae = P(K), xe = P(ae), fe = (Te) => {
              var Re = Ek();
              Ee(P(Re), () => e(I)(s()(l().subscribeTitle))), w(Re), p(Te, Re);
            };
            T(xe, (Te) => {
              l().subscribeTitle && Te(fe);
            }), w(ae);
            var we = V(ae, 2), ge = (Te) => {
              var Re = Lk();
              Ee(P(Re), () => e(I)(s()(l().subscribeSubtitle))), w(Re), p(Te, Re);
            };
            T(we, (Te) => {
              l().subscribeSubtitle && Te(ge);
            }), w(K);
            var U = V(K, 2), X = (Te) => {
              Ns(Te, { get discountedPrice() {
                return e(Q);
              }, get fullPrice() {
                return e(L);
              } });
            };
            T(U, (Te) => {
              l().showPrices && r() && Te(X);
            }), w(J), w(de);
            var se = V(de, 2), me = (Te) => {
              {
                let Re = d(() => e(y) === "subscribe");
                ti(Te, { get highlights() {
                  return l().highlights;
                }, get isSelected() {
                  return e(Re);
                }, get replaceLiquid() {
                  return e(I);
                } });
              }
            };
            T(se, (Te) => {
              l().highlights && Te(me);
            });
            var ye = V(se, 2), ze = (Te) => {
              var Re = jk();
              ei(P(Re), { get sellingPlans() {
                return i();
              }, get selectedSellingPlan() {
                return e(m);
              }, onChange: oe }), w(Re), p(Te, Re);
            };
            T(ye, (Te) => {
              e(y) === "subscribe" && i().length > 1 && e(m) && !g() && Te(ze);
            }), w(R), w(D), p(ee, D);
          }, $$slots: { default: !0 } });
        }
      }, ce = (ue) => {
        {
          let H = d(() => ["kaching-bundles__bar", i().length === 0 && "kaching-bundles__bar--disabled", e(y) === "one-time" && "kaching-bundles__bar--selected"]);
          an(ue, { element: "div", get class() {
            return e(H);
          }, onclick: () => Y("one-time"), children: (ee, ve) => {
            var D = Hk(), R = P(D), de = P(R), pe = P(de), ne = (se) => {
              p(se, Nk());
            };
            T(pe, (se) => {
              l().layout === "vertical" && se(ne);
            });
            var J = V(pe, 2), K = P(J), ae = P(K), xe = P(ae), fe = (se) => {
              var me = Qk();
              Ee(P(me), () => e(N)(s()(l().oneTimeTitle))), w(me), p(se, me);
            };
            T(xe, (se) => {
              l().oneTimeTitle && se(fe);
            }), w(ae);
            var we = V(ae, 2), ge = (se) => {
              var me = Wk();
              Ee(P(me), () => e(N)(s()(l().oneTimeSubtitle))), w(me), p(se, me);
            };
            T(we, (se) => {
              l().oneTimeSubtitle && se(ge);
            }), w(K);
            var U = V(K, 2), X = (se) => {
              Ns(se, { get discountedPrice() {
                return e(C);
              }, get fullPrice() {
                return e(L);
              } });
            };
            T(U, (se) => {
              l().showPrices && r() && se(X);
            }), w(J), w(de), w(R), w(D), p(ee, D);
          }, $$slots: { default: !0 } });
        }
      };
      T(G, (ue) => {
        O === "subscribe" ? ue(A) : ue(ce, !1);
      }), p(F, ie);
    }), w(v), ke((F) => {
      B = Rt(v, 1, "kaching-bundles__subscriptions kaching-bundles__bars", null, B, F), Nt(v, e(E));
    }, [() => ({ "kaching-bundles__bars--horizontal": l().layout === "horizontal" })]), p(n, v);
    var Z = rt(j);
    return c(), Z;
  }
  Ye(Ug, { subscriptions: {}, sellingPlans: {}, selectedSellingPlan: {}, hideSellingPlanSelector: {}, onChange: {} }, [], [], !0);
  var Zk = M('<div class="kaching-bundles__subscriptions__title"><!></div>'), Jk = M('<div class="kaching-bundles__subscriptions__subtitle"><!></div>'), Yk = M('<div class="kaching-bundles__bar-variants"><!></div>'), Kk = M('<div class="kaching-bundles__subscriptions__card kaching-bundles__bar-container"><div class="kaching-bundles__bar-wrapper"><div class="kaching-bundles__bar-main"><span class="kaching-bundles__subscriptions__checkbox"><!></span> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!></div> <!></div> <!></div></div> <!> <!></div></div>'), Xk = M('<div class="kaching-bundles__subscriptions kaching-bundles__bars kaching-bundles__subscriptions--checkbox"><!></div>');
  function Zg(n, t) {
    nt(t, !0);
    const r = () => De(b, "$selectedDealBarStore", s), a = () => De(x, "$translate", s), [s, o] = _t(), c = k(t, "subscriptions", 7), l = k(t, "sellingPlans", 7), i = k(t, "selectedSellingPlan", 7), u = k(t, "hideSellingPlanSelector", 7, !1), g = k(t, "onChange", 7), x = Ot(), h = Bn(), b = bc();
    let f = Ge(ut(c().subscribeByDefault || !!i())), y = Ge(ut(i() || l()[0])), m = Ge(!1);
    const z = d(() => fc(c())), S = d(() => {
      var Y, oe;
      const j = (oe = (Y = r()) == null ? void 0 : Y.dealBar) == null ? void 0 : oe.sellingPlanGid;
      if (j) return l().find((v) => v.id === Xt(j));
    }), $ = d(() => {
      var Y;
      return (Y = e(S)) != null ? Y : e(y);
    }), E = d(() => {
      var Y, oe, j, v, B;
      return (B = (v = (oe = (Y = r()) == null ? void 0 : Y.pricing.discountedPricesForSellingPlans.find((Z) => {
        var F;
        return Z.sellingPlanId === ((F = e($)) == null ? void 0 : F.id);
      })) == null ? void 0 : oe.discountedPrice) != null ? v : (j = r()) == null ? void 0 : j.pricing.discountedPrice) != null ? B : 0;
    }), q = d(() => {
      var Y, oe;
      return (oe = (Y = r()) == null ? void 0 : Y.pricing.fullPrice) != null ? oe : 0;
    }), W = d(() => {
      var Y, oe, j;
      return Cn({ priceFormatter: De(h, "$formatPrice", s), product: (Y = r()) == null ? void 0 : Y.product, totalFullPrice: e(q), totalDiscountedPrice: e(E), quantity: (j = (oe = r()) == null ? void 0 : oe.quantity) != null ? j : 1, sellingPlan: e($), unitQuantity: null });
    });
    function Q(Y) {
      te(y, Y, !0), g()(Y);
    }
    tt(() => {
      if (i()) return te(y, i(), !0), void te(f, !0);
      if (l().length === 0) return void te(f, !1);
      e(y) && l().some((Y) => Y.id === e(y).id) || te(y, l()[0], !0), e(m) || te(f, c().subscribeByDefault, !0), g()(e(f) ? e(y) : void 0);
    }), Za(() => {
      e(f) && g()(e(y));
    });
    var C = { get subscriptions() {
      return c();
    }, set subscriptions(Y) {
      c(Y), _();
    }, get sellingPlans() {
      return l();
    }, set sellingPlans(Y) {
      l(Y), _();
    }, get selectedSellingPlan() {
      return i();
    }, set selectedSellingPlan(Y) {
      i(Y), _();
    }, get hideSellingPlanSelector() {
      return u();
    }, set hideSellingPlanSelector(Y = !1) {
      u(Y), _();
    }, get onChange() {
      return g();
    }, set onChange(Y) {
      g(Y), _();
    } }, L = Xk(), I = P(L);
    {
      let Y = d(() => ["kaching-bundles__bar", l().length === 0 && "kaching-bundles__bar--disabled"]);
      an(I, { element: "div", get class() {
        return e(Y);
      }, role: "checkbox", get "aria-checked"() {
        return e(f);
      }, onclick: function() {
        te(m, !0), te(f, !e(f)), g()(e(f) ? e(y) : void 0);
      }, children: (oe, j) => {
        var v = Kk(), B = P(v), Z = P(B), F = P(Z), O = P(F), ie = (K) => {
          Ls(K);
        };
        T(O, (K) => {
          e(f) && K(ie);
        }), w(F);
        var G = V(F, 2), A = P(G), ce = P(A), ue = P(ce), H = (K) => {
          var ae = Zk();
          Ee(P(ae), () => e(W)(a()(c().subscribeTitle))), w(ae), p(K, ae);
        };
        T(ue, (K) => {
          c().subscribeTitle && K(H);
        }), w(ce);
        var ee = V(ce, 2), ve = (K) => {
          var ae = Jk();
          Ee(P(ae), () => e(W)(a()(c().subscribeSubtitle))), w(ae), p(K, ae);
        };
        T(ee, (K) => {
          c().subscribeSubtitle && K(ve);
        }), w(A);
        var D = V(A, 2), R = (K) => {
          Ns(K, { get discountedPrice() {
            return e(E);
          }, get fullPrice() {
            return e(q);
          } });
        };
        T(D, (K) => {
          c().showPrices && r() && K(R);
        }), w(G), w(Z);
        var de = V(Z, 2), pe = (K) => {
          ti(K, { get highlights() {
            return c().highlights;
          }, get isSelected() {
            return e(f);
          }, get replaceLiquid() {
            return e(W);
          } });
        };
        T(de, (K) => {
          c().highlights && K(pe);
        });
        var ne = V(de, 2), J = (K) => {
          var ae = Yk();
          ei(P(ae), { get sellingPlans() {
            return l();
          }, get selectedSellingPlan() {
            return e(y);
          }, onChange: Q }), w(ae), p(K, ae);
        };
        T(ne, (K) => {
          e(f) && l().length > 1 && e(y) && !u() && K(J);
        }), w(B), w(v), p(oe, v);
      }, $$slots: { default: !0 } });
    }
    w(L), ke(() => Nt(L, e(z))), p(n, L);
    var N = rt(C);
    return o(), N;
  }
  function em(n, t, r, a) {
    t()(r().subscribeByDefault ? void 0 : e(a));
  }
  Ye(Zg, { subscriptions: {}, sellingPlans: {}, selectedSellingPlan: {}, hideSellingPlanSelector: {}, onChange: {} }, [], [], !0);
  var tm = M('<div class="kaching-bundles__subscriptions kaching-bundles__subscriptions--link"><button type="button" class="kaching-bundles__subscriptions__link"><!><!></button></div>');
  function Jg(n, t) {
    nt(t, !0);
    const r = () => De(b, "$selectedDealBarStore", s), a = () => De(h, "$formatPrice", s), [s, o] = _t(), c = k(t, "subscriptions", 7), l = k(t, "sellingPlans", 7), i = k(t, "selectedSellingPlan", 7), u = k(t, "onChange", 7), g = k(t, "onRequestAddToCart", 7), x = Ot(), h = Bn(), b = bc(), f = d(() => fc(c())), y = d(() => {
      var j, v;
      const B = (v = (j = r()) == null ? void 0 : j.dealBar) == null ? void 0 : v.sellingPlanGid;
      if (B) return l().find((Z) => Z.id === Xt(B));
    }), m = d(() => {
      var j, v;
      return (v = (j = e(y)) != null ? j : i()) != null ? v : l()[0];
    }), z = d(() => {
      var j, v, B, Z, F;
      return (F = (Z = (v = (j = r()) == null ? void 0 : j.pricing.discountedPricesForSellingPlans.find((O) => {
        var ie;
        return O.sellingPlanId === ((ie = e(m)) == null ? void 0 : ie.id);
      })) == null ? void 0 : v.discountedPrice) != null ? Z : (B = r()) == null ? void 0 : B.pricing.discountedPrice) != null ? F : 0;
    }), S = d(() => {
      var j, v;
      return (v = (j = r()) == null ? void 0 : j.pricing.discountedPriceWithoutSellingPlan) != null ? v : 0;
    }), $ = d(() => {
      var j, v;
      return (v = (j = r()) == null ? void 0 : j.pricing.fullPrice) != null ? v : 0;
    }), E = d(() => {
      var j, v, B;
      return Cn({ priceFormatter: a(), product: (j = r()) == null ? void 0 : j.product, totalFullPrice: e($), totalDiscountedPrice: c().subscribeByDefault ? e(S) : e(z), quantity: (B = (v = r()) == null ? void 0 : v.quantity) != null ? B : 1, sellingPlan: c().subscribeByDefault ? void 0 : e(m), unitQuantity: null });
    }), q = d(() => c().subscribeByDefault ? e(S) : e(z)), W = d(() => {
      const j = c().subscribeByDefault ? c().oneTimeTitle : c().subscribeTitle;
      return j ? e(E)(De(x, "$translate", s)(j)) : "";
    });
    let Q, C = !1;
    tt(() => {
      const j = l().length !== 0 && c().subscribeByDefault ? e(m) : void 0;
      C && (j == null ? void 0 : j.id) === Q || (Q = j == null ? void 0 : j.id, C = !0, u()(j));
    });
    var L = { get subscriptions() {
      return c();
    }, set subscriptions(j) {
      c(j), _();
    }, get sellingPlans() {
      return l();
    }, set sellingPlans(j) {
      l(j), _();
    }, get selectedSellingPlan() {
      return i();
    }, set selectedSellingPlan(j) {
      i(j), _();
    }, get onChange() {
      return u();
    }, set onChange(j) {
      u(j), _();
    }, get onRequestAddToCart() {
      return g();
    }, set onRequestAddToCart(j) {
      g(j), _();
    } }, I = $e(), N = _e(I), Y = (j) => {
      var v = tm(), B = P(v);
      B.__click = [em, g, c, m];
      var Z = P(B);
      Ee(Z, () => e(W));
      var F = V(Z), O = (ie) => {
        var G = $e();
        Ee(_e(G), () => " • " + a()(e(q))), p(ie, G);
      };
      T(F, (ie) => {
        c().showPrices && r() && ie(O);
      }), w(B), w(v), ke(() => Nt(v, e(f))), p(j, v);
    };
    T(N, (j) => {
      l().length > 0 && e(W) && j(Y);
    }), p(n, I);
    var oe = rt(L);
    return o(), oe;
  }
  Wn(["click"]), Ye(Jg, { subscriptions: {}, sellingPlans: {}, selectedSellingPlan: {}, onChange: {}, onRequestAddToCart: {} }, [], [], !0);
  var nm = M('<div class="kaching-bundles__block-title"><!></div>'), rm = M("<!> <div><!></div>", 1);
  function Yg(n, t) {
    nt(t, !0);
    const [r, a] = _t(), s = k(t, "subscriptions", 7), o = k(t, "sellingPlans", 7), c = k(t, "selectedSellingPlan", 7), l = k(t, "hideSellingPlanSelector", 7, !1), i = k(t, "hideTitle", 7, !1), u = k(t, "hidden", 7, !1), g = k(t, "onChange", 7), x = k(t, "onRequestAddToCart", 7), h = Ot(), b = d(() => s().title ? De(h, "$translate", r)(s().title) : "");
    var f = { get subscriptions() {
      return s();
    }, set subscriptions(C) {
      s(C), _();
    }, get sellingPlans() {
      return o();
    }, set sellingPlans(C) {
      o(C), _();
    }, get selectedSellingPlan() {
      return c();
    }, set selectedSellingPlan(C) {
      c(C), _();
    }, get hideSellingPlanSelector() {
      return l();
    }, set hideSellingPlanSelector(C = !1) {
      l(C), _();
    }, get hideTitle() {
      return i();
    }, set hideTitle(C = !1) {
      i(C), _();
    }, get hidden() {
      return u();
    }, set hidden(C = !1) {
      u(C), _();
    }, get onChange() {
      return g();
    }, set onChange(C) {
      g(C), _();
    }, get onRequestAddToCart() {
      return x();
    }, set onRequestAddToCart(C) {
      x(C), _();
    } }, y = rm(), m = _e(y), z = (C) => {
      var L = nm();
      Ee(P(L), () => e(b)), w(L), p(C, L);
    };
    T(m, (C) => {
      !e(b) || i() || u() || C(z);
    });
    var S = V(m, 2);
    let $;
    var E = P(S), q = (C) => {
      Zg(C, { get subscriptions() {
        return s();
      }, get sellingPlans() {
        return o();
      }, get selectedSellingPlan() {
        return c();
      }, get hideSellingPlanSelector() {
        return l();
      }, get onChange() {
        return g();
      } });
    }, W = (C) => {
      var L = $e(), I = _e(L), N = (oe) => {
        Jg(oe, { get subscriptions() {
          return s();
        }, get sellingPlans() {
          return o();
        }, get selectedSellingPlan() {
          return c();
        }, get onChange() {
          return g();
        }, get onRequestAddToCart() {
          return x();
        } });
      }, Y = (oe) => {
        Ug(oe, { get subscriptions() {
          return s();
        }, get sellingPlans() {
          return o();
        }, get selectedSellingPlan() {
          return c();
        }, get hideSellingPlanSelector() {
          return l();
        }, get onChange() {
          return g();
        } });
      };
      T(I, (oe) => {
        s().layout === "link" ? oe(N) : oe(Y, !1);
      }, !0), p(C, L);
    };
    T(E, (C) => {
      s().layout === "checkbox" ? C(q) : C(W, !1);
    }), w(S), ke((C) => $ = Rt(S, 1, "kaching-bundles__subscriptions-wrapper", null, $, C), [() => ({ "kaching-bundles__subscriptions-wrapper--hidden": u() })]), p(n, y);
    var Q = rt(f);
    return a(), Q;
  }
  Ye(Yg, { subscriptions: {}, sellingPlans: {}, selectedSellingPlan: {}, hideSellingPlanSelector: {}, hideTitle: {}, hidden: {}, onChange: {}, onRequestAddToCart: {} }, [], [], !0);
  var am = Ln('<svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M44.584 21H42.834V14C42.834 6.279 36.555 0 28.834 0C21.113 0 14.834 6.279 14.834 14V21H13.084C10.1907 21 7.83398 23.3543 7.83398 26.25V50.75C7.83398 53.6457 10.1907 56 13.084 56H44.584C47.4773 56 49.834 53.6457 49.834 50.75V26.25C49.834 23.3543 47.4773 21 44.584 21ZM19.5007 14C19.5007 8.85267 23.6867 4.66667 28.834 4.66667C33.9813 4.66667 38.1673 8.85267 38.1673 14V21H19.5007V14ZM31.1673 39.018V44.3333C31.1673 45.6213 30.1243 46.6667 28.834 46.6667C27.5436 46.6667 26.5007 45.6213 26.5007 44.3333V39.018C25.1123 38.2083 24.1673 36.7197 24.1673 35C24.1673 32.4263 26.2603 30.3333 28.834 30.3333C31.4076 30.3333 33.5007 32.4263 33.5007 35C33.5007 36.7197 32.5557 38.2083 31.1673 39.018Z" fill="currentColor" transform="translate(21.5, 22)"></path></svg>');
  function Kg(n) {
    p(n, am());
  }
  Ye(Kg, {}, [], [], !0);
  var im = M('<img alt="Locked" class="kaching-bundles__progressive-gifts__gift__image"/>'), lm = M('<img class="kaching-bundles__progressive-gifts__gift__image kaching-bundles__progressive-gifts__gift__image--locked-product"/>'), sm = M('<div class="kaching-bundles__progressive-gifts__gift__image-wrapper"><!></div>'), om = M('<div class="kaching-bundles__progressive-gifts__gift__title kaching-bundles__progressive-gifts__gift__title--locked"><!></div>'), cm = M('<div class="kaching-bundles__progressive-gifts__gift__title kaching-bundles__progressive-gifts__gift__title--locked"><!></div>'), um = M('<span class="kaching-bundles__progressive-gifts__gift__label__text"><!></span>'), dm = M('<span class="kaching-bundles__progressive-gifts__gift__label__text kaching-bundles__progressive-gifts__gift__label__text--crossed-out"><!></span>'), gm = M('<div class="kaching-bundles__progressive-gifts__gift__label"><!> <!></div>'), hm = M('<div class="kaching-bundles__progressive-gifts__gift__content"><!> <!> <!></div>'), pm = M('<div class="kaching-bundles__progressive-gifts__gift__image-wrapper"><img class="kaching-bundles__progressive-gifts__gift__image"/></div>'), bm = M('<span class="kaching-bundles__progressive-gifts__gift__title"><!></span>'), fm = M('<span class="kaching-bundles__progressive-gifts__gift__label__text"><!></span>'), vm = M('<span class="kaching-bundles__progressive-gifts__gift__label__text kaching-bundles__progressive-gifts__gift__label__text--crossed-out"><!></span>'), _m = M('<div class="kaching-bundles__progressive-gifts__gift__label"><!> <!></div>'), km = M('<div><div class="kaching-bundles__progressive-gifts__gift__content"><!> <div class="kaching-bundles__progressive-gifts__gift__details"><div class="kaching-bundles__progressive-gifts__gift__details__content"><!> <!></div> <!></div></div></div>');
  function Xg(n, t) {
    nt(t, !0);
    const r = () => De(S, "$config", o), a = () => De(y, "$translate", o), s = () => De(z, "$getMediaImageUrl", o), [o, c] = _t(), l = k(t, "progressiveGifts", 7), i = k(t, "gift", 7), u = k(t, "product", 7), g = k(t, "selectedDealBarIndex", 7), x = k(t, "sellingPlan", 7), h = k(t, "onChange", 7), b = k(t, "onUnlock", 7), f = k(t, "onSubscribe", 7), y = Ot(), m = Bn(), z = jn(), S = $n(), $ = d(() => i().differentVariantsEnabled), E = d(() => {
      if (u()) return { ...u(), variants: Ii(u(), i(), r().preview) };
    });
    let q = Ge(ut([]));
    const W = d(() => (function(D, R, de) {
      return D.length > 0 ? D : R != null && R.availableForSale && R.variants.length > 0 ? Array.from({ length: de }, () => R.variants[0].id) : [];
    })(e(q), e(E), i().quantity)), Q = d(() => u() && e(W).length > 0 ? e(W).map((D) => u().variants.find((R) => R.id === D)).filter((D) => D !== void 0) : []), C = d(() => {
      var D;
      return Cn({ priceFormatter: De(m, "$formatPrice", o), product: u(), totalFullPrice: ((D = e(Q)) == null ? void 0 : D.reduce((R, de) => {
        var pe;
        return R + ((pe = de == null ? void 0 : de.price) != null ? pe : 0);
      }, 0)) || 0, totalDiscountedPrice: 0, quantity: i().quantity, unitQuantity: Er(e(Q).map((R) => ({ variant: R, quantity: 1 }))) });
    }), L = d(() => e(C)(a()(i().title))), I = d(() => e(C)(a()(i().lockedTitle))), N = d(() => e(C)(a()(i().label))), Y = d(() => e(C)(a()(i().labelCrossedOut))), oe = d(() => g() === null || !Es(i(), g() + 1)), j = d(() => tc(i(), x())), v = d(() => e(oe) || e(j));
    function B() {
      e(oe) && b()(), e(j) && f()();
    }
    const Z = d(() => {
      var D, R, de;
      return i().giftType === "shipping" ? rc : ((R = (D = e(Q)) == null ? void 0 : D[0]) == null ? void 0 : R.image) || ((de = u()) == null ? void 0 : de.image);
    }), F = d(() => i().mediaImageGID ? s()(i().mediaImageGID) : e(Z)), O = d(() => !l().inheritStyle && l().style && s()(l().style.lockedMediaImageGID)), ie = d(() => l().showLockedGiftProducts && !e(O)), G = d(() => e(ie) && !!e(F));
    tt(() => {
      if (u() && e(Q) && !e(oe)) {
        const D = Object.values(e(Q).reduce((R, de) => (R[de.id] ? R[de.id].quantity += 1 : R[de.id] = { variant: de, quantity: 1 }, R), {}));
        sn(() => h()({ product: u(), variants: D }));
      } else sn(() => h()(void 0));
    }), yr(() => {
      i().productGID;
    }), tt(() => {
      e(v) && e(F) && (new Image().src = e(F));
    });
    const A = d(() => !(i().giftType !== "product" || !u() || u().availableForSale && Ii(u(), i(), !1).length !== 0));
    var ce = { get progressiveGifts() {
      return l();
    }, set progressiveGifts(D) {
      l(D), _();
    }, get gift() {
      return i();
    }, set gift(D) {
      i(D), _();
    }, get product() {
      return u();
    }, set product(D) {
      u(D), _();
    }, get selectedDealBarIndex() {
      return g();
    }, set selectedDealBarIndex(D) {
      g(D), _();
    }, get sellingPlan() {
      return x();
    }, set sellingPlan(D) {
      x(D), _();
    }, get onChange() {
      return h();
    }, set onChange(D) {
      h(D), _();
    }, get onUnlock() {
      return b();
    }, set onUnlock(D) {
      b(D), _();
    }, get onSubscribe() {
      return f();
    }, set onSubscribe(D) {
      f(D), _();
    } }, ue = $e(), H = _e(ue), ee = (D) => {
      var R = $e(), de = _e(R), pe = (ne) => {
        var J = $e(), K = _e(J), ae = (fe) => {
          an(fe, { element: "div", class: "kaching-bundles__progressive-gifts__gift kaching-bundles__progressive-gifts__gift--locked", onclick: B, children: (we, ge) => {
            var U = hm(), X = P(U), se = (Ve) => {
              var He = sm(), Je = P(He), qe = (Ce) => {
                var Me = im();
                ke(() => Ie(Me, "src", e(O))), p(Ce, Me);
              }, re = (Ce) => {
                var Me = $e(), Oe = _e(Me), Ue = (he) => {
                  var Ae = lm();
                  ke(() => {
                    var Ke, Ze;
                    Ie(Ae, "src", e(F)), Ie(Ae, "alt", (Ze = (Ke = u()) == null ? void 0 : Ke.title) != null ? Ze : "");
                  }), p(he, Ae);
                }, be = (he) => {
                  Kg(he);
                };
                T(Oe, (he) => {
                  e(G) ? he(Ue) : he(be, !1);
                }, !0), p(Ce, Me);
              };
              T(Je, (Ce) => {
                e(O) ? Ce(qe) : Ce(re, !1);
              }), w(He), p(Ve, He);
            };
            T(X, (Ve) => {
              !e(G) && e(ie) || Ve(se);
            });
            var me = V(X, 2), ye = (Ve) => {
              var He = om();
              Ee(P(He), () => e(I)), w(He), p(Ve, He);
            }, ze = (Ve) => {
              var He = $e(), Je = _e(He), qe = (re) => {
                var Ce = cm();
                Ee(P(Ce), () => e(L)), w(Ce), p(re, Ce);
              };
              T(Je, (re) => {
                e(L) && re(qe);
              }, !0), p(Ve, He);
            };
            T(me, (Ve) => {
              e(ie) ? Ve(ze, !1) : Ve(ye);
            });
            var Te = V(me, 2), Re = (Ve) => {
              var He = gm(), Je = P(He), qe = (Me) => {
                var Oe = um();
                Ee(P(Oe), () => e(N)), w(Oe), p(Me, Oe);
              };
              T(Je, (Me) => {
                e(N) && Me(qe);
              });
              var re = V(Je, 2), Ce = (Me) => {
                var Oe = dm();
                Ee(P(Oe), () => e(Y)), w(Oe), p(Me, Oe);
              };
              T(re, (Me) => {
                e(Y) && Me(Ce);
              }), w(He), p(Ve, He);
            };
            T(Te, (Ve) => {
              (e(N) || e(Y)) && l().showLockedGiftLabels && Ve(Re);
            }), w(U), p(we, U);
          }, $$slots: { default: !0 } });
        }, xe = (fe) => {
          var we = km();
          let ge;
          var U = P(we), X = P(U), se = (qe) => {
            var re = pm(), Ce = P(re);
            w(re), ke(() => {
              var Me, Oe;
              Ie(Ce, "src", e(F)), Ie(Ce, "alt", (Oe = (Me = u()) == null ? void 0 : Me.title) != null ? Oe : "");
            }), p(qe, re);
          };
          T(X, (qe) => {
            e(F) && qe(se);
          });
          var me = V(X, 2), ye = P(me), ze = P(ye), Te = (qe) => {
            var re = bm();
            Ee(P(re), () => e(L)), w(re), p(qe, re);
          };
          T(ze, (qe) => {
            e(L) && qe(Te);
          });
          var Re = V(ze, 2), Ve = (qe) => {
            var re = _m(), Ce = P(re), Me = (be) => {
              var he = fm();
              Ee(P(he), () => e(N)), w(he), p(be, he);
            };
            T(Ce, (be) => {
              e(N) && be(Me);
            });
            var Oe = V(Ce, 2), Ue = (be) => {
              var he = vm();
              Ee(P(he), () => e(Y)), w(he), p(be, he);
            };
            T(Oe, (be) => {
              e(Y) && be(Ue);
            }), w(re), p(qe, re);
          };
          T(Re, (qe) => {
            (e(N) || e(Y)) && qe(Ve);
          }), w(ye);
          var He = V(ye, 2), Je = (qe) => {
            var re = $e();
            Lt(_e(re), 17, () => ({ length: e($) ? i().quantity : 1 }), Yr, (Ce, Me, Oe) => {
              var Ue = $e(), be = _e(Ue), he = (Ae) => {
                {
                  let Ke = d(() => e($) ? Oe + 1 : void 0);
                  nr(Ae, { get product() {
                    return e(E);
                  }, get selectedVariantId() {
                    return e(W)[Oe];
                  }, get number() {
                    return e(Ke);
                  }, forceDropdown: !0, onChange: (Ze) => (function(je, lt) {
                    e($) ? te(q, [...e(W).slice(0, lt), je, ...e(W).slice(lt + 1)], !0) : te(q, Array.from({ length: i().quantity }, () => je), !0);
                  })(Ze, Oe) });
                }
              };
              T(be, (Ae) => {
                e(W)[Oe] !== void 0 && Ae(he);
              }), p(Ce, Ue);
            }), p(qe, re);
          };
          T(He, (qe) => {
            e(E) && e(E).variants.length > 1 && e(W).length > 0 && qe(Je);
          }), w(me), w(U), w(we), ke((qe) => ge = Rt(we, 1, "kaching-bundles__progressive-gifts__gift", null, ge, qe), [() => ({ "kaching-bundles__progressive-gifts__gift--out-of-stock": r().preview && e(A) })]), p(fe, we);
        };
        T(K, (fe) => {
          e(v) ? fe(ae) : fe(xe, !1);
        }), p(ne, J);
      };
      T(de, (ne) => {
        var J;
        (u() && ((J = e(Q)) != null && J.length || r().preview && e(A)) || i().giftType === "shipping") && ne(pe);
      }), p(D, R);
    };
    T(H, (D) => {
      e(v) && l().hideLockedGifts || D(ee);
    }), p(n, ue);
    var ve = rt(ce);
    return c(), ve;
  }
  Ye(Xg, { progressiveGifts: {}, gift: {}, product: {}, selectedDealBarIndex: {}, sellingPlan: {}, onChange: {}, onUnlock: {}, onSubscribe: {} }, [], [], !0);
  var mm = M('<span class="kaching-bundles__progressive-gifts__title"><!></span>'), xm = M('<span class="kaching-bundles__progressive-gifts__subtitle"><!></span>'), ym = M('<div class="kaching-bundles__progressive-gifts"><div class="kaching-bundles__progressive-gifts__header"><!> <!></div> <div></div></div>');
  function eh(n, t) {
    nt(t, !0);
    const r = () => De(y, "$config", s), a = () => De(f, "$translate", s), [s, o] = _t(), c = k(t, "progressiveGifts", 7), l = k(t, "dealBlock", 7), i = k(t, "otherProducts", 7), u = k(t, "selectedDealBarIndex", 7), g = k(t, "sellingPlan", 7), x = k(t, "onChange", 7), h = k(t, "onUnlock", 7), b = k(t, "onSubscribe", 7), f = Ot(), y = $n();
    let m = Ge(ut({}));
    const z = d(() => ((L) => {
      const { progressiveGifts: I, colors: N, fonts: Y } = L, oe = (I == null ? void 0 : I.inheritStyle) || !(I != null && I.style);
      return Sn({ "kaching-bundles-progressive-gifts-title-color": Ne(I.titleColor), "kaching-bundles-progressive-gifts-title-alignment": I.titleAlignment, "kaching-bundles-progressive-gifts-title-size": I.titleSize + "px", "kaching-bundles-progressive-gifts-title-weight": fr(I.titleStyle), "kaching-bundles-progressive-gifts-title-style": vr(I.titleStyle), "kaching-bundles-progressive-gifts-subtitle-color": Ne(I.subtitleColor), "kaching-bundles-progressive-gifts-subtitle-alignment": I.subtitleAlignment, "kaching-bundles-progressive-gifts-subtitle-size": I.subtitleSize + "px", "kaching-bundles-progressive-gifts-subtitle-weight": fr(I.subtitleStyle), "kaching-bundles-progressive-gifts-subtitle-style": vr(I.subtitleStyle), "kaching-bundles-progressive-gifts-image-size": oe ? void 0 : I.style.imageSize + "px", "kaching-bundles-progressive-gifts-border-radius": (oe ? L.cornerRadius : I.style.cornerRadius) + "px", "kaching-bundles-progressive-gifts-label-background-color": Ne(oe ? N.progressiveGiftsLabelBackground || N.labelBackground : I.style.labelBackgroundColor), "kaching-bundles-progressive-gifts-label-text-color": Ne(oe ? N.label : I.style.labelTextColor), "kaching-bundles-progressive-gifts-label-text-size": (oe ? Y.label.size : I.style.labelTextSize) + "px", "kaching-bundles-progressive-gifts-background-color": Ne(oe ? N.selectedBackground : I.style.backgroundColor), "kaching-bundles-progressive-gifts-border-color": Ne(oe ? N.border : I.style.borderColor), "kaching-bundles-progressive-gifts-text-color": Ne(oe ? N.title : I.style.textColor), "kaching-bundles-progressive-gifts-text-size": oe ? void 0 : I.style.textSize + "px", "kaching-bundles-progressive-gifts-locked-background-color": Ne(oe ? N.background : I.style.lockedBackgroundColor), "kaching-bundles-progressive-gifts-locked-border-color": Ne(oe ? { ...N.border, alpha: 0.3 * N.border.alpha } : I.style.lockedBorderColor), "kaching-bundles-progressive-gifts-locked-text-color": oe ? void 0 : Ne(I.style.lockedTextColor), "kaching-bundles-progressive-gifts-locked-text-size": oe ? void 0 : I.style.lockedTextSize + "px", "kaching-bundles-progressive-gifts-locked-icon-color": oe ? void 0 : Ne(I.style.lockedIconColor) });
    })(l()));
    function S() {
      const L = Object.entries(e(m)).map(([I, N]) => ({ id: I, variants: N.variants, product: N.product }));
      x()(L);
    }
    const $ = d(() => c().gifts.flatMap((L) => {
      const I = L.giftType === "product" && L.productGID ? i().find((Y) => Y.id === Xt(L.productGID)) : void 0;
      if (!r().preview && L.giftType === "product" && !(I != null && I.availableForSale)) return [];
      const N = I && !r().preview ? Fr(I) : I;
      return { gift: L, product: N };
    }));
    tt(() => {
      const L = new Set(c().gifts.map((N) => N.id)), I = Object.keys(e(m)).filter((N) => !L.has(N));
      if (I.length) {
        for (const N of I) delete e(m)[N];
        S();
      }
    });
    var E = { get progressiveGifts() {
      return c();
    }, set progressiveGifts(L) {
      c(L), _();
    }, get dealBlock() {
      return l();
    }, set dealBlock(L) {
      l(L), _();
    }, get otherProducts() {
      return i();
    }, set otherProducts(L) {
      i(L), _();
    }, get selectedDealBarIndex() {
      return u();
    }, set selectedDealBarIndex(L) {
      u(L), _();
    }, get sellingPlan() {
      return g();
    }, set sellingPlan(L) {
      g(L), _();
    }, get onChange() {
      return x();
    }, set onChange(L) {
      x(L), _();
    }, get onUnlock() {
      return h();
    }, set onUnlock(L) {
      h(L), _();
    }, get onSubscribe() {
      return b();
    }, set onSubscribe(L) {
      b(L), _();
    } }, q = $e(), W = _e(q), Q = (L) => {
      var I = ym(), N = P(I), Y = P(N), oe = (F) => {
        var O = mm();
        Ee(P(O), () => a()(c().title)), w(O), p(F, O);
      };
      T(Y, (F) => {
        c().title && F(oe);
      });
      var j = V(Y, 2), v = (F) => {
        var O = xm();
        Ee(P(O), () => a()(c().subtitle)), w(O), p(F, O);
      };
      T(j, (F) => {
        c().subtitle && F(v);
      }), w(N);
      var B = V(N, 2);
      let Z;
      Lt(B, 21, () => e($), ({ gift: F, product: O }) => F.id, (F, O) => {
        let ie = () => e(O).gift;
        Xg(F, { get progressiveGifts() {
          return c();
        }, get gift() {
          return ie();
        }, get product() {
          return e(O).product;
        }, get selectedDealBarIndex() {
          return u();
        }, get sellingPlan() {
          return g();
        }, onChange: (G) => (function(A, ce) {
          ce ? e(m)[A] = ce : delete e(m)[A], S();
        })(ie().id, G), onUnlock: () => h()(ie().unlockAtBar - 1), get onSubscribe() {
          return b();
        } });
      }), w(B), w(I), ke((F) => {
        Nt(I, e(z)), Z = Rt(B, 1, "kaching-bundles__progressive-gifts__gifts", null, Z, F);
      }, [() => ({ "kaching-bundles__progressive-gifts__gifts--vertical": c().layout === "vertical" })]), p(L, I);
    };
    T(W, (L) => {
      c().gifts.length > 0 && L(Q);
    }), p(n, q);
    var C = rt(E);
    return o(), C;
  }
  Ye(eh, { progressiveGifts: {}, dealBlock: {}, otherProducts: {}, selectedDealBarIndex: {}, sellingPlan: {}, onChange: {}, onUnlock: {}, onSubscribe: {} }, [], [], !0);
  var wm = M('<span class="kaching-bundles__bar-title"><!></span>'), Pm = M('<div class="kaching-bundles__bar-subtitle"><!></div>'), Sm = M('<div class="kaching-bundles__bar-price"><!></div>'), Bm = M('<div class="kaching-bundles__bar-full-price"><!></div>'), Cm = M('<span><!></span> <img class="kaching-bundles__checkbox-upsells__image"/> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!></div> <!></div></div> <div class="kaching-bundles__bar-pricing"><!> <!></div>', 1), Im = M('<div class="kaching-bundles__bar-variants kaching-bundles__bar-variants--visible"><!> <!></div>'), Mm = M('<div class="kaching-bundles__bar-variants kaching-bundles__bar-variants--visible"><!></div>'), zm = M('<!> <div class="kaching-bundles__bar-wrapper"><!> <!> <!> <!></div>', 1), $m = M("<div><!></div>");
  function th(n, t) {
    nt(t, !0);
    const r = () => De(y, "$config", o), a = () => De(b, "$formatPrice", o), s = () => De(ee, "$translate", o), [o, c] = _t(), l = k(t, "checkboxUpsell", 7), i = k(t, "product", 7), u = k(t, "dealBlock", 7), g = k(t, "dealSellingPlan", 7), x = k(t, "dealBarQuantity", 7), h = k(t, "onChange", 7), b = Bn(), f = jn(), y = $n();
    let m = Ge(!1), z = Ge(1), S = Ge(ut({})), $ = Ge(void 0);
    const E = d(() => {
      var ge;
      return (ge = l().preselected) != null && ge;
    }), q = d(() => {
      var ge;
      return e(m) || !((ge = l().showProductOptionsOnlyWhenSelected) == null || ge);
    });
    tt(() => {
      te(m, e(E), !0);
    }), tt(() => {
      l().matchQuantityWithDealBar && te(z, x(), !0);
    });
    const W = d(() => !!l().variantGIDs), Q = d(() => {
      var ge, U;
      return e(W) && i() ? i().variants.filter((X) => l().variantGIDs.some((se) => Xt(se) === X.id)) : (U = (ge = i()) == null ? void 0 : ge.variants) != null ? U : [];
    }), C = d(() => e(z) > 1 && e(Q).length > 1), L = d(() => (function(ge, U) {
      var X, se;
      const me = [ge.defaultVariantGID, ...(X = ge.variantGIDs) != null ? X : []];
      for (const ye of me) {
        if (!ye) continue;
        const ze = Xt(ye);
        if (U.some((Te) => Te.id === ze && Te.availableForSale)) return ze;
      }
      return (se = U.find((ye) => ye.availableForSale)) == null ? void 0 : se.id;
    })(l(), e(Q))), I = d(() => {
      if (e(L) === void 0) return [];
      const ge = [];
      for (let U = 0; U < e(z); U++) {
        const X = e(S)[U];
        X !== void 0 ? ge.push(X) : ge.push(e(L));
      }
      return ge;
    }), N = d(() => (function(ge, U) {
      if (!U) return [];
      const X = {};
      for (const se of ge) {
        const me = X[se];
        if (me) {
          me.quantity += 1;
          continue;
        }
        const ye = U.variants.find((ze) => ze.id === se);
        ye && (X[se] = { variant: ye, quantity: 1 });
      }
      return Object.values(X);
    })(e(I), i())), Y = d(() => {
      var ge;
      return (ge = e(N)[0]) == null ? void 0 : ge.variant;
    }), oe = d(() => {
      var ge;
      return (ge = l().subscriptionEnabled) == null || ge;
    }), j = d(() => {
      var ge;
      return (ge = l().subscriptionType) != null ? ge : "deal";
    }), v = d(() => e(oe) && e(j) === "always" && i() && e(Y) ? ql(i(), [e(Y)]) : []), B = d(() => e(v).find((ge) => ge.id === e($)) || e(v)[0]);
    tt(() => {
      var ge;
      e(v).some((U) => {
        var X;
        return U.id === ((X = g()) == null ? void 0 : X.id);
      }) && te($, (ge = g()) == null ? void 0 : ge.id, !0);
    });
    const Z = d(() => {
      if (i() && e(Y) && e(oe))
        return e(j) === "deal" ? g() ? dr(i(), e(Y), g()) : void 0 : e(B);
    }), F = d(() => u().priceRounding ? { perItem: u().showPricesPerItem, precision: u().priceRoundingPrecision, v2: r().featureFlags.price_rounding_v2 || !1 } : void 0);
    function O(ge) {
      return Ta({ discountType: l().discountType, discountValue: l().discountValue, discountQuantity: 1, variantQuantities: e(N), currencyRate: r().currencyRate, priceRounding: e(F), sellingPlan: ge, onAmountDiscountExceedsPrice: Or });
    }
    let ie = d(() => O(e(Z))), G = d(() => e(N).reduce((ge, { variant: U, quantity: X }) => ge + Math.max(U.price, U.compareAtPrice || 0) * X, 0));
    const A = d(() => i() && e(Y) ? dr(i(), e(Y), void 0) : void 0), ce = d(() => e(oe) && e(j) === "always" ? e(ie) : O(e(A))), ue = d(() => !i() || !e(Y) ? [] : ql(i(), [e(Y)]).map((ge) => {
      let U;
      return U = e(oe) ? e(j) === "always" ? e(B) : ge : e(A), { sellingPlanId: ge.id, discountedPrice: O(U) };
    })), H = d(() => Cn({ priceFormatter: a(), product: i(), totalFullPrice: e(G), totalDiscountedPrice: e(ie), quantity: e(z), legacySavedPercentage: r().featureFlags.legacy_saved_percentage || !1, unitQuantity: Er(e(N)), sellingPlan: e(Z) })), ee = Ot();
    let ve = d(() => e(H)(s()(l().title))), D = d(() => e(H)(s()(l().subtitle))), R = d(() => e(G) && e(G) > e(ie));
    const de = d(() => De(f, "$getMediaImageUrl", o)(l().mediaImageGID)), pe = d(() => ((ge, U) => {
      const X = Fs(ge);
      if (X.length > 0) return X.filter((me) => me.attachedTo.type === "checkboxUpsell" && me.attachedTo.upsellId === U.id);
      if (ge.badgesEnabled === !1) return [];
      const se = eg(U);
      return se ? [se] : [];
    })(u(), { id: l().id, badgeStyle: l().badgeStyle, badgeText: l().badgeText, badgeImageGID: l().badgeImageGID }).map((ge) => Ka(ge, s(), e(H)))), ne = d(() => Xa(e(pe)));
    function J() {
      te(m, !e(m));
    }
    function K(ge, U) {
      te(S, { ...e(S), [ge]: U }, !0);
    }
    tt(() => {
      if (i() && e(N).length > 0 && e(m)) {
        const ge = e(Z);
        sn(() => h()({ product: i(), variants: e(N), sellingPlan: ge, pricing: { discountedPrice: e(ie), fullPrice: e(G), discountedPriceWithoutSellingPlan: e(ce), discountedPricesForSellingPlans: e(ue) } }));
      } else sn(() => h()(void 0));
    });
    var ae = { get checkboxUpsell() {
      return l();
    }, set checkboxUpsell(ge) {
      l(ge), _();
    }, get product() {
      return i();
    }, set product(ge) {
      i(ge), _();
    }, get dealBlock() {
      return u();
    }, set dealBlock(ge) {
      u(ge), _();
    }, get dealSellingPlan() {
      return g();
    }, set dealSellingPlan(ge) {
      g(ge), _();
    }, get dealBarQuantity() {
      return x();
    }, set dealBarQuantity(ge) {
      x(ge), _();
    }, get onChange() {
      return h();
    }, set onChange(ge) {
      h(ge), _();
    } }, xe = $m();
    let fe;
    Ci(P(xe), { element: "div", get borderHost() {
      return e(ne);
    }, children: (ge, U) => {
      var X = zm(), se = _e(X);
      Lt(se, 17, () => e(pe), (qe) => qe.id, (qe, re) => {
        Va(qe, { get badge() {
          return e(re);
        }, blockLayout: "vertical" });
      });
      var me = V(se, 2), ye = P(me);
      an(ye, { element: "div", class: "kaching-bundles__bar-main", role: "checkbox", get "aria-checked"() {
        return e(m);
      }, onclick: J, children: (qe, re) => {
        var Ce = Cm(), Me = _e(Ce);
        let Oe;
        var Ue = P(Me), be = (kt) => {
          Ls(kt);
        };
        T(Ue, (kt) => {
          e(m) && kt(be);
        }), w(Me);
        var he = V(Me, 2), Ae = V(he, 2), Ke = P(Ae), Ze = P(Ke);
        it(P(Ze), () => e(ve), (kt) => {
          var zt = wm();
          Ee(P(zt), () => e(ve)), w(zt), p(kt, zt);
        }), w(Ze);
        var je = V(Ze, 2), lt = (kt) => {
          var zt = $e();
          it(_e(zt), () => e(D), (Vt) => {
            var jt = Pm();
            Ee(P(jt), () => e(D)), w(jt), p(Vt, jt);
          }), p(kt, zt);
        };
        T(je, (kt) => {
          e(D) && kt(lt);
        }), w(Ke), w(Ae);
        var Xe = V(Ae, 2), gt = P(Xe);
        it(gt, () => e(ie), (kt) => {
          var zt = Sm();
          Ee(P(zt), () => a()(e(ie))), w(zt), ke((Vt) => Ie(zt, "data-a11y-label", Vt), [() => s()("system.price")]), p(kt, zt);
        });
        var ft = V(gt, 2), Bt = (kt) => {
          var zt = $e();
          it(_e(zt), () => e(G), (Vt) => {
            var jt = Bm();
            Ee(P(jt), () => a()(e(G))), w(jt), ke((dn) => Ie(jt, "data-a11y-label", dn), [() => s()("system.original_price")]), p(Vt, jt);
          }), p(kt, zt);
        };
        T(ft, (kt) => {
          e(R) && kt(Bt);
        }), w(Xe), ke((kt) => {
          var zt, Vt, jt;
          Oe = Rt(Me, 1, "kaching-bundles__checkbox-upsells__checkbox", null, Oe, kt), Ie(he, "src", e(de) || ((zt = e(Y)) == null ? void 0 : zt.image) || ((Vt = i()) == null ? void 0 : Vt.image)), Ie(he, "alt", (jt = i()) == null ? void 0 : jt.title);
        }, [() => ({ "kaching-bundles__checkbox-upsells__checkbox--selected": e(m) })]), p(qe, Ce);
      }, $$slots: { default: !0 } });
      var ze = V(ye, 2), Te = (qe) => {
        var re = Im(), Ce = P(re);
        {
          let be = d(() => ({ ...i(), variants: e(Q) }));
          Aa(Ce, { get product() {
            return e(be);
          } });
        }
        var Me = V(Ce, 2), Oe = (be) => {
          var he = $e();
          Lt(_e(he), 17, () => ({ length: e(z) }), Yr, (Ae, Ke, Ze) => {
            {
              let je = d(() => ({ ...i(), variants: e(Q) })), lt = d(() => e(z) > 1 ? Ze + 1 : void 0);
              nr(Ae, { get product() {
                return e(je);
              }, get selectedVariantId() {
                return e(I)[Ze];
              }, get number() {
                return e(lt);
              }, onChange: (Xe) => K(Ze, Xe) });
            }
          }), p(be, he);
        }, Ue = (be) => {
          {
            let he = d(() => ({ ...i(), variants: e(Q) }));
            nr(be, { get product() {
              return e(he);
            }, get selectedVariantId() {
              return e(I)[0];
            }, onChange: (Ae) => K(0, Ae) });
          }
        };
        T(Me, (be) => {
          e(C) ? be(Oe) : be(Ue, !1);
        }), w(re), p(qe, re);
      };
      T(ze, (qe) => {
        e(q) && e(Q).length > 1 && e(I).length > 0 && qe(Te);
      });
      var Re = V(ze, 2), Ve = (qe) => {
        var re = Mm();
        ei(P(re), { get sellingPlans() {
          return e(v);
        }, get selectedSellingPlan() {
          return e(B);
        }, onChange: (Ce) => te($, Ce.id, !0) }), w(re), p(qe, re);
      };
      T(Re, (qe) => {
        e(q) && e(v).length > 1 && e(B) && qe(Ve);
      });
      var He = V(Re, 2), Je = (qe) => {
        Hl(qe, { get value() {
          return e(z);
        }, min: 1, onChange: (re) => te(z, re, !0) });
      };
      T(He, (qe) => {
        e(q) && l().quantitySelector && qe(Je);
      }), w(me), p(ge, X);
    }, $$slots: { default: !0 } }), w(xe), ke((ge) => fe = Rt(xe, 1, "kaching-bundles__checkbox-upsells__upsell kaching-bundles__bar", null, fe, ge), [() => {
      var ge;
      return { "kaching-bundles__bar--selected": e(m), "kaching-bundles__bar--disabled": r().preview && !((ge = i()) != null && ge.availableForSale) };
    }]), p(n, xe);
    var we = rt(ae);
    return c(), we;
  }
  Ye(th, { checkboxUpsell: {}, product: {}, dealBlock: {}, dealSellingPlan: {}, dealBarQuantity: {}, onChange: {} }, [], [], !0);
  var Dm = M('<div class="kaching-bundles__block-title"><!></div>'), Am = M('<div class="kaching-bundles__checkbox-upsells"><!> <div class="kaching-bundles__checkbox-upsells__upsells"></div></div>');
  function nh(n, t) {
    nt(t, !0);
    const [r, a] = _t(), s = k(t, "checkboxUpsells", 7), o = k(t, "dealBlock", 7), c = k(t, "otherProducts", 7), l = k(t, "complementaryProducts", 7), i = k(t, "dealSellingPlan", 7), u = k(t, "dealBarQuantity", 7), g = k(t, "onChange", 7), x = $n(), h = Ot(), b = d(() => s().title ? De(h, "$translate", r)(s().title) : "");
    let f = Ge(ut({}));
    const y = d(() => l().map(Fr)), m = Math.floor(1e3 * Math.random()), z = d(() => s().upsells.flatMap((C, L) => {
      if (C.productSource === "complementary") {
        const Y = e(y)[(L + m) % (e(y).length || 1)];
        return Y ? { upsell: C, product: Y } : [];
      }
      const I = C.productGID ? c().find((Y) => Y.id === Xt(C.productGID)) : void 0;
      if (!De(x, "$config", r).preview && !(I != null && I.availableForSale)) return [];
      const N = I && Fr(I);
      return { upsell: C, product: N };
    }));
    var S = { get checkboxUpsells() {
      return s();
    }, set checkboxUpsells(C) {
      s(C), _();
    }, get dealBlock() {
      return o();
    }, set dealBlock(C) {
      o(C), _();
    }, get otherProducts() {
      return c();
    }, set otherProducts(C) {
      c(C), _();
    }, get complementaryProducts() {
      return l();
    }, set complementaryProducts(C) {
      l(C), _();
    }, get dealSellingPlan() {
      return i();
    }, set dealSellingPlan(C) {
      i(C), _();
    }, get dealBarQuantity() {
      return u();
    }, set dealBarQuantity(C) {
      u(C), _();
    }, get onChange() {
      return g();
    }, set onChange(C) {
      g(C), _();
    } }, $ = Am(), E = P($), q = (C) => {
      var L = Dm();
      Ee(P(L), () => e(b)), w(L), p(C, L);
    };
    T(E, (C) => {
      e(b) && C(q);
    });
    var W = V(E, 2);
    Lt(W, 21, () => e(z), ({ upsell: C, product: L }) => C.id, (C, L) => {
      let I = () => e(L).upsell;
      th(C, { get checkboxUpsell() {
        return I();
      }, get product() {
        return e(L).product;
      }, get dealBlock() {
        return o();
      }, get dealSellingPlan() {
        return i();
      }, get dealBarQuantity() {
        return u();
      }, onChange: (N) => (function(Y, oe) {
        var j;
        oe ? e(f)[Y] = oe : delete e(f)[Y];
        const v = Object.entries(e(f)).flatMap(([G, A]) => A.variants.map(({ variant: ce, quantity: ue }) => ({ id: G, variant: ce, product: A.product, quantity: ue, sellingPlan: A.sellingPlan })));
        let B = 0, Z = 0, F = 0;
        const O = /* @__PURE__ */ new Map();
        for (const G of Object.values(e(f))) {
          B += G.pricing.discountedPrice, Z += G.pricing.fullPrice, F += G.pricing.discountedPriceWithoutSellingPlan;
          for (const A of G.pricing.discountedPricesForSellingPlans) O.set(A.sellingPlanId, ((j = O.get(A.sellingPlanId)) != null ? j : 0) + A.discountedPrice);
        }
        const ie = Array.from(O, ([G, A]) => ({ sellingPlanId: G, discountedPrice: A }));
        g()(v, { discountedPrice: B, fullPrice: Z, discountedPriceWithoutSellingPlan: F, discountedPricesForSellingPlans: ie });
      })(I().id, N) });
    }), w(W), w($), p(n, $);
    var Q = rt(S);
    return a(), Q;
  }
  Ye(nh, { checkboxUpsells: {}, dealBlock: {}, otherProducts: {}, complementaryProducts: {}, dealSellingPlan: {}, dealBarQuantity: {}, onChange: {} }, [], [], !0);
  var Tm = M('<div class="kaching-bundles__timer" role="timer"><div class="kaching-bundles__timer-title"><!></div></div>');
  function rh(n, t) {
    nt(t, !0);
    const [r, a] = _t(), s = k(t, "timer", 7), o = Ot(), c = d(() => ((q) => {
      const { textColor: W, backgroundColor: Q, titleAlignment: C, titleStyle: L, titleSize: I } = q;
      return Sn({ "kaching-bundles-timer-background-color": Ne(Q), "kaching-bundles-timer-text-color": Ne(W), "kaching-bundles-timer-title-alignment": C, "kaching-bundles-timer-title-font-weight": L ? fr(L) : null, "kaching-bundles-timer-title-font-style": L ? vr(L) : null, "kaching-bundles-timer-title-size": I ? I + "px" : null });
    })(s()));
    function l() {
      const q = new ac(), W = new ac(q);
      return W.setHours(24, 0, 0, 0), Math.floor((W.getTime() - q.getTime()) / 1e3);
    }
    function i() {
      if (!s().endTimestamp) return 0;
      const q = new ac();
      return Math.max(0, Math.floor((s().endTimestamp - q.getTime()) / 1e3));
    }
    function u() {
      return s().type === "midnight" ? l() : s().type === "custom" ? i() : 60 * s().minutes;
    }
    let g = Ge(ut(u())), x = d(() => s().type !== "custom" || e(g) > 0);
    tt(() => {
      te(g, u(), !0);
    }), tt(() => {
      const q = window.setInterval(() => {
        s().type === "midnight" ? te(g, l(), !0) : s().type === "custom" ? te(g, i(), !0) : te(g, e(g) <= 1 ? u() : e(g) - 1, !0);
      }, 1e3);
      return () => window.clearInterval(q);
    });
    const h = d(() => De(o, "$translate", r)(s().title)), b = d(() => (function(q) {
      const W = Math.floor(q / 86400), Q = Math.floor(q % 86400 / 3600), C = Math.floor(q % 3600 / 60), L = q % 60, I = (N) => N.toString().padStart(2, "0");
      return s().type === "custom" && W > 0 ? `${Intl.NumberFormat(navigator.language, { style: "unit", unit: "day", unitDisplay: "narrow" }).format(W)} ${I(Q)}:${I(C)}:${I(L)}` : Q > 0 ? `${I(Q)}:${I(C)}:${I(L)}` : `${I(C)}:${I(L)}`;
    })(e(g))), f = d(() => e(h).replace(/\{\{\s*\w+\s*\}\}/g, '<span class="kaching-bundles__timer-value" translate="no"></span>'));
    let y = Ge(void 0);
    tt(() => {
      !e(y) || !e(f) || e(y).querySelectorAll(".kaching-bundles__timer-value").forEach((q) => {
        q.textContent = ` ${e(b)} `;
      });
    });
    var m = { get timer() {
      return s();
    }, set timer(q) {
      s(q), _();
    } }, z = $e(), S = _e(z), $ = (q) => {
      var W = Tm(), Q = P(W);
      Ee(P(Q), () => e(f)), w(Q), Wi(Q, (C) => te(y, C), () => e(y)), w(W), ke(() => Nt(W, e(c))), p(q, W);
    };
    T(S, (q) => {
      e(x) && q($);
    }), p(n, z);
    var E = rt(m);
    return a(), E;
  }
  function ah(n, t) {
    nt(t, !0);
    const r = k(t, "dealBlockId", 7), a = k(t, "shopCustomStyles", 7), s = k(t, "customStyles", 7), o = d(() => {
      const g = [a(), s()].filter((x) => x == null ? void 0 : x.trim()).join(`
`);
      return g ? `
      <style id="kaching-bundles-custom-styles-${r()}">
        kaching-bundles-block[deal-block-id="${r()}"] {
          ${g}
        }
      </style>
    ` : "";
    });
    var c = { get dealBlockId() {
      return r();
    }, set dealBlockId(g) {
      r(g), _();
    }, get shopCustomStyles() {
      return a();
    }, set shopCustomStyles(g) {
      a(g), _();
    }, get customStyles() {
      return s();
    }, set customStyles(g) {
      s(g), _();
    } }, l = $e(), i = _e(l), u = (g) => {
      var x = $e();
      Ee(_e(x), () => e(o)), p(g, x);
    };
    return T(i, (g) => {
      e(o) && g(u);
    }), p(n, l), rt(c);
  }
  Ye(rh, { timer: {} }, [], [], !0), Ye(ah, { dealBlockId: {}, shopCustomStyles: {}, customStyles: {} }, [], [], !0);
  var yn = ((n) => (n.QuantityBreak = "quantity-break", n.Bxgy = "bxgy", n.Bundle = "bundle", n.MixAndMatch = "mix-and-match", n.Sku = "sku", n))(yn || {});
  function Vm({ dealBars: n, dealBar: t, hasSellingPlansAvailable: r, splitBxgy: a }) {
    return t.dealBarType === yn.Sku || t.dealBarType === yn.Bundle || t.dealBarType === yn.MixAndMatch || (function(s, o) {
      return (!o.dealBarType || o.dealBarType === yn.QuantityBreak || o.dealBarType === yn.Bxgy) && s.filter((c) => !c.dealBarType || c.dealBarType === yn.QuantityBreak || c.dealBarType === yn.Bxgy).filter((c) => lh(c) === lh(o) && c.id !== o.id).length > 0;
    })(n, t) || ih({ dealBar: t, hasSellingPlansAvailable: r, splitBxgy: a });
  }
  function ih({ dealBar: n, hasSellingPlansAvailable: t, splitBxgy: r }) {
    return n.dealBarType === yn.Bxgy && (t || r);
  }
  function lh(n) {
    switch (n.dealBarType) {
      case void 0:
      case yn.QuantityBreak:
        return Number(n.quantity);
      case yn.Bxgy:
        return Number(n.buyQuantity) + Number(n.getQuantity);
      case yn.Bundle:
        return n.bundleProducts[0].quantity;
      case yn.MixAndMatch:
      case yn.Sku:
        return 1;
    }
  }
  function qm(n, t = 4) {
    const r = (function(a) {
      let s = 2166136261;
      for (let o = 0; o < a.length; o++) s ^= a.charCodeAt(o), s = Math.imul(s, 16777619) >>> 0;
      return s >>> 0;
    })(n);
    return (function(a, s) {
      let o = "";
      for (let c = 0; c < s; c++) o = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"[a % 62] + o, a = Math.floor(a / 62);
      return o;
    })(r, t);
  }
  function sh(n) {
    var t, r, a, s, o, c, l, i;
    const { dealBlock: u, product: g, pageProductId: x = g.id, selectedDealBarId: h, selectedVariantQuantities: b, selectedBundleProducts: f, selectedCollectionBreaksProducts: y, selectedFreeGifts: m, selectedProgressiveGifts: z, selectedCheckboxUpsells: S, selectedUpsells: $, selectedPersonalisations: E, selectedSellingPlan: q, dealBarSellingPlan: W, nativeBundleProductIds: Q } = n, C = W != null ? W : q, L = m.filter((U) => !U.applyOnlyForSubscriptions || C), I = z.filter((U) => !U.applyOnlyForSubscriptions || C), N = (function(U) {
      var X;
      const { product: se, selectedVariantQuantities: me, selectedBundleProducts: ye, selectedCollectionBreaksProducts: ze, selectedFreeGifts: Te, selectedProgressiveGifts: Re, selectedCheckboxUpsells: Ve, selectedUpsells: He, selectedSellingPlan: Je, dealBarSellingPlan: qe, selectedDealBarId: re, dealBlock: Ce, bundleNonce: Me } = U, Oe = ye.length > 0 || ze.length > 0 || Te.length > 0 || Re.length > 0 || He.length > 0, Ue = Te.length > 0 || Re.length > 0 || He.length > 0, be = ((X = Ce.dealBars.find((Ke) => Ke.id === re)) == null ? void 0 : X.dealBarType) === "mix-and-match", he = Ue || be, Ae = JSON.stringify([Oe ? me.map(({ variant: Ke, quantity: Ze }) => ({ variantId: Ke.id, quantity: Ze })) : se.id, ye.map(({ id: Ke, variant: Ze, quantity: je }) => ({ id: Ke, variantId: Ze.id, quantity: je })), ze.map(({ variant: Ke, quantity: Ze }) => ({ variantId: Ke.id, quantity: Ze })), Te.map(({ id: Ke, variant: Ze, quantity: je }) => ({ id: Ke, variantId: Ze.id, quantity: je })), Re.map(({ id: Ke, variants: Ze }) => Ze.map((je) => ({ id: Ke, variantId: je.variant.id, quantity: je.quantity })).flat()).flat(), Ve.map(({ id: Ke, variant: Ze }) => ({ id: Ke, variantId: Ze.id })), He.map(({ id: Ke, variant: Ze, quantity: je }) => ({ id: Ke, variantId: Ze.id, quantity: je })), Je == null ? void 0 : Je.id, qe == null ? void 0 : qe.id, re, ...he ? [Me] : []]);
      return qm(Ae);
    })({ ...n, selectedFreeGifts: L, selectedProgressiveGifts: I }), Y = u.dealBars.find((U) => U.id === h), oe = (Y == null ? void 0 : Y.dealBarType) === yn.Bxgy, j = b.some(({ variant: U }) => U.sellingPlans.length > 0), v = (t = n.splitBxgy) != null && t, B = oe && ih({ dealBar: Y, hasSellingPlansAvailable: j, splitBxgy: v }), Z = u.dealBars.some((U) => (U.freeGifts || []).filter((X) => X.productGID).length > 0), F = !(!u.progressiveGiftsEnabled || !u.progressiveGifts) && u.progressiveGifts.gifts.some((U) => U.giftType === "product"), O = u.dealBars.some((U) => (U.upsells || []).length > 0), ie = u.nanoId || u.id, G = u.abTestVariantId, A = (r = u.abTestVariantLetter) != null ? r : u.abTestVariantNumber ? String.fromCharCode(64 + u.abTestVariantNumber) : void 0, ce = !!Y && Vm({ dealBars: u.dealBars, dealBar: Y, hasSellingPlansAvailable: j, splitBxgy: v }), ue = { deal: ie, pp: x, main: !0 };
    u.marketId && (ue.market = u.marketId), u.versionId && (ue.v = u.versionId), ce ? (ue.id = N, ue.bar = h) : (oe || L.length > 0 || I.length > 0 || S.length > 0 || $.length > 0 || y.length > 0 || E.length > 0 || Z || F || O) && (ue.id = N), !ue.bar && h && (ue.bid = h), G && (ue.abid = G), A && (ue.ab = A);
    const H = !h && ue.id === void 0, ee = { id: N, deal: ie, bar: h };
    u.versionId && (ee.v = u.versionId), G && (ee.abid = G), A && (ee.ab = A);
    const ve = (Y == null ? void 0 : Y.dealBarType) === yn.MixAndMatch ? Y.bundleProducts.length : void 0, D = n.reverNonReturnable ? { rever_non_returnable: "true" } : {}, R = [];
    let de = b, pe = [];
    if (B && y.length === 0) {
      const { buy: U, get: X } = ch(b, Y.getQuantity);
      de = U, pe = X;
    }
    for (const { variant: U, quantity: X } of de) {
      const se = { ...ue };
      ve && (se.mixAndMatchItems = ve);
      const me = dr(g, U, C);
      me != null && me.priceAdjustment && (!Y || oh(Y)) && (se.sellingPlan = { id: me.id, priceAdjustment: me.priceAdjustment });
      const ye = { id: U.id, quantity: X, properties: H ? {} : { __kaching_bundles: JSON.stringify(se) } };
      me && (ye.selling_plan = me.id), R.push(ye);
    }
    const ne = !n.disableNestedCartLines && de.length > 0 && !vc(g, Q) && (Y == null ? void 0 : Y.dealBarType) !== yn.MixAndMatch ? de[0].variant.id : void 0;
    for (const { variant: U, quantity: X } of pe) {
      const se = { ...ee, main: !0, bxgy: !0 }, me = dr(g, U, C);
      me != null && me.priceAdjustment && (Y == null ? void 0 : Y.dealBarType) === yn.Bxgy && Y.getDiscountType === "specific" && (se.sellingPlan = { id: me.id, priceAdjustment: me.priceAdjustment });
      const ye = { id: U.id, quantity: X, properties: { __kaching_bundles: JSON.stringify(se), ...D } };
      il(ye, ne, g, Q), me && (ye.selling_plan = me.id), R.push(ye);
    }
    for (const U of f) {
      const X = { ...ee, bundleProduct: U.id };
      ve && (X.mixAndMatchItems = ve);
      const se = dr(U.product, U.variant, C);
      se != null && se.priceAdjustment && (Y == null ? void 0 : Y.dealBarType) === yn.Bundle && ((a = Y == null ? void 0 : Y.bundleProducts.find((ye) => ye.id === U.id)) == null ? void 0 : a.discountType) === "specific" && (X.sellingPlan = { id: se.id, priceAdjustment: se.priceAdjustment });
      const me = { id: U.variant.id, quantity: U.quantity, properties: { __kaching_bundles: JSON.stringify(X) } };
      il(me, ne, U.product, Q), se && (me.selling_plan = se.id), R.push(me);
    }
    let J = y, K = [];
    if (B && y.length > 0) {
      const { buy: U, get: X } = ch(y, Y.getQuantity);
      J = U, K = X;
    }
    const ae = ((s = u.collectionBreaks) == null ? void 0 : s.visibility) === "deal-products";
    for (const U of J) {
      if (ae) {
        const ye = R.find((ze) => ze.id === U.variant.id);
        if (ye) {
          ye.quantity += U.quantity;
          continue;
        }
      }
      const X = { ...ee, collectionBreaksProduct: !0 };
      ce || delete X.bar;
      const se = dr(U.product, U.variant, C);
      se != null && se.priceAdjustment && Y && oh(Y) && (X.sellingPlan = { id: se.id, priceAdjustment: se.priceAdjustment });
      const me = { id: U.variant.id, quantity: U.quantity, properties: { __kaching_bundles: JSON.stringify(X) } };
      se && (me.selling_plan = se.id), R.push(me);
    }
    for (const U of K) {
      const X = { ...ee, collectionBreaksProduct: !0 };
      ce || delete X.bar, X.bxgy = !0;
      const se = dr(U.product, U.variant, C);
      se != null && se.priceAdjustment && (Y == null ? void 0 : Y.dealBarType) === yn.Bxgy && Y.getDiscountType === "specific" && (X.sellingPlan = { id: se.id, priceAdjustment: se.priceAdjustment });
      const me = { id: U.variant.id, quantity: U.quantity, properties: { __kaching_bundles: JSON.stringify(X), ...D } };
      se && (me.selling_plan = se.id), R.push(me);
    }
    for (const U of L) {
      const X = { ...ee, gift: U.id };
      delete X.bar;
      const se = { id: U.variant.id, quantity: U.quantity, properties: { __kaching_bundles: JSON.stringify(X), ...D } };
      il(se, ne, U.product, Q);
      const me = dr(U.product, U.variant, C);
      me && (se.selling_plan = me.id), R.push(se);
    }
    for (const U of I) {
      const X = { ...ee, gift: U.id };
      delete X.bar;
      for (const se of U.variants) {
        const me = { id: se.variant.id, quantity: se.quantity, properties: { __kaching_bundles: JSON.stringify(X), ...D } };
        il(me, ne, U.product, Q);
        const ye = dr(U.product, se.variant, C);
        ye && (me.selling_plan = ye.id), R.push(me);
      }
    }
    for (const U of S) {
      const X = { ...ee, checkboxUpsell: U.id };
      delete X.bar;
      const se = U.sellingPlan, me = (o = u.checkboxUpsells) == null ? void 0 : o.upsells.find((ze) => ze.id === U.id);
      se != null && se.priceAdjustment && (me == null ? void 0 : me.discountType) === "specific" && (X.sellingPlan = { id: se.id, priceAdjustment: se.priceAdjustment });
      const ye = { id: U.variant.id, quantity: U.quantity, properties: { __kaching_bundles: JSON.stringify(X) } };
      il(ye, ne, U.product, Q), se && (ye.selling_plan = se.id), R.push(ye);
    }
    for (const U of $) {
      const X = { ...ee, upsell: U.id };
      delete X.bar;
      const se = U.sellingPlan;
      se != null && se.priceAdjustment && ((l = (c = Y == null ? void 0 : Y.upsells) == null ? void 0 : c.find((ye) => ye.id === U.id)) == null ? void 0 : l.discountType) === "specific" && (X.sellingPlan = { id: se.id, priceAdjustment: se.priceAdjustment });
      const me = { id: U.variant.id, quantity: U.quantity, properties: { __kaching_bundles: JSON.stringify(X) } };
      il(me, ne, U.product, Q), se && (me.selling_plan = se.id), R.push(me);
    }
    const xe = [];
    for (const { variant: U, quantity: X } of de) for (let se = 0; se < X; se++) xe.push(U.id);
    for (const U of E) {
      const X = { ...ee, personalisation: U.id };
      delete X.bar;
      const se = { id: U.variantId, quantity: 1, properties: { __kaching_bundles: JSON.stringify(X), [U.valueLabel]: U.text } }, me = (i = U.parentVariantId) != null ? i : xe[U.productIndex];
      me && !n.disableNestedCartLines && (se.parent_id = me), R.push(se);
    }
    const fe = R.filter((U) => !U.parent_id), we = R.filter((U) => U.parent_id), ge = [...fe.reverse(), ...we];
    return !n.splitQuantityBreakItems || !Y || Y.dealBarType !== void 0 && Y.dealBarType !== yn.QuantityBreak || we.length > 0 || [g, ...f.map((U) => U.product), ...y.map((U) => U.product), ...L.map((U) => U.product), ...I.map((U) => U.product), ...S.map((U) => U.product), ...$.map((U) => U.product)].some((U) => vc(U, Q)) ? ge : ge.flatMap((U, X) => {
      if (!U.properties.__kaching_bundles) return [U];
      const se = JSON.parse(U.properties.__kaching_bundles);
      return Array.from({ length: U.quantity }, (me, ye) => ({ ...U, quantity: 1, properties: { ...U.properties, __kaching_bundles: JSON.stringify({ ...se, line: `${n.bundleNonce}:${X}:${ye}` }) } }));
    });
  }
  function vc(n, t) {
    return t.includes(n.id) || n.isNativeBundle === !0;
  }
  function il(n, t, r, a) {
    t && t !== n.id && (vc(r, a) || (n.parent_id = t));
  }
  function oh(n) {
    switch (n.dealBarType) {
      case void 0:
      case yn.QuantityBreak:
        return n.discountType === "specific";
      case yn.Bundle:
        return n.bundleProducts[0].discountType === "specific";
      case yn.Bxgy:
        return n.buyDiscountType === "specific";
      case yn.MixAndMatch:
        return n.discountType === "specific";
      case yn.Sku:
        return !1;
    }
  }
  function ch(n, t) {
    const r = [...n].sort((c, l) => c.variant.price - l.variant.price), a = [], s = [];
    let o = t;
    for (const c of r) {
      const l = Math.min(o, c.quantity), i = c.quantity - l;
      l > 0 && s.push({ ...c, quantity: l }), i > 0 && a.push({ ...c, quantity: i }), o -= l;
    }
    return { buy: a, get: s };
  }
  function Gm(n, t, r) {
    t()({ dealBarId: r().id, preselected: !1 });
  }
  var Om = M('<img class="kaching-bundles__bar-image" alt=""/>'), Fm = M('<div class="kaching-bundles__bar-radio"></div>'), Em = M('<span class="kaching-bundles__bar-title"><!></span>'), Lm = M('<span class="kaching-bundles__bar-label"><!></span>'), jm = M('<div class="kaching-bundles__bar-subtitle"><!></div>'), Rm = M('<div class="kaching-bundles__bar-full-price"><!></div>'), Nm = M('<!> <div class="kaching-bundles__bar-content"><div class="kaching-bundles__bar-content-left"><div class="kaching-bundles__bar-first-line"><!> <!></div> <div class="kaching-bundles__bar-second-line"><!> <!></div></div> <div class="kaching-bundles__bar-pricing"><!> <!></div></div>', 1), Qm = M('<div class="kaching-bundles__bar-selling-plan"><!></div>'), Wm = M('<div class="kaching-bundles__bar-variants"><!> <div class="kaching-bundles__bar-variant-selector-wrapper"><!> <!></div></div>'), Hm = M('<!> <div class="kaching-bundles__bar-wrapper"><!> <!> <!> <!> <!></div> <!> <!> <!> <!>', 1), Um = M('<div><input type="radio"/> <!> <!></div>');
  function uh(n, t) {
    nt(t, !0);
    const r = () => De(W, "$formatPrice", s), a = () => De(q, "$translate", s), [s, o] = _t();
    let c = k(t, "dealBlock", 7), l = k(t, "dealBar", 7), i = k(t, "otherProducts", 23, () => []), u = k(t, "complementaryProducts", 23, () => []), g = k(t, "selectedDealBarIndex", 7, null), x = k(t, "componentId", 7), h = k(t, "selected", 7, !1), b = k(t, "globalSellingPlan", 7, void 0), f = k(t, "selectedProgressiveGifts", 23, () => []), y = k(t, "onProgressiveGiftsChange", 7), m = k(t, "onDealBarSelect", 7), z = k(t, "onDealBarDeselect", 7), S = k(t, "onVariantsChange", 7), $ = k(t, "onPersonalisationsChange", 7), E = k(t, "personalisationInitialValues", 23, () => []);
    const q = Ot(), W = Bn(), Q = jn();
    let C = Ge(ut([])), L = Ge(ut([])), I = Ge(ut([])), N = !1;
    const Y = d(() => l().productGID ? i().find((he) => he.id === Xt(l().productGID)) : void 0), oe = d(() => {
      var he;
      return (he = l().variantGIDs) != null && he.length ? l().variantGIDs.map(Xt) : null;
    }), j = d(() => e(Y) ? e(oe) ? e(Y).variants.filter((he) => e(oe).includes(he.id)) : e(Y).variants : []), v = d(() => {
      return e(Y) ? { ...e(Y), variants: e(j), options: e(oe) ? (he = e(Y).options, Ae = e(j), he.map((Ke) => ({ ...Ke, optionValues: Ke.optionValues.filter((Ze) => Ae.some((je) => je.options[Ke.position - 1] === Ze.name)) }))) : e(Y).options } : void 0;
      var he, Ae;
    }), B = d(() => {
      var he, Ae, Ke;
      if (!l().productGID) return;
      const Ze = Xt(l().productGID);
      return (Ke = (Ae = (he = c().defaultVariantsV2) == null ? void 0 : he.find((je) => je.dealBarId === l().id && Xt(je.productGID) === Ze)) == null ? void 0 : Ae.variantGIDs) == null ? void 0 : Ke[0];
    });
    let Z = Ge(void 0);
    const F = d(() => (function(he, Ae, Ke) {
      var Ze;
      const je = Ke.find((Xe) => Xe.id === he), lt = Ae ? Ke.find((Xe) => Xe.id === Xt(Ae)) : void 0;
      return (Ze = je || lt || Ke[0]) == null ? void 0 : Ze.id;
    })(e(Z), e(B), e(j))), O = d(() => e(F) && e(Y) ? e(Y).variants.find((he) => he.id === e(F)) : void 0), ie = d(() => e(O) ? [{ variant: e(O), quantity: 1 }] : []);
    let G = Ge(void 0);
    const A = d(() => e(Y) && e(O) ? ql(e(Y), [e(O)]) : []), ce = d(() => {
      var he;
      return Gl(c(), l(), !!((he = e(Y)) != null && he.requiresSellingPlan)) ? void 0 : b();
    }), ue = d(() => {
      var he, Ae;
      return (l().sellingPlanEnabled || c().subscriptionsEnabled && ((he = c().subscriptions) == null ? void 0 : he.layout) === "link" && ((Ae = c().subscriptions) == null ? void 0 : Ae.subscribeByDefault)) && (!c().subscriptionsEnabled || !!e(ce));
    }), H = d(() => e(ue) ? Ho(l(), e(A), e(G)) : void 0), ee = d(() => {
      var he;
      return (he = e(H)) != null ? he : e(Y) && e(O) ? dr(e(Y), e(O), e(ce)) : void 0;
    }), ve = d(() => e(O) ? Ki(e(O), e(ee)) : 0), D = d(() => e(O) ? (function(he, Ae) {
      return he.useProductCompareAtPrice && Ae.compareAtPrice ? Math.max(Ae.price, Ae.compareAtPrice) : Ae.price;
    })(c(), e(O)) : 0), R = d(() => c().dealBars.findIndex((he) => he.id === l().id) + 1), de = d(() => El([...e(C), ...Ll(e(L)), ...Rl(c(), e(R), i(), e(ee), f(), h())])), pe = d(() => e(D) + e(de)), ne = d(() => e(pe) > e(ve)), J = d(() => !!c().hideFullPrice), K = d(() => jl(c(), l(), h(), e(I), { discountedPrice: e(ve), compareAtPrice: e(pe) })), ae = d(() => e(K).compareAtPrice > e(K).discountedPrice), xe = d(() => Cn({ priceFormatter: r(), product: e(Y), dealBar: l(), totalFullPrice: e(D), totalCompareAtPrice: e(pe), totalDiscountedPrice: e(ve), quantity: 1, unitQuantity: Er(e(ie)), sellingPlan: e(ee) })), fe = d(() => e(xe)(a()(l().title))), we = d(() => e(xe)(a()(l().subtitle))), ge = d(() => e(xe)(a()(l().label))), U = d(() => Ol(c(), l()).map((he) => Ka(he, a(), e(xe)))), X = d(() => Xa(e(U))), se = d(() => `${l().id}_${x()}`), me = d(() => De(Q, "$getMediaImageUrl", s)(l().mediaImageGID) || Nl), ye = $n(), ze = d(() => e(j).length > 1 && h()), Te = d(() => De(ye, "$config", s).featureFlags.variant_images && new Set(e(j).map((he) => he.image).filter((he) => he)).size > 1), Re = d(() => l().showAsSoldOutEnabled && l().showAsSoldOut ? Wl(l().showAsSoldOut) : "");
    function Ve(he) {
      h() && (he.preventDefault(), he.stopPropagation(), z()());
    }
    function He(he) {
      te(Z, he, !0);
    }
    tt(() => {
      !h() || !e(O) && e(Y) || (e(C), e(I), e(L), e(F), e(ee), e(de), sn(() => {
        N || (N = !0, m()({ dealBarId: l().id, preselected: !0 })), (function() {
          const he = e(ve) + e(I).reduce((Xe, gt) => Xe + gt.discountedPrice, 0), Ae = e(C).reduce((Xe, gt) => gt.showPrice ? Xe + gt.fullPrice : Xe, 0) + e(L).reduce((Xe, gt) => Xe + gt.fullPrice * gt.quantity, 0), Ke = e(pe) + e(I).reduce((Xe, gt) => Xe + gt.fullPrice, 0), Ze = e(O) ? e(O).price : 0, je = e(O) ? e(O).sellingPlans.map((Xe) => ({ sellingPlanId: Xe.id, discountedPrice: Xe.price })) : [], lt = { discountedPrice: he, fullPrice: Ke, giftValue: Ae, compareAtGiftValue: e(de), discountedPricePerItem: e(ve), fullPricePerItem: e(D), discountedPriceWithoutSellingPlan: Ze, discountedPricesForSellingPlans: je };
          S()({ variants: e(ie), freeGifts: [...e(C), ...e(L)], upsells: e(I), dealBarSellingPlan: e(H), pricing: lt, product: e(Y) });
        })();
      }));
    });
    var Je = { get dealBlock() {
      return c();
    }, set dealBlock(he) {
      c(he), _();
    }, get dealBar() {
      return l();
    }, set dealBar(he) {
      l(he), _();
    }, get otherProducts() {
      return i();
    }, set otherProducts(he = []) {
      i(he), _();
    }, get complementaryProducts() {
      return u();
    }, set complementaryProducts(he = []) {
      u(he), _();
    }, get selectedDealBarIndex() {
      return g();
    }, set selectedDealBarIndex(he = null) {
      g(he), _();
    }, get componentId() {
      return x();
    }, set componentId(he) {
      x(he), _();
    }, get selected() {
      return h();
    }, set selected(he = !1) {
      h(he), _();
    }, get globalSellingPlan() {
      return b();
    }, set globalSellingPlan(he = void 0) {
      b(he), _();
    }, get selectedProgressiveGifts() {
      return f();
    }, set selectedProgressiveGifts(he = []) {
      f(he), _();
    }, get onProgressiveGiftsChange() {
      return y();
    }, set onProgressiveGiftsChange(he) {
      y(he), _();
    }, get onDealBarSelect() {
      return m();
    }, set onDealBarSelect(he) {
      m(he), _();
    }, get onDealBarDeselect() {
      return z();
    }, set onDealBarDeselect(he) {
      z(he), _();
    }, get onVariantsChange() {
      return S();
    }, set onVariantsChange(he) {
      S(he), _();
    }, get onPersonalisationsChange() {
      return $();
    }, set onPersonalisationsChange(he) {
      $(he), _();
    }, get personalisationInitialValues() {
      return E();
    }, set personalisationInitialValues(he = []) {
      E(he), _();
    } }, qe = Um();
    let re;
    var Ce = P(qe);
    Da(Ce), Ce.__change = [Gm, m, l];
    var Me = V(Ce, 2);
    Ci(Me, { get for() {
      return e(se);
    }, get soldOut() {
      return l().showAsSoldOutEnabled;
    }, get borderHost() {
      return e(X);
    }, children: (he, Ae) => {
      var Ke = Hm(), Ze = _e(Ke);
      Lt(Ze, 17, () => e(U), (Le) => Le.id, (Le, ct) => {
        Va(Le, { get badge() {
          return e(ct);
        }, get blockLayout() {
          return c().blockLayout;
        } });
      });
      var je = V(Ze, 2), lt = P(je);
      an(lt, { element: "div", class: "kaching-bundles__bar-main", onclick: Ve, children: (Le, ct) => {
        var Ct = Nm(), It = _e(Ct), un = (ht) => {
          var Et = Om();
          ke(() => Ie(Et, "src", e(me))), p(ht, Et);
        }, en = (ht) => {
          p(ht, Fm());
        };
        T(It, (ht) => {
          l().mediaImageGID ? ht(un) : ht(en, !1);
        });
        var xt = V(It, 2), Be = P(xt), st = P(Be), dt = P(st);
        it(dt, () => e(fe), (ht) => {
          var Et = Em();
          Ee(P(Et), () => e(fe)), w(Et), p(ht, Et);
        });
        var mt = V(dt, 2), yt = (ht) => {
          var Et = $e();
          it(_e(Et), () => e(ge), (qt) => {
            var wt = Lm();
            Ee(P(wt), () => e(ge)), w(wt), p(qt, wt);
          }), p(ht, Et);
        };
        T(mt, (ht) => {
          e(ge) && ht(yt);
        }), w(st);
        var et = V(st, 2), Pt = P(et), Qt = (ht) => {
          var Et = $e();
          it(_e(Et), () => e(we), (qt) => {
            var wt = jm();
            Ee(P(wt), () => e(we)), w(wt), p(qt, wt);
          }), p(ht, Et);
        };
        T(Pt, (ht) => {
          e(we) && ht(Qt);
        });
        var $t = V(Pt, 2), bt = (ht) => {
          qa(ht, { get dealBlock() {
            return c();
          }, get variant() {
            return e(O);
          } });
        };
        T($t, (ht) => {
          e(ze) || ht(bt);
        }), w(et), w(Be);
        var tn = V(Be, 2), Wt = P(tn);
        it(Wt, () => c().showPricesPerItem ? e(ve) : e(K).discountedPrice, (ht) => {
          {
            let Et = d(() => c().showPricesPerItem ? e(ve) : e(K).discountedPrice);
            va(ht, { get amount() {
              return e(Et);
            }, get showPricesPerItem() {
              return c().showPricesPerItem;
            }, get unitLabel() {
              return c().unitLabel;
            } });
          }
        });
        var at = V(Wt, 2), Ft = (ht) => {
          var Et = $e();
          it(_e(Et), () => c().showPricesPerItem ? e(pe) : e(K).compareAtPrice, (qt) => {
            var wt = Rm();
            Ee(P(wt), () => r()(c().showPricesPerItem ? e(pe) : e(K).compareAtPrice)), w(wt), ke((Tn) => Ie(wt, "data-a11y-label", Tn), [() => a()("system.original_price")]), p(qt, wt);
          }), p(ht, Et);
        };
        T(at, (ht) => {
          (c().showPricesPerItem ? e(ne) : e(ae)) && !e(J) && ht(Ft);
        }), w(tn), w(xt), p(Le, Ct);
      }, $$slots: { default: !0 } });
      var Xe = V(lt, 2), gt = (Le) => {
        ti(Le, { get highlights() {
          return l().highlights;
        }, get isSelected() {
          return h();
        }, get replaceLiquid() {
          return e(xe);
        } });
      };
      T(Xe, (Le) => {
        l().highlights && Le(gt);
      });
      var ft = V(Xe, 2), Bt = (Le) => {
        var ct = Qm(), Ct = P(ct);
        {
          let It = d(() => e(H) || e(A)[0]);
          ei(Ct, { get sellingPlans() {
            return e(A);
          }, get selectedSellingPlan() {
            return e(It);
          }, onChange: (un) => {
            te(G, un, !0);
          } });
        }
        w(ct), p(Le, ct);
      };
      T(ft, (Le) => {
        h() && e(ue) && !l().sellingPlanGid && e(A).length > 1 && Le(Bt);
      });
      var kt = V(ft, 2), zt = (Le) => {
        var ct = Wm(), Ct = P(ct);
        Aa(Ct, { get product() {
          return e(v);
        } });
        var It = V(Ct, 2), un = P(It);
        {
          let en = d(() => e(F) || 0);
          nr(un, { get product() {
            return e(v);
          }, get selectedVariantId() {
            return e(en);
          }, get showImage() {
            return e(Te);
          }, onChange: He });
        }
        qa(V(un, 2), { get dealBlock() {
          return c();
        }, get variant() {
          return e(O);
        } }), w(It), w(ct), p(Le, ct);
      };
      T(kt, (Le) => {
        e(ze) && e(v) && Le(zt);
      });
      var Vt = V(kt, 2), jt = (Le) => {
        {
          let ct = d(() => [e(F)]);
          Mi(Le, { get productPersonalisation() {
            return l().productPersonalisation;
          }, get product() {
            return e(Y);
          }, get selectedVariantIds() {
            return e(ct);
          }, quantity: 1, get addPersonalisationModal() {
            return c().addPersonalisationModal;
          }, get onPersonalisationsChange() {
            return $();
          }, get initialValues() {
            return E();
          } });
        }
      };
      T(Vt, (Le) => {
        h() && l().productPersonalisation && e(Y) && e(F) && (c().blockLayout === "vertical" || c().blockLayout === "plain") && Le(jt);
      }), w(je);
      var dn = V(je, 2);
      {
        let Le = d(() => l().upsells || []);
        tl(dn, { get dealBlock() {
          return c();
        }, get dealBarId() {
          return l().id;
        }, get upsells() {
          return e(Le);
        }, get otherProducts() {
          return i();
        }, get complementaryProducts() {
          return u();
        }, get dealBarSelected() {
          return h();
        }, get dealSellingPlan() {
          return e(ee);
        }, onChange: (ct) => {
          te(I, ct, !0);
        } });
      }
      var bn = V(dn, 2);
      al(bn, { get selectedDealBarIndex() {
        return g();
      }, get onChange() {
        return y();
      }, get dealBlock() {
        return c();
      }, get dealBar() {
        return l();
      }, get selected() {
        return h();
      }, get otherProducts() {
        return i();
      }, get sellingPlan() {
        return e(ee);
      }, get progressiveGifts() {
        return c().progressiveGifts;
      } });
      var In = V(bn, 2);
      {
        let Le = d(() => l().freeGifts || []);
        el(In, { get dealBlock() {
          return c();
        }, get freeGifts() {
          return e(Le);
        }, get freeGiftsSummary() {
          return l().freeGiftsSummary;
        }, get otherProducts() {
          return i();
        }, get dealBarSelected() {
          return h();
        }, get sellingPlan() {
          return e(ee);
        }, onChange: (ct) => {
          te(C, ct, !0);
        } });
      }
      var Se = V(In, 2);
      {
        let Le = d(() => l().multipleGiftsSelectors || []);
        rl(Se, { get dealBlock() {
          return c();
        }, get multipleGiftsSelectors() {
          return e(Le);
        }, get sellingPlan() {
          return e(ee);
        }, get otherProducts() {
          return i();
        }, onChange: (ct) => {
          te(L, ct, !0);
        } });
      }
      p(he, Ke);
    }, $$slots: { default: !0 } });
    var Oe = V(Me, 2), Ue = (he) => {
      nl(he, { get showAsSoldOut() {
        return l().showAsSoldOut;
      }, get replaceLiquid() {
        return e(xe);
      } });
    };
    T(Oe, (he) => {
      l().showAsSoldOutEnabled && l().showAsSoldOut && he(Ue);
    }), w(qe), ke((he) => {
      var Ae;
      re = Rt(qe, 1, "kaching-bundles__bar", null, re, he), Ie(qe, "data-deal-bar-id", l().id), Nt(qe, e(Re)), Ie(Ce, "name", `kaching-bundles-deal-${(Ae = x()) != null ? Ae : ""}`), ki(Ce, l().id), Ie(Ce, "id", e(se)), zl(Ce, h()), Ce.disabled = l().showAsSoldOutEnabled;
    }, [() => ({ "kaching-bundles__bar--selected": h() })]), p(n, qe);
    var be = rt(Je);
    return o(), be;
  }
  Wn(["change"]), Ye(uh, { dealBlock: {}, dealBar: {}, otherProducts: {}, complementaryProducts: {}, selectedDealBarIndex: {}, componentId: {}, selected: {}, globalSellingPlan: {}, selectedProgressiveGifts: {}, onProgressiveGiftsChange: {}, onDealBarSelect: {}, onDealBarDeselect: {}, onVariantsChange: {}, onPersonalisationsChange: {}, personalisationInitialValues: {} }, [], [], !0);
  var Zm = M('<div class="kaching-bundles__collection-breaks-alert"><svg class="kaching-bundles__collection-breaks-alert__icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.00065 5.33325V7.99992M8.00065 10.6666H8.00732M14.6673 7.99992C14.6673 11.6818 11.6825 14.6666 8.00065 14.6666C4.31875 14.6666 1.33398 11.6818 1.33398 7.99992C1.33398 4.31802 4.31875 1.33325 8.00065 1.33325C11.6825 1.33325 14.6673 4.31802 14.6673 7.99992Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg> </div>');
  function dh(n, t) {
    nt(t, !0);
    const r = () => De(u, "$config", a), [a, s] = _t();
    let o = k(t, "alertText", 7), c = k(t, "enabled", 7), l = k(t, "hasItemsToSelect", 7);
    const i = Ot(), u = $n(), g = Bi(), x = d(() => r().preview && r().previewAlerts || De(g, "$requireSelectionError", a)), h = d(() => e(x) && c() && o() && l());
    var b = { get alertText() {
      return o();
    }, set alertText(S) {
      o(S), _();
    }, get enabled() {
      return c();
    }, set enabled(S) {
      c(S), _();
    }, get hasItemsToSelect() {
      return l();
    }, set hasItemsToSelect(S) {
      l(S), _();
    } }, f = $e(), y = _e(f), m = (S) => {
      var $ = Zm(), E = V(P($));
      w($), ke((q) => pt(E, ` ${q != null ? q : ""}`), [() => De(i, "$translate", a)(o())]), p(S, $);
    };
    T(y, (S) => {
      e(h) && o() && S(m);
    }), p(n, f);
    var z = rt(b);
    return s(), z;
  }
  Ye(dh, { alertText: {}, enabled: {}, hasItemsToSelect: {} }, [], [], !0);
  var Jm = M('<span class="kaching-bundles-savings-summary__icon"><img alt=""/></span>'), Ym = M('<span class="kaching-bundles-savings-summary__icon"><!></span>'), Km = M('<div class="kaching-bundles-savings-summary"><!> <span class="kaching-bundles-savings-summary__title"><!></span></div>');
  function gh(n, t) {
    nt(t, !0);
    const [r, a] = _t(), s = k(t, "savingsSummary", 7), o = k(t, "totalFullPrice", 7), c = k(t, "totalDiscountedPrice", 7), l = k(t, "quantity", 7), i = k(t, "product", 7), u = k(t, "sellingPlan", 7), g = Bn(), x = Ot(), h = jn(), b = d(() => ((N) => Sn({ "kaching-bundles-savings-summary-background-color": Ne(N.backgroundColor), "kaching-bundles-savings-summary-text-color": Ne(N.textColor), "kaching-bundles-savings-summary-value-color": Ne(N.valueColor), "kaching-bundles-savings-summary-icon-color": Ne(N.iconColor), "kaching-bundles-savings-summary-border-color": Ne(N.borderColor), "kaching-bundles-savings-summary-alignment": { start: "flex-start", center: "center", end: "flex-end" }[N.titleAlignment], "kaching-bundles-savings-summary-border-width": N.borderWidth + "px", "kaching-bundles-savings-summary-border-radius": N.borderRadius + "px", "kaching-bundles-savings-summary-title-font-size": N.titleFont.size + "px", "kaching-bundles-savings-summary-title-font-style": vr(N.titleFont.style), "kaching-bundles-savings-summary-title-font-weight": fr(N.titleFont.style) }))(s())), f = d(() => s().iconType), y = d(() => Dg[e(f)]), m = d(() => e(f) === "custom" ? De(h, "$getMediaImageUrl", r)(s().customIconGID) : void 0), z = d(() => Cn({ priceFormatter: De(g, "$formatPrice", r), product: i(), totalFullPrice: o(), totalDiscountedPrice: c(), quantity: l(), unitQuantity: null, sellingPlan: u() })), S = d(() => ((N) => N.replace(Ld, '<span class="kaching-bundles-savings-summary__value">$&</span>'))(De(x, "$translate", r)(s().title))), $ = d(() => e(z)(e(S)));
    var E = { get savingsSummary() {
      return s();
    }, set savingsSummary(N) {
      s(N), _();
    }, get totalFullPrice() {
      return o();
    }, set totalFullPrice(N) {
      o(N), _();
    }, get totalDiscountedPrice() {
      return c();
    }, set totalDiscountedPrice(N) {
      c(N), _();
    }, get quantity() {
      return l();
    }, set quantity(N) {
      l(N), _();
    }, get product() {
      return i();
    }, set product(N) {
      i(N), _();
    }, get sellingPlan() {
      return u();
    }, set sellingPlan(N) {
      u(N), _();
    } }, q = Km(), W = P(q), Q = (N) => {
      var Y = Jm(), oe = P(Y);
      w(Y), ke(() => Ie(oe, "src", e(m))), p(N, Y);
    }, C = (N) => {
      var Y = $e(), oe = _e(Y), j = (v) => {
        var B = Ym();
        Vu(P(B), () => e(y), (Z, F) => {
          F(Z, {});
        }), w(B), p(v, B);
      };
      T(oe, (v) => {
        e(y) && v(j);
      }, !0), p(N, Y);
    };
    T(W, (N) => {
      e(f) === "custom" && e(m) ? N(Q) : N(C, !1);
    });
    var L = V(W, 2);
    Ee(P(L), () => e($)), w(L), w(q), ke(() => Nt(q, e(b))), p(n, q);
    var I = rt(E);
    return a(), I;
  }
  Ye(gh, { savingsSummary: {}, totalFullPrice: {}, totalDiscountedPrice: {}, quantity: {}, product: {}, sellingPlan: {} }, [], [], !0);
  var Xm = M('<div class="kaching-bundles__block-title"><!></div>'), e1 = M("<!> <!>", 1), t1 = M('<div class="kaching-bundles__out-of-stock"><!></div>'), n1 = M('<div class="kaching-bundles"><div><!> <!> <div><!> <!> <!> <!></div> <!> <!> <!> <!> <!> <!> <!></div></div> <!>', 1);
  function hh(n, t) {
    var r, a, s, o, c, l;
    nt(t, !0);
    const i = () => De(G, "$formatPrice", h), u = () => De(ve, "$selectedDealBarStore", h), g = () => De(ce, "$translate", h), x = () => De(D, "$reportedPersonalisationRule", h), [h, b] = _t();
    let f = k(t, "component", 7), y = k(t, "config", 7), m = k(t, "translations", 23, () => ({})), z = k(t, "dealBlock", 7), S = k(t, "product", 7), $ = k(t, "currentVariantId", 7), E = k(t, "currentVariantSource", 7, void 0), q = k(t, "sellingPlanId", 15), W = k(t, "selectedDealBarId", 15), Q = k(t, "quantity", 15), C = k(t, "mediaImages", 23, () => []), L = k(t, "otherProducts", 23, () => []), I = k(t, "collectionBreaksProducts", 23, () => []), N = k(t, "complementaryProducts", 23, () => []), Y = k(t, "nativeBundleProductIds", 23, () => []), oe = k(t, "compact", 7, !1), j = k(t, "variantBadges", 23, () => []);
    const v = d(() => Sr(z(), y().brandColors)), B = d(() => e(v).hideUnavailableOptions ? Fr(S()) : S()), Z = d(() => e(v).hideUnavailableOptions ? L().map(Fr) : L()), F = d(() => e(v).hideUnavailableOptions ? N().map(Fr) : N()), O = d(() => e(v).hideUnavailableOptions ? I().map(Fr) : I()), { setConfig: ie } = mi(y()), { formatPrice: G, setMoneyFormat: A } = Yi(y().moneyFormat, (r = e(v)) == null ? void 0 : r.showPricesWithoutDecimals), { translate: ce, setTranslations: ue } = Si(m()), { setMediaImages: H } = Vl(C()), ee = Os(), ve = (() => {
      const le = Kr(null);
      return Ma(Hg, le), le;
    })(), { reportedRule: D, failing: R } = Gs(), { setVariantBadges: de } = _g(j()), { setSwatchSettings: pe } = Dl({ swatchOptions: ((a = e(v)) == null ? void 0 : a.swatchOptions) || [], swatchSize: (s = e(v)) == null ? void 0 : s.swatchSize, swatchShape: (o = e(v)) == null ? void 0 : o.swatchShape, showSelectedSwatchName: (l = (c = e(v)) == null ? void 0 : c.showSelectedSwatchName) != null && l, pillStyle: ba(e(v)) });
    let ne = Ge(ut(Math.random()));
    function J() {
      te(ne, Math.random(), !0);
    }
    function K() {
      const le = e(Ce).enabled && !e(Ce).satisfied;
      return { dealBlock: e(v), product: e(st), pageProductId: S().id, selectedDealBarId: W(), selectedVariantQuantities: e(ge), selectedBundleProducts: e(U), selectedCollectionBreaksProducts: e(X), selectedFreeGifts: e(se), selectedProgressiveGifts: le ? [] : e(bt), selectedCheckboxUpsells: le ? [] : e(ye), selectedUpsells: e(ze), selectedPersonalisations: le ? [] : e(Re), selectedSellingPlan: e(Qt), dealBarSellingPlan: e(He), nativeBundleProductIds: Y(), bundleNonce: e(ne), splitBxgy: y().featureFlags.split_bxgy_items, disableNestedCartLines: y().featureFlags.disable_nested_cart_lines, reverNonReturnable: y().featureFlags.rever_non_returnable, splitQuantityBreakItems: y().featureFlags.split_quantity_break_items };
    }
    function ae() {
      return sh(K());
    }
    function xe() {
      const { requiresItemSelection: le, allItemsSelected: Fe, alertText: ot } = e(ln);
      return le && !Fe ? (ee.set(!0), { valid: !1, message: ot ? g()(ot) : null, rule: ot === Xo ? "personalisation" : "selection" }) : (ee.set(!1), { valid: !0, message: null });
    }
    Za(() => {
      Br(f(), "kaching-bundles-block-loaded", { component: f() }, !1);
    }), tt(() => {
      ie(y());
    }), tt(() => {
      A(y().moneyFormat, !!e(v).showPricesWithoutDecimals);
    }), tt(() => {
      ue(m());
    }), tt(() => {
      H(C());
    }), tt(() => {
      de(j());
    }), tt(() => {
      var le;
      pe({ swatchOptions: e(v).swatchOptions || [], swatchSize: e(v).swatchSize, swatchShape: e(v).swatchShape, showSelectedSwatchName: (le = e(v).showSelectedSwatchName) != null && le, pillStyle: ba(e(v)) });
    });
    let fe = 0;
    tt(() => {
      fe === 0 && Y().length > 0 && Be({ pricing: e(Me) }), fe = Y().length;
    });
    let we = Math.random().toString(16).slice(2), ge = Ge(ut([])), U = Ge(ut([])), X = Ge(ut([])), se = Ge(ut([])), me = Ge(ut([])), ye = Ge(ut([])), ze = Ge(ut([])), Te = Ge(ut([])), Re = Ge(ut([])), Ve = new lc(), He = Ge(void 0), Je = Ge(ut({ discountedPrice: 0, fullPrice: 0, discountedPriceWithoutSellingPlan: 0, discountedPricesForSellingPlans: [] })), qe = Ge(void 0), re = Ge(!1), Ce = Ge(ut(fa)), Me = Ge(ut({ discountedPrice: 0, fullPrice: 0, giftValue: 0, compareAtGiftValue: 0, discountedPricePerItem: 0, fullPricePerItem: 0, discountedPriceWithoutSellingPlan: 0, discountedPricesForSellingPlans: [] }));
    tt(() => {
      $() && !W() && (e(mt), sn(() => {
        (function() {
          te(Ce, fa, !0);
          const le = S().variants.find((Qe) => Qe.id === $());
          if (!le) return;
          te(ge, [{ variant: le, quantity: 1 }], !0);
          let Fe = le.price;
          if (e(mt)) {
            const Qe = le.sellingPlans.find((We) => We.id === e(mt).id);
            Qe && (Fe = Qe.price);
          }
          const ot = le.compareAtPrice && le.compareAtPrice > le.price ? le.compareAtPrice : le.price, At = S().sellingPlans.map((Qe) => ({ sellingPlanId: Qe.id, discountedPrice: Ki(le, Qe) }));
          te(Me, { discountedPrice: Fe, fullPrice: ot, giftValue: 0, compareAtGiftValue: 0, discountedPricePerItem: Fe, fullPricePerItem: ot, discountedPriceWithoutSellingPlan: le.price, discountedPricesForSellingPlans: At }, !0), Be({ pricing: e(Me) });
        })();
      }));
    });
    let Oe = d(() => Sd(e(v))), Ue = d(() => g()(e(v).blockTitle));
    const be = d(() => e(et) ? Cn({ priceFormatter: i(), product: e(B), selectedVariants: e(ge), totalFullPrice: e(Me).fullPrice, totalDiscountedPrice: e(Me).discountedPrice, quantity: Q() || Xe(e(et)), dealBar: e(et), legacySavedPercentage: y().featureFlags.legacy_saved_percentage || !1, unitQuantity: null, sellingPlan: e(Qt) }) : ub), he = d(() => ((le) => ef(le, "block"))(e(v)).map((le) => Ka(le, g(), e(be)))), Ae = d(() => Xa(e(he))), Ke = d(() => {
      var le;
      const Fe = e(he).find((ot) => ot.badgeType === "border" && (ot.position === "left" || ot.position === "right"));
      if ((le = Fe == null ? void 0 : Fe.colors) != null && le.background) return Ne({ ...Fe.colors.background, alpha: 0.15 });
    }), Ze = e(v).preselectedDealBarId ? e(v).dealBars.find((le) => le.id === e(v).preselectedDealBarId) : void 0;
    Ze != null && Ze.hideBehindScratchOff && e(v).scratchOffEnabled && (y().preview ? y().previewScratchOff : S().availableForSale) || W(W() || e(v).preselectedDealBarId || void 0);
    const je = new dg();
    function lt(le) {
      return !le.dealBarType || le.dealBarType === rn.QuantityBreak || le.dealBarType === rn.Bxgy;
    }
    function Xe(le) {
      switch (le.dealBarType) {
        case void 0:
        case rn.QuantityBreak:
          return Number(le.quantity);
        case rn.Bxgy:
          return Number(le.buyQuantity) + Number(le.getQuantity);
        case rn.Bundle:
          return le.bundleProducts[0].quantity;
        case rn.MixAndMatch:
        case rn.Sku:
          return 1;
      }
    }
    function gt(le) {
      var Fe, ot;
      W() !== le && (W() && Ve.set(W(), e(Re)), te(Re, (Fe = Ve.get(le)) != null ? Fe : [], !0), ((ot = e(v).progressiveGifts) == null ? void 0 : ot.layout) === "deal-bar" && te(me, [], !0)), W(le);
    }
    function ft(le) {
      const { dealBarId: Fe, dealBarQuantity: ot, preselected: At } = le;
      gt(Fe), ee.set(!1), te(Ce, fa, !0), D.set(fa), y().keepQuantityInput && ot && Q(ot), Br(f(), "deal-bar-selected", { dealBarId: Fe, preselected: At });
    }
    function Bt(le) {
      const Fe = e(v).dealBars[le];
      Fe && gt(Fe.id);
    }
    function kt() {
      y().ignoreDeselect || e(v).dealBars.find((le) => !(le.dealBarType && le.dealBarType !== rn.QuantityBreak || Xe(le) !== 1 || (function(Fe) {
        return fn(Fe) && (!y().preview || !!y().previewScratchOff) && !je.has(Fe.id);
      })(le))) || (W(void 0), te(se, [], !0), te(me, [], !0), te(ze, [], !0), te(U, [], !0), te(X, [], !0), te(Te, [], !0), te(Re, [], !0), Ve.clear(), te(He, void 0), ee.set(!1), te(Ce, fa, !0), D.set(fa), Br(f(), "deal-bar-selected", { dealBarId: null, preselected: !1 }));
    }
    function zt(le) {
      return Gl(e(v), le, S().requiresSellingPlan) ? void 0 : e(yt);
    }
    function Vt(le) {
      const { variantId: Fe } = le;
      Br(f(), "variant-selected", { variantId: Fe });
    }
    function jt(le) {
      const { bundleProducts: Fe, freeGifts: ot, upsells: At, pricing: Qe, validation: We } = le;
      te(Ce, Ko(We, "system.select_variant_alert"), !0);
      const Jt = We.requiresItemSelection && !We.allItemsSelected, Gn = Fe[0].variantSelectionPending ? [] : [{ variant: Fe[0].variant, quantity: Fe[0].quantity }];
      te(ge, Gn, !0), te(U, Fe.slice(1).filter(($r) => !$r.variantSelectionPending), !0), te(se, Jt ? [] : ot, !0), te(ze, Jt ? [] : At, !0), te(X, [], !0), te(Te, [], !0), te(He, void 0), te(qe, void 0), te(Me, Qe, !0), te(re, xt(e(ge)), !0), Be({ pricing: Qe });
    }
    function dn(le) {
      var Fe, ot;
      const { variants: At, freeGifts: Qe, upsells: We, pricing: Jt, validation: Gn } = le;
      te(Ce, Ko(Gn, ((ot = (Fe = e(v).collectionBreaks) == null ? void 0 : Fe.requireItemSelectionAlert) == null ? void 0 : ot.text) || null), !0), te(Te, le.personalisationItems, !0);
      const $r = [{ variant: At[0].variant, quantity: At[0].quantity }], An = At.slice(1);
      te(ge, $r, !0), te(se, Qe, !0), te(ze, We, !0), te(U, [], !0), te(X, An, !0), te(He, le.dealBarSellingPlan, !0), te(qe, void 0), te(Me, Jt, !0), te(re, xt(e(ge)), !0), Be({ pricing: Jt });
    }
    function bn(le) {
      const { variants: Fe, freeGifts: ot, upsells: At, pricing: Qe, validation: We } = le;
      te(Ce, Ko(We, "system.select_variant_alert"), !0);
      const Jt = We.requiresItemSelection && !We.allItemsSelected;
      te(ge, Fe, !0), te(se, Jt ? [] : ot, !0), te(ze, Jt ? [] : At, !0), te(U, [], !0), te(X, [], !0), te(Te, [], !0), te(He, le.dealBarSellingPlan, !0), te(qe, void 0), te(Me, Qe, !0), te(re, xt(e(ge)), !0), Be({ pricing: Qe });
    }
    function In(le) {
      var Fe;
      const { variants: ot, freeGifts: At, upsells: Qe, pricing: We, product: Jt } = le;
      te(Ce, fa, !0), te(ge, ot, !0), te(se, At, !0), te(ze, Qe, !0), te(U, [], !0), te(X, [], !0), te(Te, [], !0), te(He, le.dealBarSellingPlan, !0), ((Fe = e(qe)) == null ? void 0 : Fe.id) !== (Jt == null ? void 0 : Jt.id) && te(qe, Jt, !0), te(Me, We, !0), te(re, xt(e(ge)), !0), Be({ pricing: We });
    }
    function Se(le) {
      q(le == null ? void 0 : le.id);
    }
    tt(() => {
      Q() && e(v) && sn(() => {
        if (!W()) return;
        const le = e(v).dealBars.find((Fe) => Fe.id === W());
        le && lt(le) && Xe(le) !== Q() && (function(Fe, ot) {
          if (!W()) return;
          const At = Fe.dealBars.slice().sort((We, Jt) => Xe(We) - Xe(Jt));
          let Qe = At[0];
          for (const We of At) if (lt(We)) {
            if (Xe(We) > ot) break;
            Qe = We;
          }
          Qe.id !== W() && (gt(Qe.id), Br(f(), "deal-bar-selected", { dealBarId: Qe.id, preselected: !1 }));
        })(e(v), Q());
      });
    });
    let Le = Ge(void 0);
    function ct() {
      if (!e(Et) || e(dt).length === 0) return;
      const le = e(dt).find((Fe) => Fe.id === e(Le));
      Se(le != null ? le : e(dt)[0]);
    }
    function Ct(le) {
      xe().valid && (y().featureFlags.split_quantity_break_items && J(), Br(f(), "add-to-cart-requested", { items: sh({ ...K(), selectedSellingPlan: le, dealBarSellingPlan: void 0 }) }));
    }
    function It(le) {
      te(me, le, !0), Be({ pricing: e(Me) });
    }
    function un(le, Fe) {
      te(ye, le, !0), te(Je, Fe, !0), Be({ pricing: e(Me) });
    }
    function en(le) {
      te(Re, le, !0), Be({ pricing: e(Me) });
    }
    function xt(le) {
      return le.some(({ variant: Fe, quantity: ot }) => !!Fe && !!Fe.inventoryManagement && Fe.inventoryPolicy === "deny" && Fe.inventoryQuantity !== null && ot > Fe.inventoryQuantity);
    }
    async function Be({ pricing: le }) {
      await vs();
      const Fe = e(ge).map(({ variant: An, quantity: Ut }) => ({ variantId: An.id, quantity: Ut })), ot = e(se).map(({ id: An, variant: Ut, quantity: hn }) => ({ id: An, variantId: Ut.id, quantity: hn })), At = e(ze).map(({ id: An, variant: Ut, quantity: hn }) => ({ id: An, variantId: Ut.id, quantity: hn })), Qe = e(U).map(({ id: An, variant: Ut, quantity: hn }) => ({ id: An, variantId: Ut.id, quantity: hn })), We = le.discountedPrice + e(Je).discountedPrice, Jt = le.fullPrice + e(Je).fullPrice, Gn = { discountedPrice: We, fullPrice: Jt, discountedPriceWithoutSellingPlan: le.discountedPriceWithoutSellingPlan + e(Je).discountedPriceWithoutSellingPlan, discountedPricesForSellingPlans: le.discountedPricesForSellingPlans.map((An) => {
        var Ut, hn;
        const Rr = (hn = (Ut = e(Je).discountedPricesForSellingPlans.find((ka) => ka.sellingPlanId === An.sellingPlanId)) == null ? void 0 : Ut.discountedPrice) != null ? hn : e(Je).discountedPriceWithoutSellingPlan;
        return { sellingPlanId: An.sellingPlanId, discountedPrice: An.discountedPrice + Rr };
      }) }, $r = W() && e(et) ? { id: W(), dealBar: e(et), product: e(st), quantity: e(ge).reduce((An, { quantity: Ut }) => An + Ut, 0), pricing: Gn } : { id: null, dealBar: null, product: e(st), quantity: 1, pricing: Gn };
      ve.set($r), Br(f(), "variants-changed", { variantIdQuantities: Fe, freeGifts: ot, upsells: At, bundleProducts: Qe, pricing: { discountedPrice: { amount: We, formatted: i()(We) }, fullPrice: { amount: Jt, formatted: i()(Jt) }, discountedPricePerItem: { amount: le.discountedPricePerItem, formatted: i()(le.discountedPricePerItem) }, fullPricePerItem: { amount: le.fullPricePerItem, formatted: i()(le.fullPricePerItem) } }, formattedPrice: i()(le.discountedPrice), validation: e(ln) }), Br(f(), "items-changed", {});
    }
    tt(() => {
      q() && te(Le, q(), !0);
    });
    const st = d(() => e(qe) || S()), dt = d(() => {
      const le = e(ge).map(({ variant: Fe }) => Fe);
      return e(st).sellingPlans.filter((Fe) => le.some((ot) => ot.sellingPlans.some((At) => At.id === Fe.id)));
    }), mt = d(() => e(dt).find((le) => le.id === q())), yt = d(() => q() ? e(st).sellingPlans.find((le) => le.id === q()) : void 0), et = d(() => W() ? e(v).dealBars.find((le) => le.id === W()) : void 0), Pt = d(() => Gl(e(v), e(et), e(st).requiresSellingPlan)), Qt = d(() => e(Pt) ? void 0 : e(mt)), $t = d(() => Uo(e(He), e(Pt) ? void 0 : e(yt), e(dt), e(st).requiresSellingPlan)), bt = d(() => e(me).map((le) => {
      var Fe, ot;
      return { ...le, applyOnlyForSubscriptions: (ot = (Fe = e(v).progressiveGifts) == null ? void 0 : Fe.gifts.find((At) => At.id === le.id)) == null ? void 0 : ot.applyOnlyForSubscriptions };
    })), tn = d(() => e(Me).giftValue + e(bt).filter((le) => !le.applyOnlyForSubscriptions || !!e($t)).reduce((le, Fe) => le + Fe.variants.reduce((ot, { variant: At, quantity: Qe }) => ot + At.price * Qe, 0), 0)), Wt = d(() => {
      var le, Fe;
      return (Fe = (le = e(v).savingsSummary) == null ? void 0 : le.includeGiftValue) != null && Fe;
    }), at = d(() => ((le, Fe, ot, At) => {
      const Qe = le.fullPrice - le.compareAtGiftValue + Fe.fullPrice + (At ? ot : 0), We = le.discountedPrice + Fe.discountedPrice;
      return { fullPrice: Qe, discountedPrice: We, saved: Qe - We };
    })(e(Me), e(Je), e(tn), e(Wt))), Ft = d(() => {
      var le;
      return ((Fe, ot) => Fe + ot.reduce((At, { quantity: Qe }) => At + Qe, 0))(((le = u()) == null ? void 0 : le.quantity) || 1, e(ye));
    }), ht = d(() => e(v).subscriptionsEnabled && e(v).subscriptions && (e(dt).length > 0 || y().preview));
    let Et = d(() => e(ht) && !e(Pt));
    const qt = d(() => e(dt).length > 0), wt = d(() => {
      if (!e(v).progressiveGifts || e(qt)) return e(v);
      const le = e(v).progressiveGifts.gifts.filter((Fe) => !Fe.applyOnlyForSubscriptions);
      return le.length === e(v).progressiveGifts.gifts.length ? e(v) : { ...e(v), progressiveGifts: { ...e(v).progressiveGifts, gifts: le } };
    });
    let Tn = d(() => {
      var le, Fe;
      return e(Et) && ((le = e(v).subscriptions) == null ? void 0 : le.showPrices) && ((Fe = e(v).subscriptions) == null ? void 0 : Fe.hideDealBarPrices);
    }), wn = d(() => W() ? e(v).dealBars.findIndex((le) => le.id === W()) : null);
    const Gt = d(() => e(v).scratchOffEnabled ? e(v).scratchOff : null), Ht = d(() => (e(v).blockLayout === "vertical" || e(v).blockLayout === "plain") && (y().preview || S().availableForSale));
    function fn(le) {
      return !!(e(Gt) && e(Ht) && le.hideBehindScratchOff);
    }
    const Fn = d(() => e(v).dealBars.reduce((le, Fe) => {
      const ot = fn(Fe), At = le[le.length - 1];
      return ot && (At == null ? void 0 : At.type) === "scratch" ? At.bars.push(Fe) : ot ? le.push({ type: "scratch", key: Fe.id, bars: [Fe] }) : le.push({ type: "visible", key: Fe.id, bar: Fe }), le;
    }, [])), Ir = d(() => [...e(ge), ...e(X)].reduce((le, { quantity: Fe }) => le + Fe, 0) || 1), rr = d(() => {
      var le, Fe;
      return !!((le = e(et)) != null && le.sellingPlanEnabled) && !!((Fe = e(et)) != null && Fe.sellingPlanGid);
    }), Rn = d(() => {
      var le;
      return ((le = e(et)) == null ? void 0 : le.productPersonalisation) && (e(v).blockLayout === "horizontal" || e(v).blockLayout === "grid");
    }), Jn = d(() => !(!e(v).collectionBreaksEnabled || !e(v).collectionBreaks || !e(et) || e(et).dealBarType && e(et).dealBarType !== rn.QuantityBreak && e(et).dealBarType !== rn.Bxgy)), Yn = d(() => e(Jn) ? e(Te) : void 0), Pn = d(() => e(Yn) ? e(Yn).length : e(et) ? e(et).dealBarType === void 0 || e(et).dealBarType === rn.QuantityBreak ? Q() || Number(e(et).quantity) || 1 : e(et).dealBarType === rn.Bxgy ? Q() || e(et).buyQuantity + e(et).getQuantity : e(et).dealBarType === rn.Bundle ? 1 : Q() || 1 : Q() || 1), nn = d(() => {
      var le, Fe, ot;
      return x().enabled ? x() : Zd({ required: (ot = (Fe = (le = e(et)) == null ? void 0 : le.productPersonalisation) == null ? void 0 : Fe.required) != null && ot, itemCount: e(Pn), filledCount: 0 });
    }), ln = d(() => (function(le) {
      const Fe = le.find((ot) => ot.enabled && !ot.satisfied);
      return Fe ? { requiresItemSelection: !0, allItemsSelected: !1, missingItemsCount: Fe.missingCount, alertText: Fe.alertText } : { requiresItemSelection: le.some((ot) => ot.enabled), allItemsSelected: !0, missingItemsCount: 0, alertText: null };
    })([e(Ce), e(nn)]));
    tt(() => {
      R.set(!e(ln).allItemsSelected && e(ln).alertText === Xo);
    });
    const vn = d(() => e(ge).flatMap(({ variant: le, quantity: Fe }) => Array(Fe).fill(le.id))), gn = d(() => {
      if (e(Re).length === 0) return [];
      const le = e(Re).reduce((At, Qe) => Math.max(At, Qe.productIndex), -1), Fe = e(Yn) ? Math.min(le + 1, e(Yn).length) : le + 1, ot = Array.from({ length: Fe }, () => "");
      for (const At of e(Re)) At.productIndex < Fe && (ot[At.productIndex] = At.text);
      return ot;
    });
    var Nn = { rotateBundleNonce: J, selectedVariants: function() {
      return ae().map((le) => ({ variantId: le.id, quantity: le.quantity, properties: le.properties }));
    }, items: ae, pricing: function() {
      const le = e(Me).discountedPrice + e(Je).discountedPrice, Fe = e(Me).fullPrice + e(Je).fullPrice;
      return { discountedPrice: { amount: le / 100, formatted: i()(le) }, fullPrice: { amount: Fe / 100, formatted: i()(Fe) }, discountedPricePerItem: { amount: e(Me).discountedPricePerItem / 100, formatted: i()(e(Me).discountedPricePerItem) }, fullPricePerItem: { amount: e(Me).fullPricePerItem / 100, formatted: i()(e(Me).fullPricePerItem) }, discountedPriceWithoutSellingPlan: { amount: (e(Me).discountedPriceWithoutSellingPlan + e(Je).discountedPriceWithoutSellingPlan) / 100, formatted: i()(e(Me).discountedPriceWithoutSellingPlan + e(Je).discountedPriceWithoutSellingPlan) }, discountedPricesForSellingPlans: e(Me).discountedPricesForSellingPlans.map((ot) => {
        var At, Qe;
        const We = (Qe = (At = e(Je).discountedPricesForSellingPlans.find((Gn) => Gn.sellingPlanId === ot.sellingPlanId)) == null ? void 0 : At.discountedPrice) != null ? Qe : e(Je).discountedPriceWithoutSellingPlan, Jt = ot.discountedPrice + We;
        return { sellingPlanId: ot.sellingPlanId, amount: Jt / 100, formatted: i()(Jt) };
      }) };
    }, selection: function() {
      var le, Fe, ot, At, Qe, We, Jt, Gn;
      return { dealBarId: (Fe = (le = u()) == null ? void 0 : le.id) != null ? Fe : null, quantity: (At = (ot = u()) == null ? void 0 : ot.quantity) != null ? At : 1, fullPrice: (We = (Qe = u()) == null ? void 0 : Qe.pricing.fullPrice) != null ? We : 0, discountedPrice: (Gn = (Jt = u()) == null ? void 0 : Jt.pricing.discountedPrice) != null ? Gn : 0 };
    }, deal: function() {
      return { subscriptionsEnabled: e(v).subscriptionsEnabled || e(v).dealBars.some((le) => le.sellingPlanEnabled) };
    }, isItemSelectionValid: function() {
      const { requiresItemSelection: le, allItemsSelected: Fe } = e(ln);
      return !le || Fe;
    }, validateItemSelection: xe, get component() {
      return f();
    }, set component(le) {
      f(le), _();
    }, get config() {
      return y();
    }, set config(le) {
      y(le), _();
    }, get translations() {
      return m();
    }, set translations(le = {}) {
      m(le), _();
    }, get dealBlock() {
      return z();
    }, set dealBlock(le) {
      z(le), _();
    }, get product() {
      return S();
    }, set product(le) {
      S(le), _();
    }, get currentVariantId() {
      return $();
    }, set currentVariantId(le) {
      $(le), _();
    }, get currentVariantSource() {
      return E();
    }, set currentVariantSource(le = void 0) {
      E(le), _();
    }, get sellingPlanId() {
      return q();
    }, set sellingPlanId(le) {
      q(le), _();
    }, get selectedDealBarId() {
      return W();
    }, set selectedDealBarId(le) {
      W(le), _();
    }, get quantity() {
      return Q();
    }, set quantity(le) {
      Q(le), _();
    }, get mediaImages() {
      return C();
    }, set mediaImages(le = []) {
      C(le), _();
    }, get otherProducts() {
      return L();
    }, set otherProducts(le = []) {
      L(le), _();
    }, get collectionBreaksProducts() {
      return I();
    }, set collectionBreaksProducts(le = []) {
      I(le), _();
    }, get complementaryProducts() {
      return N();
    }, set complementaryProducts(le = []) {
      N(le), _();
    }, get nativeBundleProductIds() {
      return Y();
    }, set nativeBundleProductIds(le = []) {
      Y(le), _();
    }, get compact() {
      return oe();
    }, set compact(le = !1) {
      oe(le), _();
    }, get variantBadges() {
      return j();
    }, set variantBadges(le = []) {
      j(le), _();
    } }, Mn = n1(), Hn = _e(Mn), Vn = P(Hn);
    let Dn;
    {
      const le = (Qe, We) => {
        let Jt = gs(() => (function(Ut, hn, Rr = !1) {
          return Ut === void 0 ? Rr ? hn() : hn : Ut;
        })(We == null ? void 0 : We(), !1));
        var Gn = $e(), $r = _e(Gn), An = (Ut) => {
          {
            let hn = d(() => !e(Et));
            Yg(Ut, { get subscriptions() {
              return e(v).subscriptions;
            }, get sellingPlans() {
              return e(dt);
            }, get selectedSellingPlan() {
              return e(mt);
            }, get hideSellingPlanSelector() {
              return e(rr);
            }, get hideTitle() {
              return e(Jt);
            }, get hidden() {
              return e(hn);
            }, onChange: Se, onRequestAddToCart: Ct });
          }
        };
        T($r, (Ut) => {
          e(v).subscriptions && Ut(An);
        }), p(Qe, Gn);
      }, Fe = (Qe, We = ia) => {
        var Jt = $e(), Gn = _e(Jt), $r = (Ut) => {
          {
            let hn = d(() => We().id === W()), Rr = d(() => zt(We())), ka = d(() => We().id === W() ? e(gn) : []);
            jg(Ut, { get selectedDealBarIndex() {
              return e(wn);
            }, get dealBlock() {
              return e(wt);
            }, get dealBar() {
              return We();
            }, get product() {
              return e(B);
            }, get otherProducts() {
              return e(Z);
            }, get complementaryProducts() {
              return e(F);
            }, get selected() {
              return e(hn);
            }, get currentVariantId() {
              return $();
            }, get componentId() {
              return we;
            }, get sellingPlan() {
              return e(Rr);
            }, get selectedProgressiveGifts() {
              return e(me);
            }, onProgressiveGiftsChange: It, onDealBarSelect: ft, onDealBarDeselect: kt, onVariantSelect: Vt, onVariantsChange: jt, onPersonalisationsChange: en, get personalisationInitialValues() {
              return e(ka);
            } });
          }
        }, An = (Ut) => {
          var hn = $e(), Rr = _e(hn), ka = (ni) => {
            {
              let Ws = d(() => We().id === W()), _c = d(() => zt(We())), kc = d(() => We().id === W() ? e(gn) : []);
              qg(ni, { get selectedDealBarIndex() {
                return e(wn);
              }, get dealBlock() {
                return e(wt);
              }, get dealBar() {
                return We();
              }, get product() {
                return e(B);
              }, get otherProducts() {
                return e(Z);
              }, get complementaryProducts() {
                return e(F);
              }, get selected() {
                return e(Ws);
              }, get currentVariantId() {
                return $();
              }, get componentId() {
                return we;
              }, get sellingPlan() {
                return e(_c);
              }, get selectedProgressiveGifts() {
                return e(me);
              }, onProgressiveGiftsChange: It, onDealBarSelect: ft, onDealBarDeselect: kt, onVariantSelect: Vt, onVariantsChange: jt, onPersonalisationsChange: en, get personalisationInitialValues() {
                return e(kc);
              } });
            }
          }, Ga = (ni) => {
            var Ws = $e(), _c = _e(Ws), kc = (ll) => {
              {
                let Hs = d(() => We().id === W()), mc = d(() => We().id === W() ? e(gn) : []);
                uh(ll, { get dealBlock() {
                  return e(wt);
                }, get dealBar() {
                  return We();
                }, get selectedDealBarIndex() {
                  return e(wn);
                }, get otherProducts() {
                  return e(Z);
                }, get complementaryProducts() {
                  return e(F);
                }, get componentId() {
                  return we;
                }, get selected() {
                  return e(Hs);
                }, get globalSellingPlan() {
                  return e(yt);
                }, get selectedProgressiveGifts() {
                  return e(me);
                }, onProgressiveGiftsChange: It, onDealBarSelect: ft, onDealBarDeselect: kt, onVariantsChange: In, onPersonalisationsChange: en, get personalisationInitialValues() {
                  return e(mc);
                } });
              }
            }, I1 = (ll) => {
              var Hs = $e(), mc = _e(Hs), M1 = (sl) => {
                {
                  let xc = d(() => We().id === W() ? Q() && Number(Q()) : void 0), yc = d(() => We().id === W()), wc = d(() => We().id === W() ? e(gn) : []);
                  Ng(sl, { get dealBlock() {
                    return e(wt);
                  }, get dealBar() {
                    return We();
                  }, get selectedDealBarIndex() {
                    return e(wn);
                  }, get product() {
                    return e(B);
                  }, get collectionBreaksProducts() {
                    return e(O);
                  }, get otherProducts() {
                    return e(Z);
                  }, get complementaryProducts() {
                    return e(F);
                  }, get customQuantity() {
                    return e(xc);
                  }, get selected() {
                    return e(yc);
                  }, get selectedProgressiveGifts() {
                    return e(me);
                  }, onProgressiveGiftsChange: It, get currentVariantId() {
                    return $();
                  }, get componentId() {
                    return we;
                  }, get globalSellingPlan() {
                    return e(yt);
                  }, onDealBarSelect: ft, onDealBarDeselect: kt, onVariantSelect: Vt, onVariantsChange: dn, onPersonalisationsChange: en, get personalisationInitialValues() {
                    return e(wc);
                  } });
                }
              }, z1 = (sl) => {
                {
                  let xc = d(() => We().id === W() ? Q() && Number(Q()) : void 0), yc = d(() => We().id === W()), wc = d(() => We().id === W() ? e(gn) : []);
                  oc(sl, { get selectedDealBarIndex() {
                    return e(wn);
                  }, get dealBlock() {
                    return e(wt);
                  }, get dealBar() {
                    return We();
                  }, get product() {
                    return e(B);
                  }, get otherProducts() {
                    return e(Z);
                  }, get complementaryProducts() {
                    return e(F);
                  }, get customQuantity() {
                    return e(xc);
                  }, get selected() {
                    return e(yc);
                  }, get currentVariantId() {
                    return $();
                  }, get currentVariantSource() {
                    return E();
                  }, get componentId() {
                    return we;
                  }, get globalSellingPlan() {
                    return e(yt);
                  }, get selectedProgressiveGifts() {
                    return e(me);
                  }, onProgressiveGiftsChange: It, onDealBarSelect: ft, onDealBarDeselect: kt, onVariantSelect: Vt, onVariantsChange: bn, onPersonalisationsChange: en, get personalisationInitialValues() {
                    return e(wc);
                  } });
                }
              };
              T(mc, (sl) => {
                !e(v).collectionBreaksEnabled || !e(v).collectionBreaks || We().dealBarType && We().dealBarType !== rn.QuantityBreak && We().dealBarType !== rn.Bxgy ? sl(z1, !1) : sl(M1);
              }, !0), p(ll, Hs);
            };
            T(_c, (ll) => {
              We().dealBarType === rn.Sku ? ll(kc) : ll(I1, !1);
            }, !0), p(ni, Ws);
          };
          T(Rr, (ni) => {
            We().dealBarType === rn.Bundle ? ni(ka) : ni(Ga, !1);
          }, !0), p(Ut, hn);
        };
        T(Gn, (Ut) => {
          We().dealBarType === rn.MixAndMatch ? Ut($r) : Ut(An, !1);
        }), p(Qe, Jt);
      };
      var Kn = P(Vn), ta = (Qe) => {
        var We = e1(), Jt = _e(We), Gn = (Ut) => {
          var hn = Xm();
          Ee(P(hn), () => e(Ue)), w(hn), p(Ut, hn);
        };
        T(Jt, (Ut) => {
          e(Ue) && Ut(Gn);
        });
        var $r = V(Jt, 2), An = (Ut) => {
          rh(Ut, { get timer() {
            return e(v).timer;
          } });
        };
        T($r, (Ut) => {
          e(v).timerEnabled && e(v).timer && Ut(An);
        }), p(Qe, We);
      };
      T(Kn, (Qe) => {
        oe() || Qe(ta);
      });
      var Dt = V(Kn, 2), on = (Qe) => {
        le(Qe);
      };
      T(Dt, (Qe) => {
        var We;
        e(ht) && ((We = e(v).subscriptions) == null ? void 0 : We.position) === "above" && e(Ae).positions.size === 0 && Qe(on);
      });
      var kn = V(Dt, 2);
      let ot, At;
      var _n = P(kn);
      Lt(_n, 17, () => e(he), (Qe) => Qe.id, (Qe, We) => {
        Va(Qe, { get badge() {
          return e(We);
        }, get blockLayout() {
          return e(v).blockLayout;
        } });
      });
      var Lr = V(_n, 2), gr = (Qe) => {
        {
          let We = d(() => e(Ae).positions.has("all"));
          le(Qe, () => e(We));
        }
      };
      T(Lr, (Qe) => {
        var We;
        e(ht) && ((We = e(v).subscriptions) == null ? void 0 : We.position) === "above" && e(Ae).positions.size > 0 && Qe(gr);
      });
      var jr = V(Lr, 2);
      Lt(jr, 17, () => e(Fn), (Qe) => Qe.key, (Qe, We) => {
        var Jt = $e(), Gn = _e(Jt), $r = (Ut) => {
          Wg(Ut, { get settings() {
            return e(Gt);
          }, onReveal: () => (function(hn) {
            for (const Rr of hn) je.add(Rr.id);
            !W() && Ze && hn.includes(Ze) && ft({ dealBarId: Ze.id, dealBarQuantity: Xe(Ze), preselected: !0 });
          })(e(We).bars), children: (hn, Rr) => {
            var ka = $e();
            Lt(_e(ka), 17, () => e(We).bars, (Ga) => Ga.id, (Ga, ni) => {
              Fe(Ga, () => e(ni));
            }), p(hn, ka);
          }, $$slots: { default: !0 } });
        }, An = (Ut) => {
          var hn = $e(), Rr = _e(hn), ka = (Ga) => {
            Fe(Ga, () => e(We).bar);
          };
          T(Rr, (Ga) => {
            e(We).type === "visible" && Ga(ka);
          }, !0), p(Ut, hn);
        };
        T(Gn, (Ut) => {
          e(We).type === "scratch" && e(Gt) ? Ut($r) : Ut(An, !1);
        }), p(Qe, Jt);
      });
      var _a = V(jr, 2), ar = (Qe) => {
        {
          let We = d(() => e(Ae).positions.has("all"));
          le(Qe, () => e(We));
        }
      };
      T(_a, (Qe) => {
        var We;
        e(ht) && ((We = e(v).subscriptions) == null ? void 0 : We.position) === "below" && e(Ae).positions.size > 0 && Qe(ar);
      }), w(kn);
      var Mr = V(kn, 2), _r = (Qe) => {
        Mi(Qe, { get product() {
          return e(st);
        }, get productPersonalisation() {
          return e(et).productPersonalisation;
        }, get selectedVariantIds() {
          return e(vn);
        }, get personalisationItems() {
          return e(Yn);
        }, get quantity() {
          return e(Pn);
        }, get addPersonalisationModal() {
          return e(v).addPersonalisationModal;
        }, onPersonalisationsChange: en, get initialValues() {
          return e(gn);
        } });
      };
      T(Mr, (Qe) => {
        var We;
        e(Rn) && ((We = e(et)) != null && We.productPersonalisation) && Qe(_r);
      });
      var Xn = V(Mr, 2), hr = (Qe) => {
        le(Qe);
      };
      T(Xn, (Qe) => {
        var We;
        e(ht) && ((We = e(v).subscriptions) == null ? void 0 : We.position) === "below" && e(Ae).positions.size === 0 && Qe(hr);
      });
      var qn = V(Xn, 2), ir = (Qe) => {
        var We = t1();
        Ee(P(We), () => g()("system.out_of_stock")), w(We), p(Qe, We);
      };
      T(qn, (Qe) => {
        e(re) && (e(ge).length > 1 || e(ge)[0].quantity > 1) && Qe(ir);
      });
      var zr = V(qn, 2), na = (Qe) => {
        nh(Qe, { get checkboxUpsells() {
          return e(v).checkboxUpsells;
        }, get dealBlock() {
          return e(v);
        }, get otherProducts() {
          return e(Z);
        }, get complementaryProducts() {
          return e(F);
        }, get dealSellingPlan() {
          return e($t);
        }, get dealBarQuantity() {
          return e(Ir);
        }, onChange: un });
      };
      T(zr, (Qe) => {
        !oe() && e(v).checkboxUpsellsEnabled && e(v).checkboxUpsells && Qe(na);
      });
      var Qs = V(zr, 2), y1 = (Qe) => {
        eh(Qe, { get progressiveGifts() {
          return e(wt).progressiveGifts;
        }, get dealBlock() {
          return e(v);
        }, get otherProducts() {
          return e(Z);
        }, get selectedDealBarIndex() {
          return e(wn);
        }, get sellingPlan() {
          return e($t);
        }, onChange: It, onUnlock: Bt, onSubscribe: ct });
      };
      T(Qs, (Qe) => {
        e(v).progressiveGiftsEnabled && e(wt).progressiveGifts && e(wt).progressiveGifts.layout !== "deal-bar" && Qe(y1);
      });
      var vh = V(Qs, 2);
      {
        let Qe = d(() => e(ln).missingItemsCount > 0);
        dh(vh, { get alertText() {
          return e(ln).alertText;
        }, get enabled() {
          return e(ln).requiresItemSelection;
        }, get hasItemsToSelect() {
          return e(Qe);
        } });
      }
      var w1 = V(vh, 2), P1 = (Qe) => {
        gh(Qe, { get savingsSummary() {
          return e(v).savingsSummary;
        }, get totalFullPrice() {
          return e(at).fullPrice;
        }, get totalDiscountedPrice() {
          return e(at).discountedPrice;
        }, get quantity() {
          return e(Ft);
        }, get product() {
          return e(st);
        }, get sellingPlan() {
          return e($t);
        } });
      };
      T(w1, (Qe) => {
        var We, Jt;
        !oe() && e(v).savingsSummaryEnabled && e(v).savingsSummary && (We = e(at).saved, Jt = e(v).savingsSummary.hideWhenZeroSavings, We > 0 || !Jt) && Qe(P1);
      }), w(Vn), ke((Qe, We, Jt, Gn) => {
        ot = Rt(kn, 1, "kaching-bundles__bars", null, ot, Jt), At = Nt(kn, "", At, Gn);
      }, [() => ({ "kaching-bundles__block--horizontal": e(v).blockLayout === "horizontal", "kaching-bundles__block--grid": e(v).blockLayout === "grid", "kaching-bundles__block--plain": e(v).blockLayout === "plain" }), () => {
        var Qe;
        return (Qe = e(v).abTestVariantLetter) != null ? Qe : e(v).abTestVariantNumber ? String.fromCharCode(64 + e(v).abTestVariantNumber) : void 0;
      }, () => ({ "kaching-bundles__bars--horizontal": e(v).blockLayout === "horizontal", "kaching-bundles__bars--grid": e(v).blockLayout === "grid", "kaching-bundles__bars--plain": e(v).blockLayout === "plain", "kaching-bundles__bars--hide-prices": e(Tn), "kaching-bundles__bars--badge-border-all": e(Ae).positions.has("all"), "kaching-bundles__bars--badge-border-top": e(Ae).positions.has("top"), "kaching-bundles__bars--badge-border-bottom": e(Ae).positions.has("bottom"), "kaching-bundles__bars--badge-border-left": e(Ae).positions.has("left"), "kaching-bundles__bars--badge-border-right": e(Ae).positions.has("right") }), () => {
        var Qe, We;
        return { "--badge-border-thickness": `${(Qe = e(Ae).thickness) != null ? Qe : ""}px`, "--badge-border-gap": `${(We = e(Ae).gap) != null ? We : ""}px`, "--badge-border-gap-border": e(Ae).gap ? "1px solid var(--bar-border-color, rgba(0, 0, 0, 0.3))" : "none", "--badge-border-min-length": e(Ae).sideLength ? `${e(Ae).sideLength}px` : void 0, "--badge-border-wrap-color": e(Ke) };
      }]);
    }
    w(Hn);
    var S1 = V(Hn, 2), B1 = (le) => {
      ah(le, { get shopCustomStyles() {
        return y().shopCustomStyles;
      }, get customStyles() {
        return e(v).customStyles;
      }, get dealBlockId() {
        return e(v).id;
      } });
    };
    T(S1, (le) => {
      e(v).customStylesEnabled && le(B1);
    }), ke((le, Fe, ot, At) => {
      var Qe;
      Dn = Rt(Vn, 1, "kaching-bundles__block kaching-bundles__block--loaded", null, Dn, le), Ie(Vn, "data-deal-block-id", e(v).id), Ie(Vn, "data-ab-test-variant-id", e(v).abTestVariantId), Ie(Vn, "data-ab-test-variant", Fe), Ie(Vn, "data-selling-plan-id", (Qe = e($t)) == null ? void 0 : Qe.id), Nt(Vn, e(Oe));
    }, [() => ({ "kaching-bundles__block--horizontal": e(v).blockLayout === "horizontal", "kaching-bundles__block--grid": e(v).blockLayout === "grid", "kaching-bundles__block--plain": e(v).blockLayout === "plain" }), () => {
      var le;
      return (le = e(v).abTestVariantLetter) != null ? le : e(v).abTestVariantNumber ? String.fromCharCode(64 + e(v).abTestVariantNumber) : void 0;
    }, () => ({ "kaching-bundles__bars--horizontal": e(v).blockLayout === "horizontal", "kaching-bundles__bars--grid": e(v).blockLayout === "grid", "kaching-bundles__bars--plain": e(v).blockLayout === "plain", "kaching-bundles__bars--hide-prices": e(Tn), "kaching-bundles__bars--badge-border-all": e(Ae).positions.has("all"), "kaching-bundles__bars--badge-border-top": e(Ae).positions.has("top"), "kaching-bundles__bars--badge-border-bottom": e(Ae).positions.has("bottom"), "kaching-bundles__bars--badge-border-left": e(Ae).positions.has("left"), "kaching-bundles__bars--badge-border-right": e(Ae).positions.has("right") }), () => {
      var le, Fe;
      return { "--badge-border-thickness": `${(le = e(Ae).thickness) != null ? le : ""}px`, "--badge-border-gap": `${(Fe = e(Ae).gap) != null ? Fe : ""}px`, "--badge-border-gap-border": e(Ae).gap ? "1px solid var(--bar-border-color, rgba(0, 0, 0, 0.3))" : "none", "--badge-border-min-length": e(Ae).sideLength ? `${e(Ae).sideLength}px` : void 0, "--badge-border-wrap-color": e(Ke) };
    }]), p(n, Mn);
    var C1 = rt(Nn);
    return b(), C1;
  }
  customElements.define("kaching-bundles-block", Ye(hh, { config: { attribute: "config", type: "Object" }, translations: { attribute: "translations", type: "Object" }, dealBlock: { attribute: "deal-block", type: "Object" }, product: { attribute: "product", type: "Object" }, otherProducts: { attribute: "other-products", type: "Array" }, collectionBreaksProducts: { attribute: "collection-breaks-products", type: "Array" }, complementaryProducts: { attribute: "complementary-products", type: "Array" }, mediaImages: { attribute: "media-images", type: "Array" }, currentVariantId: { attribute: "current-variant-id", type: "Number" }, currentVariantSource: { attribute: "current-variant-source", type: "String" }, sellingPlanId: { attribute: "selling-plan-id", type: "Number" }, selectedDealBarId: { attribute: "selected-deal-bar-id", type: "String" }, quantity: { attribute: "quantity", type: "Number" }, nativeBundleProductIds: { attribute: "native-bundle-product-ids", type: "Array" }, compact: { attribute: "compact", type: "Boolean" }, variantBadges: { attribute: "variant-badges", type: "Array" }, component: {} }, [], ["rotateBundleNonce", "selectedVariants", "items", "pricing", "selection", "deal", "isItemSelectionValid", "validateItemSelection"], !1, (n) => xi(class extends n {
    constructor() {
      super(), zn(this, "component"), this.component = this, this.innerHTML && (Br(this, "kaching-bundles-block-hydrated"), this.innerHTML = "");
    }
  }, n)));
  var r1 = M('<div class="kaching-bundles"><!></div>');
  function ph(n, t) {
    var r;
    nt(t, !0);
    const a = k(t, "config", 7), s = k(t, "dealBlock", 7), o = k(t, "products", 23, () => []), c = k(t, "mediaImages", 7), l = k(t, "translations", 7), i = d(() => Sr(s(), a().brandColors)), { setConfig: u } = mi(a());
    Gs(), Os();
    const { setMoneyFormat: g } = Yi(a().moneyFormat), { setTranslations: x } = Si(l()), { setMediaImages: h } = Vl(c()), { setSwatchSettings: b } = Dl({ swatchOptions: e(i).swatchOptions || [], swatchSize: e(i).swatchSize, swatchShape: e(i).swatchShape, showSelectedSwatchName: (r = e(i).showSelectedSwatchName) != null && r, pillStyle: ba(e(i)) });
    tt(() => {
      u(a());
    }), tt(() => {
      g(a().moneyFormat, !!e(i).showPricesWithoutDecimals);
    }), tt(() => {
      x(l());
    }), tt(() => {
      h(c());
    }), tt(() => {
      var $;
      b({ swatchOptions: e(i).swatchOptions || [], swatchSize: e(i).swatchSize, swatchShape: e(i).swatchShape, showSelectedSwatchName: ($ = e(i).showSelectedSwatchName) != null && $, pillStyle: ba(e(i)) });
    });
    const f = d(() => e(i).dealBars.find(($) => $.dealBarType === rn.MixAndMatch));
    var y = { get config() {
      return a();
    }, set config($) {
      a($), _();
    }, get dealBlock() {
      return s();
    }, set dealBlock($) {
      s($), _();
    }, get products() {
      return o();
    }, set products($ = []) {
      o($), _();
    }, get mediaImages() {
      return c();
    }, set mediaImages($) {
      c($), _();
    }, get translations() {
      return l();
    }, set translations($) {
      l($), _();
    } }, m = r1(), z = P(m), S = ($) => {
      dc($, { get dealBlock() {
        return e(i);
      }, get dealBar() {
        return e(f);
      }, get products() {
        return o();
      }, onChoose: () => {
      } });
    };
    return T(z, ($) => {
      e(f) && $(S);
    }), w(m), p(n, m), rt(y);
  }
  customElements.define("kaching-bundles-mix-and-match-choose-product", Ye(ph, { config: { attribute: "config", type: "Object" }, dealBlock: { attribute: "deal-block", type: "Object" }, translations: { attribute: "translations", type: "Object" }, products: { attribute: "products", type: "Array" }, mediaImages: { attribute: "media-images", type: "Array" } }, [], [], !1, (n) => xi(class extends n {
    constructor() {
      super(), zn(this, "component"), this.component = this;
    }
  }, n)));
  var a1 = M('<div class="kaching-bundles"><!></div>');
  function bh(n, t) {
    nt(t, !0);
    const r = k(t, "config", 7), a = k(t, "product", 7), s = k(t, "translations", 7), o = k(t, "addPersonalisationModal", 7), c = d(() => Sr(o(), r().brandColors)), { setConfig: l } = mi(r()), { setTranslations: i } = Si(s());
    tt(() => {
      l(r()), i(s());
    });
    const u = d(() => {
      var h, b;
      return (b = (h = a()) == null ? void 0 : h.variants) != null && b[0] ? [{ product: a(), variant: a().variants[0], index: 0 }, { product: a(), variant: a().variants[0], index: 1 }] : [];
    });
    var g = { get config() {
      return r();
    }, set config(h) {
      r(h), _();
    }, get product() {
      return a();
    }, set product(h) {
      a(h), _();
    }, get translations() {
      return s();
    }, set translations(h) {
      s(h), _();
    }, get addPersonalisationModal() {
      return o();
    }, set addPersonalisationModal(h) {
      o(h), _();
    } }, x = a1();
    return sc(P(x), { get selectedVariants() {
      return e(u);
    }, get addPersonalisationModal() {
      return e(c);
    }, inline: !0, personalisationValues: [], onConfirm: () => {
    }, onClose: () => {
    } }), w(x), p(n, x), rt(g);
  }
  customElements.define("kaching-bundles-personalisation-modal", Ye(bh, { config: { attribute: "config", type: "Object" }, product: { attribute: "product", type: "Object" }, translations: { attribute: "translations", type: "Object" }, addPersonalisationModal: { attribute: "add-personalisation-modal", type: "Object" } }, [], [], !1, (n) => xi(class extends n {
    constructor() {
      super(), zn(this, "component"), this.component = this;
    }
  }, n)));
  function i1(n, t) {
    t().dispatchEvent(new CustomEvent("kaching-bundles-sticky-atc-clicked", { bubbles: !0, composed: !0 }));
  }
  var l1 = M('<img class="kaching-bundles-sticky-atc__image"/>'), s1 = M('<button class="kaching-bundles-sticky-atc__button"><!></button>'), o1 = M('<div class="kaching-bundles"><div class="kaching-bundles-sticky-atc"><div class="kaching-bundles-sticky-atc__content"><!> <div class="kaching-bundles-sticky-atc__title"><!></div></div> <!></div></div>');
  function fh(n, t) {
    var r;
    nt(t, !0);
    const a = () => De(m, "$translate", s), [s, o] = _t(), c = k(t, "component", 7), l = k(t, "config", 7), i = k(t, "stickyAtc", 7), u = k(t, "translations", 7), g = k(t, "product", 7), x = k(t, "dealBlock", 7), h = k(t, "selection", 7), b = d(() => Sr(i(), l().brandColors)), f = d(() => Sr(x(), l().brandColors)), { setConfig: y } = mi(l()), { translate: m, setTranslations: z } = Si(u()), { formatPrice: S, setMoneyFormat: $ } = Yi(l().moneyFormat, (r = e(f)) == null ? void 0 : r.showPricesWithoutDecimals);
    tt(() => {
      y(l());
    }), tt(() => {
      var A;
      $(l().moneyFormat, !!((A = e(f)) != null && A.showPricesWithoutDecimals));
    }), tt(() => {
      z(u());
    });
    const E = d(() => ((A) => {
      const ce = { "kaching-bundles-sticky-atc-background-color": Ne(A.backgroundColor), "kaching-bundles-sticky-atc-title-color": Ne(A.titleColor), "kaching-bundles-sticky-atc-button-color": Ne(A.buttonColor), "kaching-bundles-sticky-atc-button-text-color": Ne(A.buttonTextColor), "kaching-bundles-sticky-atc-title-font-size": A.titleFont.size + "px", "kaching-bundles-sticky-atc-button-font-size": A.buttonFont.size + "px", "kaching-bundles-sticky-atc-title-font-style": vr(A.titleFont.style), "kaching-bundles-sticky-atc-title-font-weight": fr(A.titleFont.style), "kaching-bundles-sticky-atc-button-font-style": vr(A.buttonFont.style), "kaching-bundles-sticky-atc-button-font-weight": fr(A.buttonFont.style), "kaching-bundles-sticky-atc-product-photo-size": A.productPhotoSize + "px", "kaching-bundles-sticky-atc-button-padding": A.buttonPadding + "px", "kaching-bundles-sticky-atc-product-photo-corner-radius": A.productPhotoCornerRadius + "px", "kaching-bundles-sticky-atc-button-corner-radius": A.buttonCornerRadius + "px" };
      if (A.sameSizeOnMobile || !A.mobile) return Sn(ce);
      const ue = A.mobile;
      return Sn({ ...ce, "kaching-bundles-sticky-atc-image-display": A.productPhotoSize > 0 ? "block" : "none", "kaching-bundles-sticky-atc-image-display-mobile": ue.productPhotoSize > 0 ? "block" : "none", "kaching-bundles-sticky-atc-title-font-size-mobile": ue.titleFontSize + "px", "kaching-bundles-sticky-atc-button-font-size-mobile": ue.buttonFontSize + "px", "kaching-bundles-sticky-atc-product-photo-size-mobile": ue.productPhotoSize + "px", "kaching-bundles-sticky-atc-button-padding-mobile": ue.buttonPadding + "px", "kaching-bundles-sticky-atc-product-photo-corner-radius-mobile": ue.productPhotoCornerRadius + "px", "kaching-bundles-sticky-atc-button-corner-radius-mobile": ue.buttonCornerRadius + "px" });
    })(e(b))), q = d(() => {
      var A;
      return ((A = h()) == null ? void 0 : A.fullPrice) || g().variants[0].compareAtPrice || g().variants[0].price;
    }), W = d(() => {
      var A;
      return ((A = h()) == null ? void 0 : A.discountedPrice) || g().variants[0].price;
    }), Q = d(() => {
      var A;
      return ((A = h()) == null ? void 0 : A.quantity) || 1;
    }), C = d(() => Cn({ priceFormatter: De(S, "$formatPrice", s), product: g(), totalFullPrice: e(q), totalDiscountedPrice: e(W), quantity: e(Q), unitQuantity: null })), L = d(() => e(C)(a()(e(b).title))), I = new Tf("(width < 750px)"), N = d(() => (I.current && !e(b).sameSizeOnMobile && e(b).mobile ? e(b).mobile.productPhotoSize : e(b).productPhotoSize) > 0);
    var Y = { get component() {
      return c();
    }, set component(A) {
      c(A), _();
    }, get config() {
      return l();
    }, set config(A) {
      l(A), _();
    }, get stickyAtc() {
      return i();
    }, set stickyAtc(A) {
      i(A), _();
    }, get translations() {
      return u();
    }, set translations(A) {
      u(A), _();
    }, get product() {
      return g();
    }, set product(A) {
      g(A), _();
    }, get dealBlock() {
      return x();
    }, set dealBlock(A) {
      x(A), _();
    }, get selection() {
      return h();
    }, set selection(A) {
      h(A), _();
    } }, oe = o1(), j = P(oe), v = P(j), B = P(v), Z = (A) => {
      var ce = l1();
      ke(() => {
        Ie(ce, "src", g().image), Ie(ce, "alt", g().title);
      }), p(A, ce);
    };
    T(B, (A) => {
      e(N) && A(Z);
    });
    var F = V(B, 2);
    Ee(P(F), () => e(L)), w(F), w(v);
    var O = V(v, 2), ie = (A) => {
      var ce = s1();
      ce.__click = [i1, c], Ee(P(ce), () => a()(e(b).buttonText)), w(ce), p(A, ce);
    };
    T(O, (A) => {
      e(b).buttonText && A(ie);
    }), w(j), w(oe), ke(() => Nt(j, e(E))), p(n, oe);
    var G = rt(Y);
    return o(), G;
  }
  Wn(["click"]), customElements.define("kaching-bundles-sticky-atc", Ye(fh, { config: { attribute: "config", type: "Object" }, stickyAtc: { attribute: "sticky-atc", type: "Object" }, translations: { attribute: "translations", type: "Object" }, product: { attribute: "product", type: "Object" }, dealBlock: { attribute: "deal-block", type: "Object" }, selection: { attribute: "selection", type: "Object" }, component: {} }, [], [], !1, (n) => xi(class extends n {
    constructor() {
      super(), zn(this, "component"), this.component = this;
    }
  }, n)));
  const c1 = Kd, u1 = Nd, d1 = hh, g1 = ph, h1 = bh, p1 = fh, b1 = Ag.element, f1 = c1.element, v1 = u1.element, _1 = d1.element, k1 = g1.element, m1 = h1.element, x1 = p1.element;
  return Kt.ChooseMultipleGifts = v1, Kt.ChooseProduct = f1, Kt.DealBar = b1, Kt.DealBlock = _1, Kt.MixAndMatchChooseProduct = k1, Kt.PersonalisationModal = m1, Kt.StickyAtc = x1, Object.defineProperty(Kt, Symbol.toStringTag, { value: "Module" }), Kt;
})({});
