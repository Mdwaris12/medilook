import ShopClient from "@/components/Shop/ShopClient";
import JsonLd from "@/components/Shared/JsonLd";
import { getAllProducts, getCategories } from "@/lib/woocommerce";
import { withDisplayPrices, toCardProduct } from "@/lib/products";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export const revalidate = 300;

export async function generateMetadata({ searchParams }) {
  const { search } = await searchParams;
  const base = buildMetadata({
    title: "Shop Medical Equipment & Disposables Online",
    description:
      "Browse medical devices, surgical instruments, diagnostic tools, PPE and hospital disposables. Request a quick quote on WhatsApp from Medilook.",
    path: "/shop",
  });
  // search result pages index nahi honi chahiye (duplicate content)
  if (search) return { ...base, title: `Search: ${search}`, robots: { index: false, follow: true } };
  return base;
}

export default async function ShopPage({ searchParams }) {
  const { search = "" } = await searchParams;
  const [products, categories] = await Promise.all([getAllProducts(), getCategories()]);
  const cards = (await withDisplayPrices(products)).map(toCardProduct);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Shop", path: "/shop" },
          ]),
          itemListJsonLd(cards, "/shop"),
        ]}
      />
      <ShopClient
        products={cards}
        categories={categories.map(({ id, name, slug }) => ({ id, name, slug }))}
        initialSearch={search}
      />
    </>
  );
}
