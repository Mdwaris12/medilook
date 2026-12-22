import { NextResponse } from "next/server";
import { wcFetch } from "@/lib/woocommerce";

// WooCommerce returns names with HTML entities (e.g. &#8211;) — decode the common ones
const decode = (text = "") =>
  text
    .replace(/&#8211;|&ndash;/g, "–")
    .replace(/&#8217;|&rsquo;/g, "’")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'");

// GET /api/search?q=thermo — up to 6 matching products for the header search dropdown
export async function GET(request) {
  const q = (new URL(request.url).searchParams.get("q") || "").trim().slice(0, 60);
  if (q.length < 2) return NextResponse.json([]);

  try {
    const products = await wcFetch(
      "/products",
      { search: q, status: "publish", per_page: 6, _fields: "id,name,slug,price,images" },
      { revalidate: 300 }
    );

    const results = (Array.isArray(products) ? products : []).map((p) => ({
      id: p.id,
      name: decode(p.name),
      slug: p.slug,
      price: p.price,
      image: p.images?.[0]?.src || "",
    }));

    return NextResponse.json(results, {
      headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" },
    });
  } catch (err) {
    console.error("[search]", err.message);
    return NextResponse.json([], { status: 200 });
  }
}