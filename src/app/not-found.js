import Link from "next/link";
import SearchBox from "@/components/Header/SearchBox";
import GetQuoteButton from "@/components/GetQuote/GetQuoteButton";
import { WhatsAppIcon } from "@/components/Header/icons";
import { getCategories } from "@/lib/woocommerce";

export const metadata = { title: "Page Not Found", robots: { index: false } };

export default async function NotFound() {
  const categories = (await getCategories())
    .filter((c) => c.slug !== "uncategorized" && c.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return (
    <section className="nf-page">
      <div className="nf-card">
        <p className="nf-code" aria-hidden="true">
          404
        </p>
        <h1 className="nf-title">Page not found</h1>
        <p className="nf-text">
          The page you are looking for doesn’t exist or has been moved. Try searching for a product instead.
        </p>

        <div className="nf-search">
          <SearchBox />
        </div>

        {categories.length > 0 && (
          <div className="nf-cats">
            <p>Popular categories</p>
            <ul>
              {categories.map((c) => (
                <li key={c.id}>
                  <Link href={`/product-category/${c.slug}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="nf-actions">
          <Link href="/" className="nf-btn nf-btn-dark">
            Back to Home
          </Link>
          <Link href="/shop" className="nf-btn nf-btn-outline">
            Browse Products
          </Link>
          <GetQuoteButton className="nf-btn nf-btn-whatsapp">
            <WhatsAppIcon />
            Ask on WhatsApp
          </GetQuoteButton>
        </div>
      </div>
    </section>
  );
}