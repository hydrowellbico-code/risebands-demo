import { ThemeHtml } from "@/components/content/ThemeHtml";
import { notFoundPage } from "@/components/content/pages";

/** Theme 404 template ("404 / Page not found / Continue shopping" + newsletter). */
export default function NotFound() {
  return (
    <>
      <title>404 Not Found – RISE</title>
      <ThemeHtml id="not-found" html={notFoundPage.html} />
    </>
  );
}
