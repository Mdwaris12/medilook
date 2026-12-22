// Small wrapper around Google Analytics 4 (gtag).
// Does nothing when GA is not configured (NEXT_PUBLIC_GA_ID missing) or not loaded yet.

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

export function trackEvent(name, params = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}