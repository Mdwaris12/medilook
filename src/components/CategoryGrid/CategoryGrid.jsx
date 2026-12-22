import Image from "next/image";
import Link from "next/link";
import { getCategories, getProducts } from "@/lib/woocommerce";

const MAX_CATEGORIES = 8;

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

/**
 * Category image: the one set in WooCommerce, otherwise the photo
 * of the category's first product.
 */
async function withImages(categories) {
  return Promise.all(
    categories.map(async (c) => {
      if (c.image?.src) return { ...c, imageSrc: c.image.src };
      const [first] = await getProducts({ category: c.id, per_page: 1 });
      return { ...c, imageSrc: first?.images?.[0]?.src || "" };
    })
  );
}

// Server component — rendered as HTML, so every category link is crawlable
export default async function CategoryGrid() {
  const all = await getCategories();

  // Skip "Uncategorized" and show the categories with the most products first
  const top = all
    .filter((c) => c.slug !== "uncategorized" && c.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, MAX_CATEGORIES);

  if (!top.length) return null;

  const categories = await withImages(top);

  return (
    <section className="cat-section" aria-labelledby="cat-title">
      <div className="cat-head">
        <div>
          <p className="section-eyebrow">Browse</p>
          <h2 id="cat-title" className="section-title">
            Shop by Category
          </h2>
          <p className="section-sub">Find the right equipment and disposables for your clinic, lab or hospital.</p>
        </div>

        <Link href="/shop" className="cat-view-all">
          View all products
          <ArrowIcon />
        </Link>
      </div>

      {/* Up to 4 columns; fewer categories still fill the full width */}
      <ul className="cat-grid" style={{ "--cat-cols": Math.min(categories.length, 4) }}>
        {categories.map((c) => (
          <li key={c.id}>
            <Link href={`/product-category/${c.slug}`} className="cat-card">
              <div className="cat-img">
                {c.imageSrc ? (
                  <Image src={c.imageSrc} alt={c.name} fill sizes="(max-width: 767px) 50vw, 25vw" />
                ) : (
                  <span className="cat-initial" aria-hidden="true">
                    {c.name.charAt(0)}
                  </span>
                )}
              </div>

              <div className="cat-body">
                <h3 className="cat-name">{c.name}</h3>
                <p className="cat-count">
                  {c.count} {c.count === 1 ? "product" : "products"}
                </p>
              </div>

              <span className="cat-arrow" aria-hidden="true">
                <ArrowIcon />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}