import Hero from "@/components/HeroBanner/Hero";
import CategoryGrid from "@/components/CategoryGrid/CategoryGrid";
import InfoGrid from "@/components/InfoBlocks/InfoGrid";
import ProductSlider from "@/components/ProductSlider/ProductSlider";
import PromoBanner from "@/components/PromoBanners/PromoBanner";
import HowItWorks from "@/components/HomeSections/HowItWorks";
import WhoWeServe from "@/components/HomeSections/WhoWeServe";
import BulkOrders from "@/components/HomeSections/BulkOrders";
import { getProducts } from "@/lib/woocommerce";
import { withDisplayPrices, toCardProduct } from "@/lib/products";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const revalidate = 300;

export const metadata = {
  ...buildMetadata({ path: "/" }),
  title: { absolute: siteConfig.title },
};

export default async function HomePage() {
  // Featured products first; fall back to the latest 12
  let products = await getProducts({ featured: true, per_page: 12 });
  if (!products.length) products = await getProducts({ per_page: 12 });
  const cards = (await withDisplayPrices(products)).map(toCardProduct);

  return (
    <div className="main-home">
      <Hero />
      <InfoGrid />
      <CategoryGrid />
      <ProductSlider products={cards} />
      <HowItWorks />
      <PromoBanner />
      <WhoWeServe />
      <BulkOrders />
    </div>
  );
}
