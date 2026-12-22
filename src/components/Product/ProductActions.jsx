"use client";

import { useEffect, useState } from "react";
import { useQuote } from "@/context/QuoteContext";
import { WhatsAppIcon, PhoneIcon } from "@/components/Header/icons";
import { formatINR } from "@/components/Shared/Price";
import { siteConfig } from "@/config/site";

const MAX_QTY = 9999;

// Quantity selector + Get Quote / Call buttons, and a sticky bar on mobile.
// The chosen quantity is added to the WhatsApp message.
export default function ProductActions({ product }) {
  const { openQuote } = useQuote();
  const [qty, setQty] = useState(1);
  const { phone } = siteConfig.contact;

  const clamp = (n) => Math.min(MAX_QTY, Math.max(1, Number.isFinite(n) ? Math.round(n) : 1));
  const quote = () => openQuote({ ...product, qty });

  // Lets the page CSS make room for the sticky bar (and hide the floating button)
  useEffect(() => {
    document.body.classList.add("has-sticky-bar");
    return () => document.body.classList.remove("has-sticky-bar");
  }, []);

  return (
    <>
      <div className="pd-qty-row">
        <span className="pd-qty-label" id="qty-label">
          Quantity
        </span>
        <div className="pd-qty" role="group" aria-labelledby="qty-label">
          <button type="button" onClick={() => setQty((q) => clamp(q - 1))} aria-label="Decrease quantity" disabled={qty <= 1}>
            −
          </button>
          <input
            type="number"
            inputMode="numeric"
            min="1"
            max={MAX_QTY}
            value={qty}
            onChange={(e) => setQty(clamp(parseInt(e.target.value, 10)))}
            aria-label="Quantity"
          />
          <button type="button" onClick={() => setQty((q) => clamp(q + 1))} aria-label="Increase quantity">
            +
          </button>
        </div>
      </div>

      <div className="pd-actions">
        <button type="button" className="pd-quote-btn" onClick={quote}>
          <WhatsAppIcon width={20} height={20} />
          Get Quote on WhatsApp
        </button>
        <a className="pd-call-btn" href={`tel:${phone}`}>
          <PhoneIcon width={18} height={18} />
          Call Now
        </a>
      </div>

      {/* Sticky bar (mobile only, shown via CSS) */}
      <div className="pd-sticky-bar">
        <div className="pd-sticky-info">
          <span className="pd-sticky-name">{product.name}</span>
          <span className="pd-sticky-price">{product.price ? `₹${formatINR(product.price)}` : "Price on request"}</span>
        </div>
        <a className="pd-sticky-call" href={`tel:${phone}`} aria-label="Call now">
          <PhoneIcon width={20} height={20} />
        </a>
        <button type="button" className="pd-sticky-quote" onClick={quote}>
          <WhatsAppIcon width={18} height={18} />
          Get Quote
        </button>
      </div>
    </>
  );
}