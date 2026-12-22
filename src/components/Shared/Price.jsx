// Price display — sale ho to purana price kata hua, khali ho to "Price on request"
export function formatINR(value) {
  const n = Number(value);
  if (value === "" || value === null || value === undefined || Number.isNaN(n)) return "";
  return n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

/**
 * Card mode:   <Price product={p} newClass="product-price" />
 * Detail mode: <Price product={p} as="div" wrapperClass="pd-prices" oldClass="pd-old" newClass="pd-new" />
 */
export default function Price({ product, oldClass, newClass, wrapperClass, as: Tag = "p" }) {
  const { price, regular_price, sale_price } = product || {};
  const hasPrice = price || sale_price || regular_price;
  const onSale = sale_price && regular_price && Number(sale_price) < Number(regular_price);
  const text = hasPrice ? `₹${formatINR(price || sale_price || regular_price)}` : "Price on request";

  // Card mode
  if (!wrapperClass) return <Tag className={newClass}>{text}</Tag>;

  // Detail mode
  return (
    <Tag className={wrapperClass}>
      {onSale && oldClass ? (
        <>
          <span className={oldClass}>₹{formatINR(regular_price)}</span>
          <span className={newClass}>₹{formatINR(sale_price)}</span>
        </>
      ) : (
        <span className={newClass}>{text}</span>
      )}
    </Tag>
  );
}
