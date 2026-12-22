import Script from "next/script";
import { GA_ID } from "@/lib/analytics";

// Loads Google Analytics 4 after the page becomes interactive.
// Page views on client-side navigation are tracked by GA4's
// "Enhanced measurement → Page changes based on browser history events" (on by default).
export default function Analytics() {
  if (!GA_ID) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
    </>
  );
}