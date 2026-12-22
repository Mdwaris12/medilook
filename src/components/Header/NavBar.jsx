"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SearchBox from "./SearchBox";
import { MenuIcon, CloseIcon, PhoneIcon, MailIcon, WhatsAppIcon } from "./icons";
import { useQuote } from "@/context/QuoteContext";
import { siteConfig } from "@/config/site";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { openQuote } = useQuote();
  const { contact } = siteConfig;

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Close the drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock page scroll while the drawer is open, close it with ESC
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // General enquiry (no specific product) — opens WhatsApp / number picker
  const handleQuote = () => {
    setMobileOpen(false);
    openQuote(null);
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="navbar" aria-label="Main navigation">
        <div className="navbar-inner">
          {/* LOGO */}
          <Link href="/" className="logo" aria-label={`${siteConfig.name} home`}>
            <Image src="/medilogo.png" alt={`${siteConfig.name} logo`} width={54} height={44} priority />
          </Link>

          {/* RIGHT SIDE: menu + search + Get Quote */}
          <div className="nav-right">
            {/* DESKTOP MENU */}
            <ul className="menu">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={isActive(l.href) ? "active" : ""}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* ACTIONS */}
            <div className="actions">
              {/* SEARCH (desktop) */}
              <div className="desktop-search">
                <SearchBox />
              </div>

              {/* GET QUOTE (WhatsApp) */}
              <button type="button" className="quote-btn" onClick={handleQuote}>
                <WhatsAppIcon />
                <span className="quote-btn-text">Get Quote</span>
              </button>

              {/* HAMBURGER */}
              <button
                type="button"
                className="hamburger"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                <MenuIcon />
              </button>
            </div>
          </div>
        </div>

        {/* SEARCH (tablet & mobile — full-width row under the navbar) */}
        <div className="mobile-search">
          <SearchBox />
        </div>
      </nav>

      {/* ================= MOBILE DRAWER ================= */}
      <div
        className={`mobile-overlay ${mobileOpen ? "open" : ""}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      <aside
        id="mobile-menu"
        className={`mobile-menu ${mobileOpen ? "open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-menu-head">
          <Link href="/" className="logo" onClick={() => setMobileOpen(false)}>
            <Image src="/medilogo.png" alt={`${siteConfig.name} logo`} width={46} height={38} />
          </Link>
          <button type="button" className="menu-close" onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <CloseIcon />
          </button>
        </div>

        <ul className="mobile-links">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={isActive(l.href) ? "active" : ""} onClick={() => setMobileOpen(false)}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <button type="button" className="quote-btn mobile-quote-btn" onClick={handleQuote}>
          <WhatsAppIcon />
          <span>Get Quote on WhatsApp</span>
        </button>

        <div className="mobile-section mobile-contact">
          <p className="mobile-section-title">Contact</p>
          <a href={`tel:${contact.phone}`}>
            <PhoneIcon /> {contact.phoneDisplay}
          </a>
          <a href={`mailto:${contact.email}`}>
            <MailIcon /> {contact.email}
          </a>
        </div>
      </aside>
    </>
  );
}

export default NavBar;