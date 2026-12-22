"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { siteConfig } from "@/config/site";
import { buildQuoteMessage, whatsappLink } from "@/lib/whatsapp";
import QuoteModal from "@/components/GetQuote/QuoteModal";
import { trackEvent } from "@/lib/analytics";

// =====================================================
//  GET QUOTE — a single popup shared across the whole site.
//  Call useQuote().openQuote(product) from anywhere.
// =====================================================

const QuoteContext = createContext(null);

export function QuoteProvider({ children }) {
  const [product, setProduct] = useState(null);
  const [open, setOpen] = useState(false);

  const openQuote = useCallback((p = null) => {
    const numbers = siteConfig.whatsappNumbers;

    // Analytics: every Get Quote click (with the product, if any)
    trackEvent("get_quote_click", {
      product_name: p?.name || "General enquiry",
      product_id: p?.id || "",
      quantity: p?.qty || 1,
      page_path: window.location.pathname,
    });

    // Only one number — skip the popup and open WhatsApp directly
    if (numbers.length === 1) {
      trackEvent("whatsapp_open", { team: numbers[0].label, product_name: p?.name || "General enquiry" });
      window.open(whatsappLink(numbers[0].number, buildQuoteMessage(p)), "_blank", "noopener");
      return;
    }
    setProduct(p);
    setOpen(true);
  }, []);

  const closeQuote = useCallback(() => setOpen(false), []);

  return (
    <QuoteContext.Provider value={{ openQuote, closeQuote }}>
      {children}
      {open && <QuoteModal product={product} onClose={closeQuote} />}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used inside QuoteProvider");
  return ctx;
}