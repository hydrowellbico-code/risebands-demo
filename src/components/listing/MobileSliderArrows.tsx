"use client";

import { useEffect, useRef, useState } from "react";

/** Prev/next arrows for the mobile featured-collection slider (splide arrows under the slides). */
export function MobileSliderArrows() {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const list = () => ref.current?.closest(".splide")?.querySelector<HTMLUListElement>(".splide__list") ?? null;

  useEffect(() => {
    const ul = ref.current?.closest(".splide")?.querySelector<HTMLUListElement>(".splide__list");
    if (!ul) return;
    const update = () => setEdges({ start: ul.scrollLeft <= 1, end: ul.scrollLeft + ul.clientWidth >= ul.scrollWidth - 1 });
    update();
    ul.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      ul.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const ul = list();
    const item = ul?.firstElementChild as HTMLElement | null;
    if (ul && item) ul.scrollBy({ left: dir * (item.offsetWidth + 15), behavior: "smooth" });
  };

  return (
    <div className="listing-mobile-arrows small-up-hide" ref={ref}>
      <button type="button" aria-label="Previous slide" disabled={edges.start} onClick={() => step(-1)}>
        <svg viewBox="0 0 10 6" aria-hidden="true" focusable="false" style={{ transform: "rotate(90deg)" }}>
          <path fillRule="evenodd" clipRule="evenodd" d="M9.354.646a.5.5 0 00-.708 0L5 4.293 1.354.646a.5.5 0 00-.708.708l4 4a.5.5 0 00.708 0l4-4a.5.5 0 000-.708z" fill="currentColor" />
        </svg>
      </button>
      <button type="button" aria-label="Next slide" disabled={edges.end} onClick={() => step(1)}>
        <svg viewBox="0 0 10 6" aria-hidden="true" focusable="false" style={{ transform: "rotate(-90deg)" }}>
          <path fillRule="evenodd" clipRule="evenodd" d="M9.354.646a.5.5 0 00-.708 0L5 4.293 1.354.646a.5.5 0 00-.708.708l4 4a.5.5 0 00.708 0l4-4a.5.5 0 000-.708z" fill="currentColor" />
        </svg>
      </button>
    </div>
  );
}
