"use client";

import { useQuote } from "@/context/QuoteContext";
import { WhatsAppIcon } from "@/components/Header/icons";

export default function HeroQuoteButton() {
  const { openQuote } = useQuote();

  return (
    <button
      type="button"
      className="hero-btn hero-btn-whatsapp"
      onClick={() => openQuote(null)}
    >
      <WhatsAppIcon />
      Get Quote on WhatsApp
    </button>
  );
}
