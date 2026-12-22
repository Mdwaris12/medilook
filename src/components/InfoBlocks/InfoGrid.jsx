import Reveal from "@/components/Shared/Reveal";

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

// Note: "Secure Payments" and "24/7 Support" were replaced — the site has no
// online payment, and business hours are Mon–Sat.
const ITEMS = [
  {
    title: "Fast Delivery",
    text: "Quick, safe shipping across India",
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
    title: "Quality Assured",
    text: "Certified, tested medical equipment",
    icon: (
      <svg {...icon}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    title: "Quick Quotes",
    text: "Best price on WhatsApp in minutes",
    icon: (
      <svg {...icon}>
        <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5z" />
        <line x1="8" y1="10" x2="16" y2="10" />
        <line x1="8" y1="14" x2="13" y2="14" />
      </svg>
    ),
  },
  {
    title: "Expert Support",
    text: "Help choosing the right product",
    icon: (
      <svg {...icon}>
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
  },
];

function InfoGrid() {
  return (
    <Reveal as="section" className="info-strip" aria-label="Why buy from us">
      <ul className="info-grid">
        {ITEMS.map((item, i) => (
          <li className="info-item reveal-item" key={item.title} style={{ "--i": i }}>
            <div className="info-icon">{item.icon}</div>
            <div>
              <h2 className="info-title">{item.title}</h2>
              <p className="info-text">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export default InfoGrid;