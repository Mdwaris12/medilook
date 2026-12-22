import Link from "next/link";
import Reveal from "@/components/Shared/Reveal";
import GetQuoteButton from "@/components/GetQuote/GetQuoteButton";
import { WhatsAppIcon } from "@/components/Header/icons";

const icon = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const STEPS = [
  {
    title: "Choose your product",
    text: "Browse our catalogue of medical equipment, lab tools and disposables, or search for exactly what you need.",
    icon: (
      <svg {...icon}>
        <circle cx="11" cy="11" r="7" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    title: "Get a quote on WhatsApp",
    text: "Tap Get Quote — the product details are sent to our team, who reply with the best price and availability.",
    icon: <WhatsAppIcon width={28} height={28} />,
  },
  {
    title: "Fast, safe delivery",
    text: "Confirm your order and we pack and ship it securely to your clinic, lab or hospital.",
    icon: (
      <svg {...icon}>
        <rect x="1" y="3" width="15" height="13" rx="1" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <Reveal as="section" className="hiw-section" aria-labelledby="hiw-title">
      <div className="hiw-head reveal-item">
        <p className="section-eyebrow">Simple process</p>
        <h2 id="hiw-title" className="section-title">
          How It Works
        </h2>
        <p className="section-sub">No cart, no checkout — just tell us what you need and get the best price in minutes.</p>
      </div>

      <ol className="hiw-steps">
        {STEPS.map((s, i) => (
          <li key={s.title} className="hiw-step reveal-item" style={{ "--i": i + 1 }}>
            <span className="hiw-number" aria-hidden="true">
              0{i + 1}
            </span>
            <div className="hiw-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>

      <div className="hiw-actions reveal-item" style={{ "--i": 4 }}>
        <GetQuoteButton className="hiw-btn hiw-btn-whatsapp">
          <WhatsAppIcon />
          Get a Quote Now
        </GetQuoteButton>
        <Link href="/shop" className="hiw-btn hiw-btn-outline">
          Browse Products
        </Link>
      </div>
    </Reveal>
  );
}