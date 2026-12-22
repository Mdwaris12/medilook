"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ProductCard from "@/components/ProductCard/ProductCard";

const AUTOPLAY_MS = 3500;

function Chevron({ dir }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {dir === "left" ? <polyline points="15 18 9 12 15 6" /> : <polyline points="9 18 15 12 9 6" />}
    </svg>
  );
}

export default function SliderTrack({ products, heading, viewAll }) {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // Width of one card + gap, read from the DOM so it matches every breakpoint
  const step = () => {
    const track = trackRef.current;
    const item = track?.querySelector(".slider-item");
    if (!track || !item) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return item.getBoundingClientRect().width + gap;
  };

  const updateEdges = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    setAtStart(t.scrollLeft <= 4);
    setAtEnd(t.scrollLeft + t.clientWidth >= t.scrollWidth - 4);
  }, []);

  const scrollByCards = (dir) => {
    trackRef.current?.scrollBy({ left: dir * step(), behavior: "smooth" });
  };

  // Autoplay: next card every few seconds, back to the start at the end
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      const t = trackRef.current;
      if (!t) return;
      if (t.scrollLeft + t.clientWidth >= t.scrollWidth - 4) {
        t.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        t.scrollBy({ left: step(), behavior: "smooth" });
      }
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused]);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges]);

  return (
    <>
      <div className="slider-header">
        {heading}

        <div className="slider-controls">
          <button
            type="button"
            className="slider-arrow"
            onClick={() => scrollByCards(-1)}
            disabled={atStart}
            aria-label="Previous products"
          >
            <Chevron dir="left" />
          </button>
          <button
            type="button"
            className="slider-arrow"
            onClick={() => scrollByCards(1)}
            disabled={atEnd}
            aria-label="Next products"
          >
            <Chevron dir="right" />
          </button>
          {viewAll}
        </div>
      </div>

      {/* Pause autoplay while the user hovers, focuses or touches the slider */}
      <div
        className="slider-track"
        ref={trackRef}
        onScroll={updateEdges}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
      >
        {products.map((product) => (
          <div className="slider-item" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </>
  );
}