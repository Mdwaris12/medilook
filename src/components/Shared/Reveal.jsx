"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fades its content up when it scrolls into view (once).
 * Usage: <Reveal as="section" className="my-section">...</Reveal>
 * Children can use the CSS variable --i for staggered delays.
 */
export default function Reveal({ as: Tag = "div", className = "", children, threshold = 0.15, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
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
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <Tag ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}