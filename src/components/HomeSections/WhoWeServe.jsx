import Reveal from "@/components/Shared/Reveal";

const icon = {
  width: 30,
  height: 30,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const AUDIENCES = [
  {
    title: "Hospitals",
    text: "Critical-care equipment and high-volume disposables for wards and ICUs.",
    icon: (
      <svg {...icon}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
      </svg>
    ),
  },
  {
    title: "Clinics & Nursing Homes",
    text: "Everyday diagnostic devices and consumables for smooth patient care.",
    icon: (
      <svg {...icon}>
        <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
        <path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4" />
        <circle cx="20" cy="10" r="2" />
      </svg>
    ),
  },
  {
    title: "Diagnostic Labs",
    text: "Lab instruments, tools and supplies for accurate, reliable results.",
    icon: (
      <svg {...icon}>
        <path d="M9 2v6L4 18a2 2 0 0 0 1.8 3h12.4a2 2 0 0 0 1.8-3L15 8V2" />
        <line x1="8" y1="2" x2="16" y2="2" />
        <line x1="6.5" y1="14" x2="17.5" y2="14" />
      </svg>
    ),
  },
  {
    title: "Pharmacies & Distributors",
    text: "Reliable stock of medical supplies at competitive prices for resale.",
    icon: (
      <svg {...icon}>
        <path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z" />
        <polyline points="3.3 7 12 12 20.7 7" />
        <line x1="12" y1="22" x2="12" y2="12" />
      </svg>
    ),
  },
];

export default function WhoWeServe() {
  return (
    <Reveal as="section" className="wws-section" aria-labelledby="wws-title">
      <div className="wws-head reveal-item">
        <p className="section-eyebrow">Who we serve</p>
        <h2 id="wws-title" className="section-title">
          Trusted by Healthcare Professionals
        </h2>
        <p className="section-sub">From single clinics to large hospitals — we supply the equipment that keeps care running.</p>
      </div>

      <ul className="wws-grid">
        {AUDIENCES.map((a, i) => (
          <li key={a.title} className="wws-card reveal-item" style={{ "--i": i + 1 }}>
            <div className="wws-icon">{a.icon}</div>
            <h3>{a.title}</h3>
            <p>{a.text}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}