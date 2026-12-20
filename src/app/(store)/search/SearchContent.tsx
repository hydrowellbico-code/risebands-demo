"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { IconReset, IconSearch } from "@/components/listing/icons";
import { ListingGrid, SEARCH_SORT_OPTIONS } from "@/components/listing/ListingGrid";
import { Newsletter } from "@/components/listing/Newsletter";
import { searchCatalog } from "@/components/listing/search";
import "@/components/listing/listing.css";
import { withBase } from "@/lib/base";

export default function SearchContent() {
  const query = (useSearchParams().get("q") ?? "").trim();
  useEffect(() => {
    if (!query) document.title = "Search – RISE";
    else {
      const found = searchCatalog(query);
      document.title = `Search: ${found.products.length + found.pages.length} results found for "${query}" – RISE`;
    }
  }, [query]);
  const { products, pages } = searchCatalog(query);
  const empty = query === "";
  const noResults = !empty && products.length + pages.length === 0;

  return (
    <>
      <section className="shopify-section section">
        <div className={`template-search listing-search-section ${empty ? "template-search--empty" : ""}`}>
          <div className="template-search__header page-width">
            <h1 className="h2 center">Search results</h1>
            <div className="template-search__search">
              <form action={withBase("/search")} method="get" role="search" className="search">
                <div className="field">
                  <input
                    className="search__input field__input"
                    id="Search-In-Template"
                    type="search"
                    name="q"
                    defaultValue={query}
                    placeholder="Search"
                    autoCorrect="off"
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                  />
                  <label className="field__label" htmlFor="Search-In-Template">
                    Search
                  </label>
                  <input name="options[prefix]" type="hidden" value="last" />
                  <button type="reset" className={`reset__button field__button ${query ? "" : "hidden"}`} aria-label="Clear search term">
                    <IconReset />
                  </button>
                  <button type="submit" className="search__button field__button" aria-label="Search">
                    <IconSearch />
                  </button>
                </div>
              </form>
            </div>
            {noResults ? (
              <p role="status">
                No results found for “{query}”. Check the spelling or use a different word or phrase.
              </p>
            ) : null}
          </div>
          {!empty && !noResults ? (
            <div>
              <ListingGrid
                key={query}
                products={products}
                pages={pages}
                sortOptions={SEARCH_SORT_OPTIONS}
                defaultSort="relevance"
                mode="search"
                resetHref={`/search?q=${encodeURIComponent(query)}`}
                drawerClass="drawer--open-"
              />
            </div>
          ) : null}
        </div>
      </section>
      <Newsletter />
    </>
  );
}
