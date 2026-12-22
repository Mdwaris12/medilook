/* =====================================================
   CSS — all imported here, in the SAME ORDER the original
   Vite app loaded them. This keeps the cascade (and the
   design) identical to the original site.
===================================================== */
import "@/components/Header/topbar.css";
import "@/components/Header/searchBox.css";
import "@/components/Header/header.css";
import "@/components/HeroBanner/hero.css";
import "@/components/CategoryGrid/categoryGrid.css";
import "@/components/InfoBlocks/infoGrid.css";
import "@/components/ProductSlider/productSlider.css";
import "@/components/ProductCard/productCard.css";
import "@/components/PromoBanners/promoBanner.css";
import "@/components/HomeSections/homeSections.css";
import "@/styles/pages/Shop.css";
import "@/styles/pages/ProductDetails.css";
import "@/styles/pages/Contact.css";
import "@/styles/pages/About.css";
import "@/components/Footer/footer.css";
import "@/components/GetQuote/getQuote.css";
import "@/styles/globals.css";

import { Plus_Jakarta_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "./providers";
import JsonLd from "@/components/Shared/JsonLd";
import WhatsAppFloat from "@/components/GetQuote/WhatsAppFloat";
import Analytics from "@/components/Shared/Analytics";
import { siteConfig } from "@/config/site";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

// Self-hosted by Next.js at build time (no request to Google from the browser)
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Medical Equipment",
  formatDetection: { telephone: true, email: true, address: true },
  icons: { icon: "/medilogo.png", apple: "/medilogo.png" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_IN",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [{ url: siteConfig.defaultOgImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.defaultOgImage],
  },
  robots: { index: true, follow: true },
  // Add your Google Search Console verification code here:
  // verification: { google: "XXXXXXXX" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#00b7d4",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}