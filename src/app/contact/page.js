import ContactForm from "@/components/Contact/ContactForm";
import ContactQuickActions from "@/components/Contact/ContactQuickActions";
import JsonLd from "@/components/Shared/JsonLd";
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon } from "@/components/Header/icons";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata = buildMetadata({
  title: "Contact Us – Request a Quote",
  description:
    "Contact Medilook for medical equipment and disposables. Call +91 9871021104, chat on WhatsApp or send a quote request. Located in Tughlakabad Extension, New Delhi.",
  path: "/contact",
});

export default function ContactPage() {
  const { contact, name } = siteConfig;
  const { address } = contact;
  const fullAddress = `${address.street}, ${address.city} ${address.postalCode}, India`;

  // Google Maps embed by address — no API key needed.
  // To pin the exact spot, replace with the "Embed a map" link from Google Maps.
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;

  return (
    <div className="ct-page">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />

      {/* HEADER */}
      <section className="ct-hero">
        <p className="section-eyebrow">Contact us</p>
        <h1 className="ct-title">Let&apos;s talk about what you need</h1>
        <p className="ct-sub">
          Send us your requirement or chat with our team on WhatsApp — we reply with the best price and availability.
        </p>
      </section>

      <div className="ct-grid">
        {/* LEFT: CONTACT DETAILS */}
        <aside className="ct-details">
          <ContactQuickActions />

          <ul className="ct-list">
            <li>
              <span className="ct-icon">
                <PhoneIcon width={20} height={20} />
              </span>
              <div>
                <h2>Call us</h2>
                <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
              </div>
            </li>
            <li>
              <span className="ct-icon">
                <MailIcon width={20} height={20} />
              </span>
              <div>
                <h2>Email us</h2>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </div>
            </li>
            <li>
              <span className="ct-icon">
                <MapPinIcon width={20} height={20} />
              </span>
              <div>
                <h2>Visit us</h2>
                <address>
                  {address.street}, {address.city} – {address.postalCode}
                </address>
                <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="ct-directions">
                  Get directions →
                </a>
              </div>
            </li>
            {contact.businessHours && (
              <li>
                <span className="ct-icon">
                  <ClockIcon width={20} height={20} />
                </span>
                <div>
                  <h2>Business hours</h2>
                  <p>{contact.businessHours}</p>
                </div>
              </li>
            )}
          </ul>
        </aside>

        {/* RIGHT: FORM */}
        <section className="ct-form-card" aria-labelledby="ct-form-title">
          <h2 id="ct-form-title">Request a Quote</h2>
          <p>Fill in the form and one of our team members will get back to you shortly.</p>
          <ContactForm />
        </section>
      </div>

      {/* MAP */}
      <section className="ct-map" aria-label={`${name} location on the map`}>
        <iframe
          src={mapSrc}
          title={`${name} location`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </div>
  );
}