"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

const PLACEHOLDER = "/placeholder.svg";

function Icon({ name }) {
  const paths = {
    left: <polyline points="15 18 9 12 15 6" />,
    right: <polyline points="9 18 15 12 9 6" />,
    close: (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ),
    zoom: (
      <>
        <circle cx="11" cy="11" r="7" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
        <line x1="11" y1="8" x2="11" y2="14" />
        <line x1="8" y1="11" x2="14" y2="11" />
      </>
    ),
  };
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export default function ProductGallery({ images = [], name }) {
  const list = images.length ? images : [{ src: PLACEHOLDER, alt: name }];
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const touchX = useRef(null);
  const many = list.length > 1;

  const go = useCallback((dir) => setActive((i) => (i + dir + list.length) % list.length), [list.length]);

  // Lightbox: keyboard controls + background scroll lock
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [lightbox, go]);

  // Swipe left / right on touch screens
  const swipe = {
    onTouchStart: (e) => (touchX.current = e.touches[0].clientX),
    onTouchEnd: (e) => {
      if (touchX.current === null || !many) return;
      const dx = e.changedTouches[0].clientX - touchX.current;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      touchX.current = null;
    },
  };

  const current = list[active];

  return (
    <div className="pd-gallery">
      <div className="pd-main" {...swipe}>
        <button
          type="button"
          className="pd-main-btn"
          onClick={() => setLightbox(true)}
          aria-label="Open image in full screen"
        >
          <Image
              key={current.src}
              className="pd-main-img"
              src={current.src}
              alt={current.alt || name}
              width={900}
              height={900}
              sizes="(max-width: 991px) 100vw, 55vw"
              priority={active === 0}
            />
          <span className="pd-zoom-hint" aria-hidden="true">
            <Icon name="zoom" />
          </span>
        </button>

        {many && (
          <>
            <button type="button" className="pd-nav pd-nav-prev" onClick={() => go(-1)} aria-label="Previous image">
              <Icon name="left" />
            </button>
            <button type="button" className="pd-nav pd-nav-next" onClick={() => go(1)} aria-label="Next image">
              <Icon name="right" />
            </button>
            <span className="pd-counter">
              {active + 1} / {list.length}
            </span>
          </>
        )}
      </div>

      {many && (
        <div className="pd-thumbs">
          {list.map((img, i) => (
            <button
              key={img.src + i}
              type="button"
              className={`pd-thumb ${i === active ? "active" : ""}`}
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === active}
            >
              <Image src={img.src} alt="" width={84} height={84} sizes="84px" />
            </button>
          ))}
        </div>
      )}

      {/* LIGHTBOX — rendered into <body> so no parent (sticky gallery, header) can sit above it */}
      {lightbox &&
        createPortal(
          <div
            className="pd-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${name} images`}
            onClick={() => setLightbox(false)}
            {...swipe}
          >
            <button type="button" className="pd-lb-close" onClick={() => setLightbox(false)} aria-label="Close">
              <Icon name="close" />
            </button>

            <img
              key={current.src}
              className="pd-lb-img"
              src={current.src}
              alt={current.alt || name}
              onClick={(e) => e.stopPropagation()}
            />

            {many && (
              <>
                <button
                  type="button"
                  className="pd-lb-nav pd-lb-prev"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(-1);
                  }}
                  aria-label="Previous image"
                >
                  <Icon name="left" />
                </button>
                <button
                  type="button"
                  className="pd-lb-nav pd-lb-next"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(1);
                  }}
                  aria-label="Next image"
                >
                  <Icon name="right" />
                </button>
                <span className="pd-lb-counter">
                  {active + 1} / {list.length}
                </span>
              </>
            )}
          </div>,
          document.body,
        )}
    </div>
  );
}