"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Review, Reviews } from "./data";
import "./judgeme.css";
import "./reviews.css";
import { withBase } from "@/lib/base";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function Stars({ score, className = "" }: { score: number; className?: string }) {
  return (
    <span className={className}>
      {Array.from({ length: 5 }, (_, i) => {
        const v = score - i;
        const cls = v >= 0.75 ? "jdgm--on" : v >= 0.25 ? "jdgm--half" : "jdgm--off";
        return <span key={i} className={`jdgm-star ${cls}`}></span>;
      })}
    </span>
  );
}

const formatDate = (iso: string) => {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d.getUTCMonth() + 1)}/${pad(d.getUTCDate())}/${d.getUTCFullYear()}`;
};

const plain = (html: string) => html.replace(/<[^>]+>/g, "").trim();

/** Bodies longer than this get "…" + "Read more"; whole paragraphs are kept up to this length (matches the live widget). */
const LIMIT = 500;

function truncate(html: string) {
  const paragraphs = html.match(/<p>[\s\S]*?<\/p>/g) ?? [html];
  let total = 0;
  const kept: string[] = [];
  for (const p of paragraphs) {
    const len = plain(p).length;
    if (total + len > LIMIT && kept.length) break;
    kept.push(p);
    total += len;
  }
  return kept.join("");
}

function ReviewCard({ review }: { review: Review }) {
  const [expanded, setExpanded] = useState(false);
  const long = plain(review.body).length > LIMIT && truncate(review.body) !== review.body;
  const shopApp = review.source === "review_written_in_shop_app";
  return (
    <div
      className="jdgm-rev jdgm-divider-top jdgm--leex-done-setup"
      data-verified-buyer={review.verified}
      data-review-id={review.id}
    >
      <div className="jdgm-rev__header">
        <div className="jdgm-rev__header-top">
          <Stars score={review.rating} className="jdgm-rev__rating" />
          <time className="jdgm-rev__timestamp" dateTime={review.date}>
            {formatDate(review.date)}
          </time>
        </div>
        <div className="jdgm-rev__author-row">
          <span className="jdgm-rev__author">{review.author}</span>
          {review.verified ? (
            shopApp ? (
              <span className="jdgm-rev__shop-verified">Verified by Shop</span>
            ) : (
              <span className="jdgm-rev__buyer-badge">Verified</span>
            )
          ) : null}
        </div>
      </div>
      {/* Judge.me "leex" order: header, photos (first one full width, the rest as 48px thumbnails), then text */}
      {review.pics.length ? (
        <div className="jdgm-rev__pics">
          {review.pics.map((src, i) => (
            <a key={src} className="jdgm-rev__pic-link" href={withBase(src)} target="_blank" rel="nofollow noreferrer">
              <img className="jdgm-rev__pic-img" alt={`${review.author} review photo ${i + 1}`} src={src} loading="lazy" />
            </a>
          ))}
        </div>
      ) : null}
      <div className="jdgm-rev__content">
        <b className="jdgm-rev__title">{review.title}</b>
        {/* live markup: kept paragraphs, then "... <p></p>" and the Read more link inside the body */}
        <div className="jdgm-rev__body">
          <div
            className="jdgm-rev__body-text"
            dangerouslySetInnerHTML={{ __html: expanded || !long ? review.body : `${truncate(review.body)}

... <p></p>` }}
          />
          {long && !expanded ? (
            <a className="jdgm-rev__body-read-more" tabIndex={0} role="button" aria-label="Read more" onClick={() => setExpanded(true)}>
              Read more
            </a>
          ) : null}
        </div>
        {shopApp ? <div className="jdgm-rev__transparency">Review written in Shop App</div> : null}
      </div>
    </div>
  );
}

const columnsFor = (width: number) => (width >= 992 ? 3 : width >= 768 ? 2 : 1);

/** Reviews revealed per "Load More" click (the widget's data-per-page). */
const PER_PAGE = 10;

type SortKey = "most-recent" | "highest-rating" | "lowest-rating" | "pictures-first" | "videos-first" | "most-helpful";

const byDate = (a: Review, b: Review) => b.date.localeCompare(a.date);

/** Captured reviews keep their server order; the rest follow newest-first, as Judge.me serves them. */
function sortReviews(reviews: Review[], captured: number, sort: SortKey) {
  const head = reviews.slice(0, captured);
  const tail = reviews.slice(captured).sort(byDate);
  switch (sort) {
    case "most-recent":
    case "videos-first": // no review has a video
      return [...reviews].sort(byDate);
    case "highest-rating":
      return [...reviews].sort((a, b) => b.rating - a.rating || byDate(a, b));
    case "lowest-rating":
      return [...reviews].sort((a, b) => a.rating - b.rating || byDate(a, b));
    case "pictures-first":
      return [...head, ...tail.filter((r) => r.pics.length), ...tail.filter((r) => !r.pics.length)];
    default:
      return [...head, ...tail];
  }
}

type StoredReviews = { count: number; reviews: Review[] } | { sameAs: string };

/** All reviews fetched from the live widget by scripts/fetch_reviews.py, served from /public. */
async function loadAllReviews(handle: string): Promise<Review[]> {
  const res = await fetch(`/risebands-demo/data/reviews/${handle}.json`);
  if (!res.ok) return [];
  const data: StoredReviews = await res.json();
  return "sameAs" in data ? loadAllReviews(data.sameAs) : data.reviews;
}

/**
 * Judge.me review widget (v3 "leex" theme): summary + histogram header, sort bar,
 * masonry review cards, "Load More". Built from the captured widget data.
 */
export function JudgeMeReviews({
  reviews,
  handle,
  productId,
  productTitle,
  props,
}: {
  reviews: Reviews;
  handle: string;
  productId: number;
  productTitle: string;
  props: Record<string, unknown>;
}) {
  const captured = reviews.reviews;
  const [fetched, setFetched] = useState<Review[] | null>(null);
  const [sort, setSort] = useState<SortKey>("pictures-first");
  const [visible, setVisible] = useState(captured.length);
  const [loading, setLoading] = useState(false);

  const all = useMemo(() => {
    const seen = new Set(captured.map((r) => r.id));
    return [...captured, ...(fetched ?? []).filter((r) => !seen.has(r.id))];
  }, [captured, fetched]);
  const list = useMemo(
    () => sortReviews(all, captured.length, sort).slice(0, visible),
    [all, captured.length, sort, visible],
  );
  const total = fetched ? all.length : reviews.count;

  const ensureLoaded = async () => {
    if (fetched) return;
    setLoading(true);
    try {
      setFetched(await loadAllReviews(handle));
    } finally {
      setLoading(false);
    }
  };

  const loadMore = async () => {
    await ensureLoaded();
    setVisible((v) => v + PER_PAGE);
  };

  const changeSort = async (value: SortKey) => {
    await ensureLoaded();
    setSort(value);
    setVisible(PER_PAGE);
  };
  const [columns, setColumns] = useState(3);
  const [order, setOrder] = useState<number[][]>(() => [0, 1, 2].map((c) => list.map((_, i) => i).filter((i) => i % 3 === c)));
  const measureRef = useRef<HTMLDivElement>(null);

  // masonry: next card goes into the currently shortest column, like the Judge.me script
  useIsoLayoutEffect(() => {
    const layout = () => {
      const root = measureRef.current;
      if (!root) return;
      const count = columnsFor(window.innerWidth);
      const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-measure-index]"));
      const heights: number[] = [];
      cards.forEach((card) => (heights[Number(card.dataset.measureIndex)] = card.offsetHeight));
      const cols: number[][] = Array.from({ length: count }, () => []);
      const totals = new Array(count).fill(0);
      list.forEach((_, i) => {
        const c = totals.indexOf(Math.min(...totals));
        cols[c].push(i);
        totals[c] += (heights[i] ?? 0) + 16;
      });
      setColumns(count);
      setOrder(cols);
    };
    layout();
    const images = Array.from(measureRef.current?.querySelectorAll("img") ?? []);
    images.forEach((img) => img.addEventListener("load", layout));
    window.addEventListener("resize", layout);
    return () => {
      images.forEach((img) => img.removeEventListener("load", layout));
      window.removeEventListener("resize", layout);
    };
  }, [list]);

  const { style, ...rest } = props as { style?: React.CSSProperties };
  const maxCount = Math.max(...reviews.histogram.map((h) => h.frequency), 1);

  return (
    <section {...rest} style={style}>
      <div className="page-width">
        <div className="shopify-block shopify-app-block">
          <div style={{ clear: "both" }}></div>
          <div
            id="judgeme_product_reviews"
            className="jdgm-widget jdgm-review-widget jdgm--done-setup-widget jdgm--leex-script-loaded"
            data-product-title={productTitle}
            data-id={productId}
            data-widget="review"
            style={{ maxWidth: 1200, margin: "0 auto" }}
          >
            <div className="jdgm-rev-widg" data-average-rating={reviews.average} data-number-of-reviews={reviews.count}>
              <div className="jdgm-rev-widg__header">
                <h2 className="jdgm-rev-widg__title">Customer Reviews</h2>
                <div className="jdgm-rev-widg__header-row">
                  <div className="jdgm-rev-widg__summary">
                    <div className="jdgm-rev-widg__summary-stars">
                      <Stars score={reviews.average} className="jdgm-rev-widg__summary-stars-img" />
                      <span className="jdgm-rev-widg__summary-average">{reviews.average.toFixed(2)} out of 5</span>
                    </div>
                    <div className="jdgm-rev-widg__summary-text">
                      Based on {reviews.count} reviews
                      <svg className="jdgm-verified-icon" viewBox="0 0 16 16" aria-hidden="true">
                        <rect x="1" y="2" width="13" height="13" rx="2" fill="#53c3a4" />
                        <path d="M4.2 8.3 6.8 11 14.5 2.5" fill="none" stroke="#fff" strokeWidth="1.8" />
                        <path d="M6.8 11 14.5 2.5" fill="none" stroke="#53c3a4" strokeWidth="0.8" />
                      </svg>
                    </div>
                  </div>
                  <div className="jdgm-histogram">
                    {reviews.histogram.map((row) => (
                      <div key={row.rating} className="jdgm-histogram__row" data-rating={row.rating}>
                        <Stars score={row.rating} className="jdgm-histogram__star" />
                        <div className="jdgm-histogram__bar">
                          <div
                            className="jdgm-histogram__bar-content"
                            style={{
                              width: `${row.frequency ? Math.max(2, (row.frequency / maxCount) * 100) : 0}%`,
                              opacity: 0.35 + 0.65 * (row.frequency / maxCount),
                            }}
                          ></div>
                        </div>
                        <div className="jdgm-histogram__frequency">{row.frequency}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="jdgm-rev-widg__sort-wrapper">
                <label className="jdgm-sort-dropdown-wrapper">
                  <select
                    className="jdgm-sort-dropdown"
                    aria-label="Sort dropdown"
                    value={sort}
                    onChange={(e) => changeSort(e.target.value as SortKey)}
                  >
                    <option value="most-recent">Most Recent</option>
                    <option value="highest-rating">Highest Rating</option>
                    <option value="lowest-rating">Lowest Rating</option>
                    <option value="pictures-first">Pictures First</option>
                    <option value="videos-first">Videos First</option>
                    <option value="most-helpful">Most Helpful</option>
                  </select>
                </label>
              </div>
              <div className="jdgm-rev-widg__body">
                <div className="jdgm-rev-widg__reviews" ref={measureRef} data-columns={columns}>
                  {order.map((col, c) => (
                    <div key={c} className="jdgm-rev-widg__column">
                      {/* the column order is recomputed after render; skip indexes from a longer previous list */}
                      {col.filter((i) => i < list.length).map((i) => (
                        <div key={list[i].id} data-measure-index={i}>
                          <ReviewCard review={list[i]} />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
                {total > list.length ? (
                  <div className="jdgm-paginate">
                    <button
                      type="button"
                      className="jdgm-btn jdgm-btn--solid jdgm-paginate__load-more"
                      onClick={loadMore}
                      disabled={loading}
                    >
                      Load More
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
