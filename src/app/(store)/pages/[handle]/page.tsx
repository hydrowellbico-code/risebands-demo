import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BuilderPage, builderHandles, builderMetadata, getBuilderPage } from "@/components/builder/BuilderPage";
import { ThemeHtml } from "@/components/content/ThemeHtml";
import { getThemePage, themePageHandles } from "@/components/content/pages";
import "@/components/content/vendor/kaching-bundles.css";
import "@/components/content/vendor/podc-kaching-rendered.css";
import "@/components/content/vendor/judgeme-widget_v3_theme_leex.css";
import "@/components/content/vendor/judgeme-widget_v3_base.css";
import "@/components/content/vendor/judgeme-widget_v3_main.css";
import "@/components/content/vendor/judgeme-widget_v3_media.css";
import "@/components/content/vendor/podc-judgeme-rendered.css";
import "@/components/content/vendor/podc-judgeme-layout.css";
import "@/components/content/vendor/component-pickup-availability.css";

/** Theme pages + Replo advertorials (GemPages handles are served by the (bare) routes). */
export function generateStaticParams() {
  return [...themePageHandles, ...builderHandles("replo")].map((handle) => ({ handle }));
}

export async function generateMetadata({ params }: PageProps<"/pages/[handle]">): Promise<Metadata> {
  const { handle } = await params;
  if (getBuilderPage(handle)?.kind === "replo") return builderMetadata(handle);
  const page = getThemePage(handle);
  return page ? { title: page.title } : {};
}

export default async function Page({ params }: PageProps<"/pages/[handle]">) {
  const { handle } = await params;
  if (getBuilderPage(handle)?.kind === "replo") return <BuilderPage handle={handle} />;
  const page = getThemePage(handle);
  if (!page) notFound();
  return <ThemeHtml id={`page-${handle}`} html={page.html} />;
}
