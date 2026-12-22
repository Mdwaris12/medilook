import "server-only";

// =====================================================
//  WooCommerce REST client — runs ON THE SERVER ONLY.
//  The consumer key/secret never reach the browser.
// =====================================================

// Strips accidental quotes/whitespace copied into .env.local
const clean = (value = "") => value.trim().replace(/^["']|["']$/g, "");

const API_URL = clean(process.env.WC_API_URL) || "https://app.medilook.in/wp-json/wc/v3";
const CK = clean(process.env.WC_CONSUMER_KEY);
const CS = clean(process.env.WC_CONSUMER_SECRET);

const DEFAULT_REVALIDATE = 300; // 5 min ISR cache

const KEYS_MISSING = !CK || !CS;

// Startup log: confirms which credentials were loaded (masked)
console.log(
  `[woocommerce] API: ${API_URL} | key: ${CK ? CK.slice(0, 7) + "..." + CK.slice(-4) : "MISSING"} | secret: ${CS ? "loaded" : "MISSING"}`
);

/**
 * Low level fetch.
 * @param {string} path  e.g. "/products"
 * @param {object} params query params
 * @param {object} opts  { revalidate, cache, tags, withMeta }
 */
export async function wcFetch(path, params = {}, opts = {}) {
  if (KEYS_MISSING) {
    throw new Error(
      "WC_CONSUMER_KEY / WC_CONSUMER_SECRET are missing. Add them to .env.local " +
        "(project root, next to package.json, without NEXT_PUBLIC_ or VITE_ prefix) " +
        "and restart the dev server."
    );
  }

  const url = new URL(`${API_URL}${path}`);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, String(v));
  });

  // Keys are sent as query params (same as the original React code).
  // Many hosts (Apache/cPanel/LiteSpeed) strip the "Authorization" header,
  // which makes Basic Auth fail with 401. This call runs only on the server,
  // so the keys are never exposed to the browser.
  url.searchParams.set("consumer_key", CK);
  url.searchParams.set("consumer_secret", CS);

  const fetchOpts = { headers: { Accept: "application/json" } };
  if (opts.cache === "no-store") fetchOpts.cache = "no-store";
  else fetchOpts.next = { revalidate: opts.revalidate ?? DEFAULT_REVALIDATE, tags: opts.tags };

  const res = await fetch(url.toString(), fetchOpts);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    const hint =
      res.status === 401
        ? " (keys were sent but rejected: check that the key is not revoked, has Read permission, and belongs to an Administrator / Shop Manager)"
        : "";
    throw new Error(`WooCommerce ${res.status} on ${path}${hint}: ${text.slice(0, 200)}`);
  }

  const data = await res.json();
  if (opts.withMeta) {
    return { data, totalPages: Number(res.headers.get("x-wp-totalpages") || 1) };
  }
  return data;
}

// Prevents the site from crashing if the API is down (e.g. during build)
async function safe(fn, fallback) {
  try {
    return await fn();
  } catch (err) {
    console.error("[woocommerce]", err.message);
    return fallback;
  }
}

// ---------------- PRODUCTS ----------------

export function getProducts(params = {}) {
  return safe(() => wcFetch("/products", { status: "publish", per_page: 12, ...params }), []);
}

/** All published products (pagination loop) */
export function getAllProducts(params = {}) {
  return safe(async () => {
    const all = [];
    let page = 1;
    let totalPages = 1;
    do {
      const { data, totalPages: tp } = await wcFetch(
        "/products",
        { status: "publish", per_page: 100, page, ...params },
        { withMeta: true }
      );
      all.push(...data);
      totalPages = tp;
      page++;
    } while (page <= totalPages && page <= 20);
    return all;
  }, []);
}

export async function getProductBySlug(slug) {
  const list = await safe(() => wcFetch("/products", { slug, status: "publish" }), []);
  return Array.isArray(list) && list.length ? list[0] : null;
}

export function getProductById(id) {
  return safe(() => wcFetch(`/products/${id}`), null);
}

export function getVariations(productId) {
  return safe(() => wcFetch(`/products/${productId}/variations`, { per_page: 100 }), []);
}

// ---------------- CATEGORIES ----------------

export function getCategories() {
  return safe(() => wcFetch("/products/categories", { per_page: 100, hide_empty: true }), []);
}

export async function getCategoryBySlug(slug) {
  const list = await safe(() => wcFetch("/products/categories", { slug }), []);
  return Array.isArray(list) && list.length ? list[0] : null;
}