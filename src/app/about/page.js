import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/Shared/JsonLd";
import Reveal from "@/components/Shared/Reveal";
import GetQuoteButton from "@/components/GetQuote/GetQuoteButton";
import WhoWeServe from "@/components/HomeSections/WhoWeServe";
import BulkOrders from "@/components/HomeSections/BulkOrders";
import { WhatsAppIcon } from "@/components/Header/icons";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Us – Trusted Medical Equipment Supplier",
  description:
    "Medilook is a New Delhi based supplier of quality medical equipment, safety products and healthcare disposables with 10+ years of experience and 5k+ happy customers.",
  path: "/about",
});

const icon = {
  width: 26,
  height: 26,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const STATS = [
  { value: "10+", label: "Years of experience" },
  { value: "5k+", label: "Happy customers" },
  { value: "250+", label: "Products" },
  { value: "Pan-India", label: "Delivery" },
];

const STORY_POINTS = [
  "Certified, quality-checked equipment",
  "Medical devices, lab tools and disposables in one place",
  "Personal support on WhatsApp and phone",
];

const REASONS = [
  {
    title: "Fast Delivery",
    text: "Quick, safe and reliable shipping to clinics, labs and hospitals across India.",
    icon: (
      <svg {...icon}>
        <rect x="1" y="3" width="15" height="13" rx="1" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Quality Assurance",
    text: "Every product passes strict quality checks and meets recognised standards.",
    icon: (
      <svg {...icon}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    title: "Expert Support",
    text: "Our team helps you choose the right product and answers questions quickly.",
    icon: (
      <svg {...icon}>
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
  },
  {
    title: "Best Prices",
    text: "Competitive quotes on every order, with special pricing for bulk buyers.",
    icon: (
      <svg {...icon}>
        <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z" />
        <circle cx="7" cy="7" r="1.5" />
      </svg>
    ),
  },
];

export default function AboutPage() {
  return (
    <div className="ab-page">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }])} />

      {/* HEADER */}
      <section className="ab-hero">
        <p className="section-eyebrow">About us</p>
        <h1 className="ab-title">Trusted medical equipment supplier in New Delhi</h1>
        <p className="ab-sub">
          We supply quality medical equipment, safety products and healthcare disposables to clinics, labs and
          hospitals across India.
        </p>
      </section>

      {/* STORY */}
      <Reveal as="section" className="ab-story" aria-labelledby="ab-story-title">
        <div className="ab-story-media reveal-item">
          <Image
            src="/about.jpg"
            alt="Medilook medical equipment and healthcare supplies"
            width={570}
            height={570}
            sizes="(max-width: 991px) 100vw, 45vw"
          />
          <div className="ab-badge">
            <strong>10+</strong>
            <span>Years serving healthcare</span>
          </div>
        </div>

        <div className="ab-story-text reveal-item" style={{ "--i": 1 }}>
          <p className="section-eyebrow">Who we are</p>
          <h2 id="ab-story-title" className="section-title">
            Quality you can trust, service you can count on
          </h2>
          <p>
            We are dedicated to providing high-quality medical equipment, safety products and healthcare essentials to
            keep patients and professionals protected.
          </p>
          <p>
            Our mission is to deliver trust, reliability and unmatched product quality. Every product we offer passes
            strict quality checks to ensure maximum safety.
          </p>

          <ul className="ab-points">
            {STORY_POINTS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          <div className="ab-actions">
            <Link href="/shop" className="ab-btn ab-btn-dark">
              Explore Products
            </Link>
            <GetQuoteButton className="ab-btn ab-btn-whatsapp">
              <WhatsAppIcon />
              Get a Quote
            </GetQuoteButton>
          </div>
        </div>
      </Reveal>

      {/* STATS */}
      <Reveal as="section" className="ab-stats" aria-label="Medilook in numbers">
        <ul>
          {STATS.map((s, i) => (
            <li key={s.label} className="reveal-item" style={{ "--i": i }}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      {/* WHY CHOOSE US */}
      <Reveal as="section" className="ab-why" aria-labelledby="ab-why-title">
        <div className="ab-why-head reveal-item">
          <p className="section-eyebrow">Why choose us</p>
          <h2 id="ab-why-title" className="section-title">
            What makes Medilook different
          </h2>
        </div>

        <ul className="ab-why-grid">
          {REASONS.map((r, i) => (
            <li key={r.title} className="ab-why-card reveal-item" style={{ "--i": i + 1 }}>
              <div className="ab-why-icon">{r.icon}</div>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      {/* Shared home sections */}
      <WhoWeServe />
      <BulkOrders />
    </div>
  );
}