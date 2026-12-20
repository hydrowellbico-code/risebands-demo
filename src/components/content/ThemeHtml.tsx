import { ContentBehaviors } from "./ContentBehaviors";
import { withBase } from "@/lib/base";

const MATERIAL_SYMBOLS =
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200";

/**
 * Theme section markup captured from risebands.com (scripts stripped, assets local),
 * rendered as-is inside <main>, with the theme/app behaviours re-attached client side.
 */
/** Lazy images the apps fill in with JS (data-src only, no src) get their src server side. */
const withImageSources = (html: string) =>
  html.replace(/<img\b(?![^>]*\ssrc=)([^>]*?)\sdata-src="([^"]+)"/g, '<img$1 src="$2" data-src="$2"');

export function ThemeHtml({ id, html }: { id: string; html: string }) {
  html = withImageSources(html);
  return (
    <>
      {/* icon font the original template loads for its "material-symbols-outlined" icons */}
      {html.includes("material-symbols-outlined") && <link rel="stylesheet" href={withBase(MATERIAL_SYMBOLS)} precedence="default" />}
      <div id={id} className="theme-html" style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} />
      <ContentBehaviors rootId={id} />
    </>
  );
}
