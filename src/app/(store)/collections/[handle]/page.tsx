import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COLLECTION_SORT_OPTIONS, ListingGrid } from "@/components/listing/ListingGrid";
import "@/components/listing/listing.css";
import { collectionUrl, collections, getCollection, getCollectionProducts, products } from "@/lib/products";

export function generateStaticParams() {
  return collections.map((collection) => ({ handle: collection.handle }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[handle]">): Promise<Metadata> {
  const collection = getCollection((await params).handle);
  return { title: collection?.title ?? "Collection" };
}

export default async function CollectionPage({ params }: PageProps<"/collections/[handle]">) {
  const { handle } = await params;
  const collection = getCollection(handle);
  if (!collection) notFound();

  // Shopify's automatic /collections/all lists every product (shipping insurance included), sorted A-Z;
  // manual collections keep their merchandised order ("Most relevant" selected on the original).
  const isAll = handle === "all";
  const items = isAll ? products : getCollectionProducts(collection);
  const defaultSort = isAll ? "title-ascending" : "most-relevant";

  return (
    <>
      <div className="shopify-section section">
        <div className="collection-hero color-background-1 gradient">
          <div className="collection-hero__inner page-width">
            <div className="collection-hero__text-wrapper">
              <h1 className="collection-hero__title">
                <span className="visually-hidden">Collection: </span>
                {collection.title}
              </h1>
              <div
                className="collection-hero__description rte center"
                dangerouslySetInnerHTML={{ __html: collection.description }}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="shopify-section section">
        <div className="listing-grid-section animate-section animate--shown">
          <div>
            <ListingGrid
              key={handle}
              products={items}
              sortOptions={COLLECTION_SORT_OPTIONS}
              defaultSort={defaultSort}
              mode="collection"
              resetHref={collectionUrl(handle)}
            />
          </div>
        </div>
      </div>
    </>
  );
}
