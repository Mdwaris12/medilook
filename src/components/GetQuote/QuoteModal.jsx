"use client";

import { useEffect } from "react";
import { siteConfig } from "@/config/site";
import { buildQuoteMessage, whatsappLink } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import "./getQuote.css";

export default function QuoteModal({ product, onClose }) {
  const message = buildQuoteMessage(product);

  // Close on ESC and lock background scroll
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="quote-overlay" onClick={onClose}>
      <div
        className="quote-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="quote-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <h3 id="quote-title">Get a Quote</h3>
        {product?.name && <p className="quote-product">{product.name}</p>}
        <p className="quote-sub">Choose a number to chat with us on WhatsApp</p>

        <div className="quote-options">
          {siteConfig.whatsappNumbers.map((n) => (
            <a
              key={n.number}
              className="quote-option"
              href={whatsappLink(n.number, message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent("whatsapp_open", { team: n.label, product_name: product?.name || "General enquiry" });
                onClose();
              }}
            >
              <span className="quote-wa-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" width="22" height="22" fill="currentColor">
                  <path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.5.7 4.9 2 7L3 29l6.6-2.2c2 1.1 4.2 1.7 6.4 1.7 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1.3 1.3-3.8-.3-.4c-1.1-1.8-1.7-3.8-1.7-5.9C5.3 9.8 10.1 5 16 5s10.7 4.8 10.7 10.6S21.9 26.2 16 26.2zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.8 5 .8.4 1.4.6 1.9.7.8.3 1.6.2 2.2.1.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" />
                </svg>
              </span>
              <span className="quote-option-text">
                <strong>{n.label}</strong>
                <small>+{n.number.replace(/^(\d{2})(\d{5})(\d+)$/, "$1 $2 $3")}</small>
              </span>
            </a>
          ))}
        </div>

        <a className="quote-call" href={`tel:${siteConfig.contact.phone}`}>
          Or call us: {siteConfig.contact.phoneDisplay}
        </a>
      </div>
    </div>
  );
}