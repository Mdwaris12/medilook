// =====================================================
//  SITE CONFIG — all business details are controlled from here
// =====================================================

export const siteConfig = {
  name: "Medilook",
  legalName: "Medilook",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://medilook.in").replace(
    /\/$/,
    "",
  ),
  logo: "/medilogo.png",
  defaultOgImage: "/newbanereimage.jpg",

  title:
    "Medilook | Medical Equipment & Hospital Disposables Supplier in India",
  description:
    "Medilook supplies certified medical equipment, surgical instruments, lab tools and hospital disposables across India. Get a quick quote on WhatsApp.",
  keywords: [
    "medical equipment supplier",
    "medical disposables",
    "hospital disposables",
    "surgical instruments",
    "medical devices online India",
    "lab equipment",
    "medical supplies New Delhi",
    "Medilook",
  ],

  contact: {
    phoneDisplay: "+91 9871021104",
    phoneDisplay: "+91 9315823468",
    phone: "+919871021104",
    phone: "+919315823468",
    email: "info@medilook.in",
    address: {
      street: "RZ-1415/28 Tugalkabad Extension",
      city: "New Delhi",
      region: "Delhi",
      postalCode: "110019",
      country: "IN",
    },
    // Shown in the footer
    businessHours: "Mon – Sat, 10:00 AM – 7:00 PM",
  },

  // -----------------------------------------------
  // GET QUOTE — WhatsApp numbers (with country code, without +)
  // 1 number  -> WhatsApp opens directly
  // 2+ numbers -> a popup lets the customer choose
  // -----------------------------------------------
  whatsappNumbers: [
    { label: "Sales Team", number: "919315823468" },
    { label: "Support Team", number: "919871021104" },
  ],

  // Social profiles — leave empty to hide the icons in the footer.
  // Example: { name: "Instagram", url: "https://www.instagram.com/medilook" }
  social: [],
};

export const absoluteUrl = (path = "/") =>
  `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
