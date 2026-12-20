import type { Metadata } from "next";
import { Suspense } from "react";
import SearchContent from "./SearchContent";

// Static export: the ?q= query string is read in the browser (SearchContent).
export const metadata: Metadata = { title: "Search" };

export default function SearchPage() {
  return (
    <Suspense fallback={null}>
      <SearchContent />
    </Suspense>
  );
}
