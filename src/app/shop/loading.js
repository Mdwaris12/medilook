// Shown while the shop page loads (client navigation) — grey card outlines instead of a blank screen.
// Only used for /shop: a loading file on routes that can 404 would hide the real 404 status from Google.
export default function ShopLoading() {
  return (
    <div className="shop-wrapper" aria-busy="true" aria-label="Loading products">
      <div className="shop-filters skel-filters">
        <span className="skeleton skel-line" style={{ width: "40%", height: 20 }} />
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} className="skeleton skel-input" />
        ))}
      </div>

      <div className="shop-products">
        <span className="skeleton skel-line" style={{ width: 160, height: 32 }} />
        <span className="skeleton skel-line" style={{ width: 200, marginTop: 10, marginBottom: 20 }} />

        <div className="products-grid">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="skel-card">
              <span className="skeleton skel-img" />
              <span className="skeleton skel-line" style={{ width: "80%" }} />
              <span className="skeleton skel-line" style={{ width: "40%" }} />
              <div className="skel-buttons">
                <span className="skeleton skel-btn" />
                <span className="skeleton skel-btn" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}