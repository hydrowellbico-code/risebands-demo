import { createElement } from "react";
import type { Product } from "@/lib/products";
import type { InfoBlock, ProductPageData } from "./data";
import { KachingBundles } from "./KachingBundles";
import { MediaGallery } from "./MediaGallery";
import { ProductProvider } from "./ProductContext";
import { BuyButtons, Installments, PriceBlock, ReviewBadge, Truemed, VariantPicker } from "./ProductForm";
import { RawNode, RawStyle } from "./RawNode";

/** Inner markup of the ss_product_videos `<template>` that the app script moves into the product info. */
function productVideosHtml(page: ProductPageData) {
  const section = page.sections.find((s) => s.type === "html" && s.id.startsWith("ss_product_videos"));
  if (!section || section.type !== "html") return null;
  const match = section.html.match(/<template[^>]*>([\s\S]*?)<\/template>/);
  return match ? match[1] : null;
}

function Block({ block, product, page }: { block: InfoBlock; product: Product; page: ProductPageData }) {
  const sid = page.sectionId;
  switch (block.slot) {
    case "badge":
      return <ReviewBadge rating={block.rating} count={block.count} productId={product.id} />;
    case "variants":
      return <VariantPicker sectionId={sid} props={block.props} hidden={page.kaching?.hideVariantPicker} />;
    case "kaching":
      return page.kaching ? <KachingBundles kaching={page.kaching} /> : null;
    case "buy":
      return <BuyButtons sectionId={sid} props={block.props} productId={product.id} />;
    case "price":
      return <PriceBlock sectionId={sid} props={block.props} priceClass={block.priceClass} priceId={block.priceId} css={block.style} />;
    case "installments":
      return <Installments props={block.props} />;
    case "truemed":
      return <Truemed props={block.props} />;
    case "product-videos": {
      const html = productVideosHtml(page);
      return createElement("div", { ...block.props, dangerouslySetInnerHTML: { __html: html ?? "" } });
    }
    default:
      return block.tag === "style" ? <RawStyle css={block.html} /> : <RawNode node={block} />;
  }
}

/** `main-product` section: media gallery + product info blocks, in the order of the product's template. */
export function ProductMain({ product, page }: { product: Product; page: ProductPageData }) {
  const { main } = page;
  return (
    <ProductProvider product={product} kaching={page.kaching}>
      {createElement(
        "section",
        main.outer,
        createElement(
          "section",
          main.section,
          <RawStyle css={main.styles} />,
          <div className="page-width">
            <div className={main.productClass}>
              <div className={main.mediaWrapperClass}>
                <MediaGallery
                  sectionId={page.sectionId}
                  className={main.gallery.className}
                  slides={main.gallery.slides}
                  title={product.title}
                />
              </div>
              <div className={main.infoWrapperClass}>
                {createElement(
                  "product-info",
                  { ...main.infoProps, "data-pdp": "" },
                  main.blocks.map((block, i) => <Block key={i} block={block} product={product} page={page} />),
                )}
              </div>
            </div>
          </div>,
        ),
        <RawStyle key="trailing" css={main.trailingStyles} />,
      )}
    </ProductProvider>
  );
}
