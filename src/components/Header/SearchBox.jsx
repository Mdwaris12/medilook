"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { formatINR } from "@/components/Shared/Price";

const DEBOUNCE_MS = 250;

function SearchBox() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [highlight, setHighlight] = useState(-1);

  const router = useRouter();
  const pathname = usePathname();
  const boxRef = useRef(null);
  const listId = useId();

  // Fetch suggestions while typing (debounced, cancels stale requests)
  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: controller.signal });
        setResults(res.ok ? await res.json() : []);
        setHighlight(-1);
      } catch (err) {
        if (err.name !== "AbortError") setResults([]);
      }
      setLoading(false);
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  // Close on route change and on click outside
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onClick = (e) => boxRef.current && !boxRef.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const goToResults = () => {
    const q = query.trim();
    if (!q) return;
    setOpen(false);
    router.push(`/shop?search=${encodeURIComponent(q)}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (highlight >= 0 && results[highlight]) {
      setOpen(false);
      router.push(`/product/${results[highlight].slug}`);
      return;
    }
    goToResults();
  };

  const handleKeyDown = (e) => {
    if (!open || !results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlight((h) => (h + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => (h <= 0 ? results.length - 1 : h - 1));
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const showDropdown = open && query.trim().length >= 2;

  return (
    <div className="search-wrap" ref={boxRef}>
      <form className="search-box" onSubmit={handleSubmit} role="search">
        <input
          type="search"
          placeholder="Search products..."
          aria-label="Search products"
          role="combobox"
          aria-expanded={showDropdown}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={highlight >= 0 ? `${listId}-${highlight}` : undefined}
          autoComplete="off"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
        />
        <button className="search-btn" type="submit" aria-label="Search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
      </form>

      {showDropdown && (
        <div className="search-dropdown">
          {loading && !results.length ? (
            <p className="search-status">Searching…</p>
          ) : results.length ? (
            <>
              <ul id={listId} role="listbox" className="search-results">
                {results.map((p, i) => (
                  <li key={p.id} id={`${listId}-${i}`} role="option" aria-selected={i === highlight}>
                    <Link
                      href={`/product/${p.slug}`}
                      className={`search-result ${i === highlight ? "active" : ""}`}
                      onMouseEnter={() => setHighlight(i)}
                      onClick={() => setOpen(false)}
                    >
                      <span className="search-thumb">
                        <Image src={p.image || "/placeholder.svg"} alt="" width={44} height={44} sizes="44px" />
                      </span>
                      <span className="search-info">
                        <span className="search-name">{p.name}</span>
                        <span className="search-price">{p.price ? `₹${formatINR(p.price)}` : "Price on request"}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <button type="button" className="search-all" onClick={goToResults}>
                View all results for “{query.trim()}”
              </button>
            </>
          ) : (
            <p className="search-status">No products found. Try another word or ask us on WhatsApp.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBox;