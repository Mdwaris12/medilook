import Link from "next/link";
import { siteConfig } from "@/config/site";
import NewsletterForm from "./NewsletterForm";

function FooterTop() {
  const { contact } = siteConfig;

  return (
    <div className="footer-top">
      <div className="ft-col">
        <h3 className="ft-title">About Us</h3>
        <p className="ft-text">
          We provide high-quality medical equipment with safe &amp; reliable global delivery.
        </p>
        <p className="ft-text">Email: {contact.email}</p>
        <p className="ft-text">Phone: {contact.phoneDisplay}</p>
      </div>

      <div className="ft-col">
        <h3 className="ft-title">Quick Links</h3>
        <ul className="ft-links">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/shop">Shop</Link></li>
          <li><Link href="/about">About Us</Link></li>
          <li><Link href="/contact">Contact Us</Link></li>
        </ul>
      </div>

      <div className="ft-col">
        <h3 className="ft-title">Support</h3>
        <ul className="ft-links">
          <li><Link href="/contact">Request a Quote</Link></li>
          <li><a href={`tel:${contact.phone}`}>Call Us</a></li>
          <li><a href={`mailto:${contact.email}`}>Email Us</a></li>
        </ul>
      </div>

      <div className="ft-col">
        <h3 className="ft-title">Newsletter</h3>
        <p className="ft-text">Subscribe to get updates &amp; offers</p>
        <NewsletterForm />
      </div>
    </div>
  );
}

export default FooterTop;