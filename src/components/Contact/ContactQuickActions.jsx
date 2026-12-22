"use client";

import { useQuote } from "@/context/QuoteContext";
import { WhatsAppIcon, PhoneIcon } from "@/components/Header/icons";
import { siteConfig } from "@/config/site";

export default function ContactQuickActions() {
  const { openQuote } = useQuote();

  return (
    <div className="ct-quick">
      <p className="ct-quick-title">Fastest way to reach us</p>
      <div className="ct-quick-buttons">
        <button type="button" className="ct-btn ct-btn-whatsapp" onClick={() => openQuote(null)}>
          <WhatsAppIcon width={20} height={20} />
          Chat on WhatsApp
        </button>
        <a href={`tel:${siteConfig.contact.phone}`} className="ct-btn ct-btn-call">
          <PhoneIcon width={18} height={18} />
          Call Now
        </a>
      </div>
    </div>
  );
}