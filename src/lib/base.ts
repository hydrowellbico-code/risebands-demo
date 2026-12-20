/** GitHub Pages serves the static export under /risebands-demo/. Raw <a>, <form> and HTML strings need it. */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const withBase = <T,>(url: T): T => {
  if (typeof url !== "string" || !url.startsWith("/") || url.startsWith("//")) return url;
  if (BASE && (url === BASE || url.startsWith(`${BASE}/`))) return url;
  return `${BASE}${url}` as T;
};

/** next/link adds basePath itself: strip it when the href already carries it. */
export const withoutBase = (url: string) => (BASE && url.startsWith(`${BASE}/`) ? url.slice(BASE.length) : url);
