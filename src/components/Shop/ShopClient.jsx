"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import ProductCard from "@/components/ProductCard/ProductCard";

// =====================================================
//  SHOP — filtering happens on the client.
//  Products come from the server, so the initial HTML
//  contains the full listing for search engines.
// =====================================================

const formatINR = (value) => Number(value).toLocaleString("en-IN");

// Products shown at first and added per "Load more" click
const PAGE_SIZE = 24;

export default function ShopClient({
  products = [],
  categories = [],
  initialSearch = "",
  initialCategory = "all",
  heading = "Shop",
  headingTag: Heading = "h1",
  intro,
}) {
  const router = useRouter();

  const maxPrice = useMemo(() => {
    const highest = Math.max(0, ...products.map((p) => Number(p.price) || 0));
    return highest > 50000 ? Math.ceil(highest / 1000) * 1000 : 50000;
  }, [products]);

  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(String(initialCategory));
  const [sort, setSort] = useState("");
  const [priceMax, setPriceMax] = useState(maxPrice);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);

  // Sync when arriving from the header search (/shop?search=...)
  useEffect(() => setSearch(initialSearch), [initialSearch]);

  const filtered = useMemo(() => {
    let list = [...products];

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q));
    }

    if (category !== "all") {
      list = list.filter((p) => p.categories?.some((c) => String(c.id) === category));
    }

    // Products without a price ("Price on request") are always shown
    list = list.filter((p) => {
      const price = Number(p.price);
      if (!p.price || Number.isNaN(price)) return true;
      return price <= priceMax;
    });

    if (sort === "low-high") list.sort((a, b) => Number(a.price) - Number(b.price));
    if (sort === "high-low") list.sort((a, b) => Number(b.price) - Number(a.price));
    if (sort === "latest") list.sort((a, b) => b.id - a.id);

    return list;
  }, [search, category, sort, priceMax, products]);

  // Start from the first page again whenever the filters change
  useEffect(() => setVisible(PAGE_SIZE), [search, category, sort, priceMax]);

  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - shown.length;

  const hasActiveFilters = search.trim() !== "" || sort !== "" || priceMax !== maxPrice;

  const clearFilters = () => {
    setSearch("");
    setSort("");
    setPriceMax(maxPrice);
  };

  // Each category has its own SEO page — navigate there
  const onCategoryChange = (value) => {
    setCategory(value);
    if (value === "all") return router.push("/shop");
    const cat = categories.find((c) => String(c.id) === value);
    if (cat) router.push(`/product-category/${cat.slug}`);
  };

  return (
    <div className="shop-wrapper">
      {/* FILTER TOGGLE (tablet & mobile only) */}
      <button
        type="button"
        className="filter-toggle"
        onClick={() => setFiltersOpen((open) => !open)}
        aria-expanded={filtersOpen}
        aria-controls="shop-filters"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="7" y1="12" x2="17" y2="12" />
          <line x1="10" y1="18" x2="14" y2="18" />
        </svg>
        {filtersOpen ? "Hide Filters" : "Show Filters"}
      </button>

      {/* FILTER SIDEBAR */}
      <aside id="shop-filters" className={`shop-filters ${filtersOpen ? "open" : ""}`}>
        <div className="filters-head">
          <h3>Filters</h3>
          {hasActiveFilters && (
            <button type="button" className="clear-filters" onClick={clearFilters}>
              Clear all
            </button>
          )}
        </div>

        <div className="filter-box">
          <label htmlFor="shop-search">Search</label>
          <input
            id="shop-search"
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-box">
          <label htmlFor="shop-category">Categories</label>
          <select id="shop-category" value={category} onChange={(e) => onCategoryChange(e.target.value)}>
            <option value="all">All Products</option>
            {categories.map((c) => (
              <option key={c.id} value={String(c.id)}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-box">
          <label htmlFor="shop-price">Price Range</label>
          <input
            id="shop-price"
            type="range"
            min="0"
            max={maxPrice}
            step="100"
            value={priceMax}
            onChange={(e) => setPriceMax(Number(e.target.value))}
          />
          <div className="price-values">
            <span>₹0</span>
            <span>₹{formatINR(priceMax)}</span>
          </div>
        </div>

        <div className="filter-box">
          <label htmlFor="shop-sort">Sort By</label>
          <select id="shop-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Default</option>
            <option value="latest">Latest</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>
      </aside>

      {/* PRODUCTS */}
      <section className="shop-products">
        <div className="shop-head">
          <Heading>{heading}</Heading>
          {intro}
          <p className="result-count">
            Showing {shown.length} of {filtered.length} {filtered.length === 1 ? "product" : "products"}
          </p>
        </div>

        {filtered.length > 0 ? (
          <>
            <div className="products-grid">
              {shown.map((p, i) => (
                <ProductCard key={p.id} product={p} priority={i < 4} />
              ))}
            </div>

            {remaining > 0 && (
              <div className="load-more-wrap">
                <button type="button" className="load-more" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                  Load more products
                  <span>{remaining} left</span>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="shop-empty">
            <p>No products match your filters.</p>
            <button type="button" className="clear-filters" onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}