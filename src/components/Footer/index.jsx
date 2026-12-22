import Image from "next/image";
import Link from "next/link";
import FooterQuoteButton from "./FooterQuoteButton";
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon, ArrowRightIcon } from "@/components/Header/icons";
import { getCategories } from "@/lib/woocommerce";
import { siteConfig } from "@/config/site";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

// Server component: categories come from WooCommerce (cached),
// which also gives search engines links to every category page.
export default async function Footer() {
  const { contact, social, name } = siteConfig;
  const { address } = contact;
  const categories = (await getCategories())
    .filter((c) => c.slug !== "uncategorized" && c.count > 0)
    .slice(0, 6);
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-top">
        {/* BRAND */}
        <div className="ft-col ft-brand">
          <Link href="/" className="ft-logo" aria-label={`${name} home`}>
            <Image src="/medilogo.png" alt={`${name} logo`} width={49} height={40} />
          </Link>
          <p className="ft-text">
            Certified medical equipment, surgical instruments, lab tools and hospital disposables —
            supplied across India with quick quotes on WhatsApp.
          </p>
          <FooterQuoteButton />

          {social.length > 0 && (
            <ul className="ft-social">
              {social.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                    {s.name.charAt(0)}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* QUICK LINKS */}
        <nav className="ft-col" aria-label="Footer quick links">
          <h3 className="ft-title">Quick Links</h3>
          <ul className="ft-links">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>
                  <ArrowRightIcon />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* CATEGORIES (hidden if WooCommerce returns none) */}
        {categories.length > 0 && (
          <nav className="ft-col" aria-label="Product categories">
            <h3 className="ft-title">Categories</h3>
            <ul className="ft-links">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link href={`/product-category/${c.slug}`}>
                    <ArrowRightIcon />
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* CONTACT */}
        <div className="ft-col">
          <h3 className="ft-title">Get in Touch</h3>
          <ul className="ft-contact">
            <li>
              <MapPinIcon />
              <address>
                {address.street}, {address.city} – {address.postalCode}
              </address>
            </li>
            <li>
              <PhoneIcon />
              <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
            </li>
            <li>
              <MailIcon />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            {contact.businessHours && (
              <li>
                <ClockIcon />
                <span>{contact.businessHours}</span>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {year} {name}. All Rights Reserved.
        </p>

        <div className="fb-links">
          <a href="#">Terms &amp; Conditions</a>
          <a href="#">Privacy Policy</a>
          <a href="https://anwarali.netlify.app" target="_blank" rel="noopener" className="fb-dev">
            Developed by <span>Anwar Ali</span>
          </a>
        </div>
      </div>
    </footer>
  );
}