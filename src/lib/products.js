import "server-only";
import { getVariations } from "./woocommerce";

// =====================================================
//  Price helpers — variable product ka DEFAULT variation price
//  (WooCommerce backend me jo default set hai) dikhate hain.
// =====================================================

function matchesDefault(variation, defaults) {
  return defaults.every((d) =>
    variation.attributes?.some(
      (a) =>
        (a.id === d.id || a.name?.toLowerCase() === d.name?.toLowerCase()) &&
        String(a.option).toLowerCase() === String(d.option).toLowerCase()
    )
  );
}

function priceFields(src) {
  return {
    price: src?.price || "",
    regular_price: src?.regular_price || "",
    sale_price: src?.sale_price || "",
  };
}

/** Ek product ka display price nikalta hai (variable ho to default variation) */
export async function resolveDisplayPrice(product, variations) {
  if (product?.type !== "variable") return priceFields(product);

  const vars = variations ?? (await getVariations(product.id));
  const defaults = product.default_attributes || [];
  let chosen = null;

  if (defaults.length && vars.length) {
    chosen = vars.find((v) => matchesDefault(v, defaults)) || null;
  }
  // default set nahi hai to WooCommerce ka price (lowest) use karo
  if (!chosen) return priceFields(product);
  return priceFields(chosen);
}

/** Product list me har product ke saath display price jod deta hai */
export async function withDisplayPrices(products = []) {
  return Promise.all(
    products.map(async (p) => ({ ...p, display: await resolveDisplayPrice(p) }))
  );
}

/**
 * Client components ko poora product object bhejne ki jagah
 * chhota object bhejte hain — page halka + fast rehta hai.
 */
export function toCardProduct(p) {
  const display = p.display || priceFields(p);
  const image = p.images?.[0]?.src || "";
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    type: p.type,
    image,
    images: image ? [{ src: image, alt: p.images?.[0]?.alt || p.name }] : [],
    price: display.price,
    regular_price: display.regular_price,
    sale_price: display.sale_price,
    stock_status: p.stock_status,
    categories: (p.categories || []).map((c) => ({ id: c.id, name: c.name, slug: c.slug })),
  };
}

export const stripHtml = (html = "") =>
  html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#8211;|&ndash;/g, "–")
    .replace(/&#8217;|&rsquo;/g, "’")
    .replace(/&[a-z0-9#]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();

export const truncate = (text = "", max = 160) =>
  text.length <= max ? text : text.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
