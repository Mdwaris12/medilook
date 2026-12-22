import { siteConfig } from "@/config/site";
import { getAllProducts, getCategories } from "@/lib/woocommerce";

export const revalidate = 3600; // 1 ghante me sitemap refresh

export default async function sitemap() {
  const base = siteConfig.url;
  const now = new Date();

  const staticPages = [
    { url: `${base}/`, changeFrequency: "daily", priority: 1 },
    { url: `${base}/shop`, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.6 },
  ].map((p) => ({ ...p, lastModified: now }));

  const [products, categories] = await Promise.all([getAllProducts(), getCategories()]);

  const categoryPages = categories.map((c) => ({
    url: `${base}/product-category/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const productPages = products.map((p) => ({
    url: `${base}/product/${p.slug}`,
    lastModified: p.date_modified_gmt ? new Date(`${p.date_modified_gmt}Z`) : now,
    changeFrequency: "weekly",
    priority: 0.7,
    images: (p.images || []).slice(0, 3).map((i) => i.src),
  }));

  return [...staticPages, ...categoryPages, ...productPages];
}
