import Link from "next/link";
import SliderTrack from "./SliderTrack";

// Server component — products are rendered as HTML (SEO friendly);
// scrolling, arrows and autoplay live in the SliderTrack client component.
function ProductSlider({
  products = [],
  title = "Featured Products",
  eyebrow = "Hand-picked",
  viewAllHref = "/shop",
}) {
  if (!products.length) return null;

  const headingId = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-title`;

  return (
    <section className="product-slider-section" aria-labelledby={headingId}>
      <SliderTrack
        products={products}
        heading={
          <div>
            <p className="section-eyebrow">{eyebrow}</p>
            <h2 id={headingId} className="section-title">
              {title}
            </h2>
          </div>
        }
        viewAll={
          <Link href={viewAllHref} className="cat-view-all">
            View all
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        }
      />
    </section>
  );
}

export default ProductSlider;
