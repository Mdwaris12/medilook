"use client";

import { useQuote } from "@/context/QuoteContext";
import { WhatsAppIcon } from "@/components/Header/icons";

export default function FooterQuoteButton() {
  const { openQuote } = useQuote();

  return (
    <button type="button" className="ft-quote-btn" onClick={() => openQuote(null)}>
      <WhatsAppIcon />
      Get a Quote on WhatsApp
    </button>
  );
}