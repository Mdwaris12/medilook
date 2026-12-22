"use client";

import { useEffect, useState } from "react";
import { useQuote } from "@/context/QuoteContext";
import { WhatsAppIcon } from "@/components/Header/icons";

// Show the button only after the visitor scrolls past the first screen —
// at the top of the page the navbar already has a Get Quote button.
const SHOW_AFTER_PX = 400;

export default function WhatsAppFloat() {
  const { openQuote } = useQuote();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`wa-float ${visible ? "is-visible" : ""}`}
      onClick={() => openQuote(null)}
      aria-label="Chat on WhatsApp for a quote"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <WhatsAppIcon width={28} height={28} />
      <span className="wa-float-label">Need help? Chat with us</span>
    </button>
  );
}