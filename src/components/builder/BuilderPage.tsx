import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import pages from "@/data/builder-pages.json";
import { BuilderRuntime } from "./BuilderRuntime";
import "./builder.css";
import { withBase } from "@/lib/base";

type BuilderInfo = { kind: "replo" | "gempages"; title: string; fonts: string[]; themeChrome: boolean };

const index = pages as Record<string, BuilderInfo>;

export const builderHandles = (kind?: BuilderInfo["kind"]) =>
  Object.keys(index).filter((handle) => !kind || index[handle].kind === kind);

export const isBuilderPage = (handle: string) => handle in index;

export const getBuilderPage = (handle: string): BuilderInfo | undefined => index[handle];

const decode = (text: string) =>
  text
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");

/** Page title without the "– RISE" suffix (the root layout template adds it back). */
export function builderTitle(handle: string) {
  const info = index[handle];
  if (!info) return undefined;
  return decode(info.title)
    .replace(/\s+/g, " ")
    .replace(/\s*–\s*RISE\s*$/, "")
    .trim();
}

export function builderMetadata(handle: string): Metadata {
  const title = builderTitle(handle);
  return title ? { title } : {};
}

function readFragment(handle: string) {
  // handle is validated against builder-pages.json before it reaches the filesystem
  return fs.readFileSync(path.join(process.cwd(), "src", "data", "builder", `${handle}.html`), "utf8");
}

/**
 * Renders a Replo / GemPages advertorial captured from risebands.com.
 * Replo pages sit inside the store chrome (their own CSS hides the theme header/footer, like the original);
 * GemPages pages are rendered by the (bare) routes and get their own <main>.
 */
export function BuilderPage({ handle }: { handle: string }) {
  const info = index[handle];
  if (!info) return null;
  const html = readFragment(handle);
  const id = `builder-${info.kind}`;
  const fonts = info.fonts.map((href) => (
    <link key={href} rel="stylesheet" href={withBase(href)} precedence="default" />
  ));
  if (info.kind === "gempages") {
    return (
      <>
        {fonts}
        <main
          id="MainContent"
          className="content-for-layout focus-none builder-page builder-page--gempages"
          role="main"
          tabIndex={-1}
          data-builder-root={handle}
          dangerouslySetInnerHTML={{ __html: html }}
        />
        <BuilderRuntime handle={handle} />
      </>
    );
  }
  return (
    <>
      {fonts}
      <div id={id} className="builder-page builder-page--replo" data-builder-root={handle} dangerouslySetInnerHTML={{ __html: html }} />
      <BuilderRuntime handle={handle} />
    </>
  );
}

export default BuilderPage;
