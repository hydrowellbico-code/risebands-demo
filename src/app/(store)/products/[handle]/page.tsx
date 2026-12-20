import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionDivider } from "@/components/shell/SectionDivider";
import { getProductPage, productPageHandles } from "@/components/product/data";
import { JudgeMeReviews } from "@/components/product/JudgeMeReviews";
import { PdpRuntime } from "@/components/product/PdpRuntime";
import { ProductMain } from "@/components/product/ProductMain";
import { RawNode } from "@/components/product/RawNode";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import "@/components/product/pdp.css";
import { getProduct } from "@/lib/products";
import { withBase } from "@/lib/base";

/** Theme icon font (text-with-icon blocks, accordions), loaded from Google Fonts like the original. */
const MATERIAL_SYMBOLS =
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200";

export function generateStaticParams() {
  return productPageHandles.map((handle) => ({ handle }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/products/[handle]">): Promise<Metadata> {
  const product = getProduct((await params).handle);
  return { title: product?.title ?? "Product" };
}

/** Product template: main-product + the sections of this product's own Shopify template. */
export default async function ProductPage({ params }: PageProps<"/products/[handle]">) {
  const { handle } = await params;
  const product = getProduct(handle);
  const page = getProductPage(handle);
  if (!product || !page) notFound();

  return (
    <>
      <link rel="stylesheet" href={withBase(MATERIAL_SYMBOLS)} precedence="default" />
      <ProductMain product={product} page={page} />
      {page.sections.map((section) => {
        if (section.type === "reviews") {
          return page.reviews ? (
            <JudgeMeReviews
              key={section.id}
              reviews={page.reviews}
              handle={product.handle}
              productId={product.id}
              productTitle={product.title}
              props={section.props}
            />
          ) : null;
        }
        if (section.type === "related") {
          return (
            <RelatedProducts
              key={section.id}
              product={product}
              props={section.props}
              style={section.style}
              paddingClass={section.paddingClass}
            />
          );
        }
        // wave divider above the footer: shared shell component
        if (section.id.startsWith("b321ab88")) return <SectionDivider key={section.id} id={section.id} />;
        return <RawNode key={section.id} node={section} extra={{ "data-pdp": "" }} />;
      })}
      <PdpRuntime />
    </>
  );
}
