import { notFound } from "next/navigation";
import ShopClient from "@/components/Shop/ShopClient";
import JsonLd from "@/components/Shared/JsonLd";
import { getAllProducts, getCategories, getCategoryBySlug } from "@/lib/woocommerce";
import { withDisplayPrices, toCardProduct, stripHtml, truncate } from "@/lib/products";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export const revalidate = 300;

export async function generateStaticParams() {
  const cats = await getCategories();
  return cats.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cat = await getCategoryBySlug(slug);
  if (!cat) return { title: "Category not found", robots: { index: false } };

  const description =
    truncate(stripHtml(cat.description), 160) ||
    `Buy ${cat.name} online from Medilook. Certified ${cat.name.toLowerCase()} for hospitals, clinics and labs across India. Get a quick quote on WhatsApp.`;

  return buildMetadata({
    title: `${cat.name} – Buy Online in India`,
    description,
    path: `/product-category/${cat.slug}`,
    images: cat.image?.src ? [cat.image.src] : undefined,
  });
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const cat = await getCategoryBySlug(slug);
  if (!cat) notFound();

  const [products, categories] = await Promise.all([
    getAllProducts({ category: cat.id }),
    getCategories(),
  ]);
  const cards = (await withDisplayPrices(products)).map(toCardProduct);
  const path = `/product-category/${cat.slug}`;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Shop", path: "/shop" },
            { name: cat.name, path },
          ]),
          itemListJsonLd(cards, path),
        ]}
      />
      <ShopClient
        products={cards}
        categories={categories.map(({ id, name, slug }) => ({ id, name, slug }))}
        initialCategory={cat.id}
        heading={cat.name}
        intro={
          cat.description ? (
            <div className="result-count" dangerouslySetInnerHTML={{ __html: cat.description }} />
          ) : null
        }
      />
    </>
  );
}
