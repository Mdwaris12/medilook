"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const BANNERS = [
  {
    id: "thermometer",
    side: "left", // text side — the photo sits on the opposite side
    tag: "Health Care",
    title: "Measure Human Body Temperature",
    text: "Accurate, contactless infrared thermometers for clinics, hospitals and homes.",
    href: "/shop?search=thermometer",
    image: "/1.jpg",
    imageAlt: "Doctor checking temperature with an infrared thermometer",
  },
  {
    id: "mask",
    side: "right",
    tag: "Three Layers",
    title: "New Nano Tech Face Mask",
    text: "Three-layer nano-fibre filtration with all-day breathable comfort.",
    href: "/shop?search=mask",
    image: "/2.jpg",
    imageAlt: "Woman wearing a three-layer protective face mask",
  },
];

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function PromoBanner() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // Reveal animation: starts when the section scrolls into view
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`promo-wrapper ${visible ? "is-visible" : ""}`}
      aria-label="Featured offers"
    >
      {BANNERS.map((b, i) => (
        <article
          key={b.id}
          className={`promo-box promo-text-${b.side}`}
          style={{ "--delay": `${i * 0.18}s` }}
        >
          {/* Photo (anchored to the side opposite the text) */}
          <div className="promo-media">
            <Image
              src={b.image}
              alt={b.imageAlt}
              fill
              sizes="(max-width: 991px) 100vw, 50vw"
            />
          </div>

          {/* Decorative glow blobs */}
          <span className="promo-blob promo-blob-1" aria-hidden="true" />
          <span className="promo-blob promo-blob-2" aria-hidden="true" />

          {/* Light sweep on hover */}
          <span className="promo-shine" aria-hidden="true" />

          {/* Content */}
          <div className="promo-info">
            <span className="promo-tag">
              <span className="promo-tag-dot" aria-hidden="true" />
              {b.tag}
            </span>

            <h3 className="promo-heading">{b.title}</h3>
            <p className="promo-text">{b.text}</p>

            <Link href={b.href} className="promo-btn">
              Shop Now
              <ArrowIcon />
            </Link>

            <div className="promo-badge">
              <Image
                src="/covid-icon.png"
                alt=""
                width={26}
                height={26}
                aria-hidden="true"
              />
              Coronavirus protection
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export default PromoBanner;
