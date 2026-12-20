import type { Metadata } from "next";
import { ThemeHtml } from "@/components/content/ThemeHtml";
import { blogNews } from "@/components/content/pages";
import "@/components/content/vendor/component-article-card.css";
import "@/components/content/vendor/section-main-blog.css";

export const metadata: Metadata = { title: blogNews.title };

export default function BlogNewsPage() {
  return <ThemeHtml id="blog-news" html={blogNews.html} />;
}
