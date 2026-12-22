"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import GetQuoteButton from "@/components/GetQuote/GetQuoteButton";
import Price from "@/components/Shared/Price";

const PLACEHOLDER = "/placeholder.svg";

function ProductCard({ product, priority = false }) {
  const router = useRouter();

  const image = product?.image || product?.images?.[0]?.src || PLACEHOLDER;
  const href = `/product/${product.slug || product.id}`;

  return (
    <div className="product-card" onClick={() => router.push(href)}>
      {/* IMAGE */}
      <div className="product-img">
        <Image
          src={image}
          alt={product.images?.[0]?.alt || product.name}
          fill
          sizes="(max-width: 575px) 50vw, (max-width: 991px) 33vw, 300px"
          priority={priority}
        />
      </div>

      {/* TITLE — real <a> link so search engines can crawl product pages */}
      <h3 className="product-name">
        <Link href={href} onClick={(e) => e.stopPropagation()} style={{ color: "inherit", textDecoration: "none" }}>
          {product.name}
        </Link>
      </h3>

      {/* PRICE (variable products show the default variation's price) */}
      <Price product={product} newClass="product-price" />

      {/* ACTIONS */}
      <div className="product-actions">
        <button
          type="button"
          className="add-cart-btn"
          onClick={(e) => {
            e.stopPropagation();
            router.push(href);
          }}
        >
          View Details
        </button>
        <GetQuoteButton product={product} className="buy-now-btn" />
      </div>
    </div>
  );
}

export default ProductCard;