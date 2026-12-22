import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import ProductGallery from "@/components/Product/ProductGallery";
import ProductTabs from "@/components/Product/ProductTabs";
import ProductActions from "@/components/Product/ProductActions";
import ProductSlider from "@/components/ProductSlider/ProductSlider";
import Price from "@/components/Shared/Price";
import JsonLd from "@/components/Shared/JsonLd";
import { getProductBySlug, getProductById, getProducts } from "@/lib/woocommerce";
import { resolveDisplayPrice, withDisplayPrices, toCardProduct, stripHtml, truncate } from "@/lib/products";
import { buildMetadata, breadcrumbJsonLd, productJsonLd } from "@/lib/seo";

export const revalidate = 300;

// Old URLs (/product/123) permanently redirect to the new slug URL
async function loadProduct(slug) {
  if (/^\d+$/.test(slug)) {
    const byId = await getProductById(slug);
    if (byId?.slug) permanentRedirect(`/product/${byId.slug}`);
    return null;
  }
  return getProductBySlug(decodeURIComponent(slug));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await loadProduct(slug);
  if (!product) return { title: "Product not found", robots: { index: false } };

  const description =
    truncate(stripHtml(product.short_description), 160) ||
    truncate(stripHtml(product.description), 160) ||
    `Buy ${product.name} online at Medilook. Get the best price on WhatsApp.`;

  const meta = buildMetadata({
    title: product.name,
    description,
    path: `/product/${product.slug}`,
    images: (product.images || []).slice(0, 4).map((i) => i.src),
  });
  return product.status !== "publish" ? { ...meta, robots: { index: false } } : meta;
}

const STOCK = {
  instock: { label: "In Stock", tone: "in" },
  onbackorder: { label: "Available on Order", tone: "order" },
  outofstock: { label: "Out of Stock", tone: "out" },
};

/** Rows for the Specifications tab: visible WooCommerce attributes + basic product data */
function buildSpecs(product) {
  const rows = (product.attributes || [])
    .filter((a) => a.visible !== false && a.options?.length)
    .map((a) => ({ label: a.name, value: a.options.join(", ") }));

  if (product.sku) rows.push({ label: "SKU", value: product.sku });
  if (product.weight) rows.push({ label: "Weight", value: `${product.weight} kg` });

  const d = product.dimensions || {};
  if (d.length || d.width || d.height) {
    rows.push({ label: "Dimensions", value: [d.length, d.width, d.height].filter(Boolean).join(" × ") + " cm" });
  }
  return rows;
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = await loadProduct(slug);
  if (!product) notFound();

  const display = await resolveDisplayPrice(product);
  const cardProduct = toCardProduct({ ...product, display });

  const mainCat = product.categories?.[0];
  const relatedRaw = mainCat
    ? await getProducts({ category: mainCat.id, exclude: product.id, per_page: 10 })
    : [];
  const related = (await withDisplayPrices(relatedRaw)).map(toCardProduct);

  const plainDescription =
    truncate(stripHtml(product.short_description || product.description), 300) || product.name;

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    ...(mainCat ? [{ name: mainCat.name, path: `/product-category/${mainCat.slug}` }] : []),
    { name: product.name, path: `/product/${product.slug}` },
  ];

  const stock = STOCK[product.stock_status] || STOCK.instock;

  return (
    <div className="pd-page">
      <JsonLd
        data={[
          productJsonLd(product, { description: plainDescription, price: display.price }),
          breadcrumbJsonLd(crumbs),
        ]}
      />

      {/* BREADCRUMB */}
      <nav className="pd-breadcrumb" aria-label="Breadcrumb">
        <ol>
          {crumbs.map((c, i) => (
            <li key={c.path}>
              {i < crumbs.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
            </li>
          ))}
        </ol>
      </nav>

      <div className="pd-wrapper">
        {/* LEFT: IMAGE GALLERY */}
        <ProductGallery
          images={(product.images || []).map((i) => ({ src: i.src, alt: i.alt }))}
          name={product.name}
        />

        {/* RIGHT: PRODUCT INFO */}
        <div className="pd-info">
          {mainCat && (
            <Link href={`/product-category/${mainCat.slug}`} className="pd-category">
              {mainCat.name}
            </Link>
          )}

          <h1 className="pd-title">{product.name}</h1>

          <div className="pd-meta">
            <span className={`pd-stock pd-stock-${stock.tone}`}>
              <span className="pd-stock-dot" aria-hidden="true" />
              {stock.label}
            </span>
            {product.sku && <span className="pd-sku">SKU: {product.sku}</span>}
          </div>

          <div className="pd-price-box">
            <Price product={display} as="div" wrapperClass="pd-prices" oldClass="pd-old" newClass="pd-new" />
            <p className="pd-price-note">Final price, bulk discounts and delivery shared on WhatsApp.</p>
          </div>

          {product.short_description && (
            <div className="pd-short" dangerouslySetInnerHTML={{ __html: product.short_description }} />
          )}

          {/* Quantity + Get Quote + Call (+ sticky bar on mobile) */}
          <ProductActions product={cardProduct} />

          <ul className="pd-trust">
            <li>Certified quality</li>
            <li>Fast delivery across India</li>
            <li>Expert product support</li>
          </ul>
        </div>
      </div>

      {/* TABS: Description / Specifications */}
      <ProductTabs description={product.description} specs={buildSpecs(product)} />

      {/* RELATED PRODUCTS */}
      {related.length > 0 && (
        <ProductSlider
          products={related}
          title="Related Products"
          eyebrow="You may also like"
          viewAllHref={mainCat ? `/product-category/${mainCat.slug}` : "/shop"}
        />
      )}
    </div>
  );
}