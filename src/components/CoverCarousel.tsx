"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type Labels = {
  region: string;
  prev: string;
  next: string;
  goTo: string;
  swipeHint: string;
};

/**
 * Native horizontal scroll-snap carousel for the e-book covers.
 * Children must be the <li> cards; their markup and styling are left untouched.
 */
export default function CoverCarousel({
  count,
  labels,
  children,
}: {
  count: number;
  labels: Labels;
  children: ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [visible, setVisible] = useState<boolean[]>(() =>
    Array.from({ length: count }, (_, i) => i < 3),
  );
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const track = trackRef.current;
    const list = listRef.current;
    if (!track || !list) return;
    const box = track.getBoundingClientRect();
    const cards = Array.from(list.children) as HTMLElement[];
    setVisible(
      cards.map((card) => {
        const r = card.getBoundingClientRect();
        return r.left >= box.left - 2 && r.right <= box.right + 2;
      }),
    );
    setAtStart(track.scrollLeft <= 2);
    setAtEnd(track.scrollLeft >= track.scrollWidth - track.clientWidth - 2);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [update]);

  const behavior = (): ScrollBehavior =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  const scrollToCard = (index: number) => {
    const track = trackRef.current;
    const card = listRef.current?.children[index];
    if (!track || !card) return;
    const left =
      card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    track.scrollTo({ left, behavior: behavior() });
  };

  const step = (dir: 1 | -1) => {
    const first = visible.indexOf(true);
    const target = Math.min(count - 1, Math.max(0, (first === -1 ? 0 : first) + dir));
    scrollToCard(target);
  };

  return (
    <div className="carousel">
      <div
        ref={trackRef}
        className="carousel__track"
        role="region"
        aria-roledescription="carousel"
        aria-label={labels.region}
        tabIndex={0}
      >
        <ul ref={listRef} className="materials__covers">
          {children}
        </ul>
      </div>

      <div className="carousel__nav">
        <div className="carousel__arrows">
          <button
            type="button"
            className="carousel__arrow"
            aria-label={labels.prev}
            onClick={() => step(-1)}
            disabled={atStart}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            className="carousel__arrow"
            aria-label={labels.next}
            onClick={() => step(1)}
            disabled={atEnd}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <ol className="carousel__dots">
          {visible.map((on, i) => (
            <li key={i}>
              <button
                type="button"
                className={`carousel__dot${on ? " carousel__dot--on" : ""}`}
                aria-label={`${labels.goTo} ${i + 1} / ${count}`}
                aria-current={on ? "true" : undefined}
                onClick={() => scrollToCard(i)}
              />
            </li>
          ))}
        </ol>

        <span className="carousel__hint" aria-hidden="true" title={labels.swipeHint}>
          →
        </span>
      </div>
    </div>
  );
}
