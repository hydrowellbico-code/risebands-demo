import { createElement } from "react";
import type { HtmlNode } from "./data";

/**
 * Renders one element of the original theme markup: the root tag keeps its exact attributes
 * (so `.product__info-container > *` style child selectors still match) and the inner HTML is
 * injected verbatim.
 */
export function RawNode({ node, extra }: { node: HtmlNode; extra?: Record<string, unknown> }) {
  return createElement(node.tag, {
    ...node.props,
    ...extra,
    suppressHydrationWarning: true,
    dangerouslySetInnerHTML: { __html: node.html },
  });
}

/** Inline `<style>` block(s) copied from the theme section, merged into one tag. */
export function RawStyle({ css }: { css: string }) {
  const blocks = [...css.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]);
  const inner = blocks.length ? blocks.join("\n") : css;
  if (!inner.trim()) return null;
  return <style dangerouslySetInnerHTML={{ __html: inner }} />;
}
