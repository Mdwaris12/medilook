import Image from "next/image";
import Link from "next/link";
import HeroQuoteButton from "./HeroQuoteButton";

const STATS = [
  { value: "10+", label: "Years Experience" },
  { value: "5k+", label: "Happy Customers" },
  { value: "250+", label: "Products" },
];

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function Hero() {
  return (
    <section className="hero">
      {/* Photo (right side, fades into the background) */}
      <div className="hero-media" aria-hidden="true">
        <Image src="/newbanereimage.jpg" alt="" fill priority sizes="(max-width: 991px) 100vw, 62vw" />
      </div>

      {/* Decorative background */}
      <span className="hero-blob hero-blob-1" aria-hidden="true" />
      <span className="hero-blob hero-blob-2" aria-hidden="true" />
      <span className="hero-dots" aria-hidden="true" />

      {/* Content */}
      <div className="hero-content">
        <p className="hero-tag">
          <span className="hero-tag-dot" aria-hidden="true" />
          Premium Medical Supplies
        </p>

        <h1 className="hero-title">
          Quality Equipment For <span className="hero-highlight">Better Healthcare</span>
        </h1>

        <p className="hero-text">
          Find certified medical devices, lab tools, surgical instruments and hospital disposables —
          with trusted delivery across India.
        </p>

        <div className="hero-actions">
          <Link href="/shop" className="hero-btn hero-btn-primary">
            Explore Products
            <ArrowIcon />
          </Link>
          <HeroQuoteButton />
        </div>

        <ul className="hero-stats">
          {STATS.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Hero;