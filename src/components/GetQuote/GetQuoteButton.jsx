"use client";

import { useQuote } from "@/context/QuoteContext";

/** Kisi bhi existing button class ke saath use karo — design same rahega */
export default function GetQuoteButton({ product, className = "", children = "Get Quote" }) {
  const { openQuote } = useQuote();

  return (
    <button
      type="button"
      className={className}
      onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
        openQuote(product);
      }}
    >
      {children}
    </button>
  );
}
