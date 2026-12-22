import Reveal from "@/components/Shared/Reveal";
import GetQuoteButton from "@/components/GetQuote/GetQuoteButton";
import { WhatsAppIcon, PhoneIcon } from "@/components/Header/icons";
import { siteConfig } from "@/config/site";

const POINTS = ["Special pricing on bulk orders", "Dedicated sales support", "Delivery across India"];

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function BulkOrders() {
  const { contact } = siteConfig;

  return (
    <Reveal as="section" className="bulk-section" aria-labelledby="bulk-title">
      <div className="bulk-card reveal-item">
        <span className="bulk-ring bulk-ring-1" aria-hidden="true" />
        <span className="bulk-ring bulk-ring-2" aria-hidden="true" />

        <div className="bulk-content">
          <p className="bulk-eyebrow">For hospitals &amp; institutions</p>
          <h2 id="bulk-title" className="bulk-title">
            Ordering in bulk? Get special pricing.
          </h2>

          <ul className="bulk-points">
            {POINTS.map((p) => (
              <li key={p}>
                <span className="bulk-check">
                  <CheckIcon />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="bulk-actions">
          <GetQuoteButton className="bulk-btn bulk-btn-whatsapp">
            <WhatsAppIcon />
            Request Bulk Quote
          </GetQuoteButton>
          <a href={`tel:${contact.phone}`} className="bulk-btn bulk-btn-call">
            <PhoneIcon width={18} height={18} />
            {contact.phoneDisplay}
          </a>
        </div>
      </div>
    </Reveal>
  );
}