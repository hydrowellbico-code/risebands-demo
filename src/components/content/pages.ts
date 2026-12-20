import pages from "@/data/pages.json";
import extra from "@/data/content-extra.json";

export type ThemePage = { title: string; html: string };

const themePages = pages as Record<string, ThemePage>;

/** Handles of the theme (non-builder) pages served by /pages/[handle]. */
export const themePageHandles = Object.keys(themePages);

export const getThemePage = (handle: string): ThemePage | undefined =>
  Object.hasOwn(themePages, handle) ? themePages[handle] : undefined;

export const blogNews = (extra as Record<string, ThemePage>)["blog-news"];
export const notFoundPage = (extra as Record<string, ThemePage>)["404"];
