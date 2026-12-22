import { siteConfig, absoluteUrl } from "@/config/site";

// =====================================================
//  SEO helpers — metadata + JSON-LD structured data
// =====================================================

/** Common metadata builder for every page */
export function buildMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  images,
  noindex = false,
  type = "website",
} = {}) {
  const url = absoluteUrl(path);
  const ogImages = (images?.length ? images : [siteConfig.defaultOgImage]).map(
    (src) => ({
      url: src,
    }),
  );

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title: title || siteConfig.title,
      description,
      siteName: siteConfig.name,
      locale: "en_IN",
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: title || siteConfig.title,
      description,
      images: ogImages.map((i) => i.url),
    },
    robots: noindex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
  };
}

/** Private pages (cart, login, account) — excluded from search indexing */
export const privatePageMetadata = (title) => ({
  title,
  robots: { index: false, follow: false },
});

// ---------------- JSON-LD ----------------

export function organizationJsonLd() {
  const { contact } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "MedicalBusiness"],
    "@id": absoluteUrl("/#organization"),
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.logo),
    image: absoluteUrl(siteConfig.defaultOgImage),
    email: contact.email,
    telephone: contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.street,
      addressLocality: contact.address.city,
      addressRegion: contact.address.region,
      postalCode: contact.address.postalCode,
      addressCountry: contact.address.country,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: contact.phone,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    ...(siteConfig.social.length
      ? { sameAs: siteConfig.social.map((s) => s.url) }
      : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: { "@id": absoluteUrl("/#organization") },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: absoluteUrl("/shop?search={search_term_string}"),
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function productJsonLd(product, { description, price }) {
  const availability =
    product.stock_status === "instock"
      ? "https://schema.org/InStock"
      : product.stock_status === "onbackorder"
        ? "https://schema.org/BackOrder"
        : "https://schema.org/OutOfStock";

  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    url: absoluteUrl(`/product/${product.slug}`),
    image: (product.images || []).map((i) => i.src),
    description,
    sku: product.sku || String(product.id),
    category: product.categories?.[0]?.name,
    brand: { "@type": "Brand", name: siteConfig.name },
  };

  if (price) {
    data.offers = {
      "@type": "Offer",
      url: data.url,
      priceCurrency: "INR",
      price: String(price),
      availability,
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": absoluteUrl("/#organization") },
    };
  }

  if (Number(product.rating_count) > 0) {
    data.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: product.average_rating,
      reviewCount: product.rating_count,
    };
  }
  return data;
}

export function itemListJsonLd(products, path) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    url: absoluteUrl(path),
    numberOfItems: products.length,
    itemListElement: products.slice(0, 50).map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absoluteUrl(`/product/${p.slug}`),
      name: p.name,
    })),
  };
}
