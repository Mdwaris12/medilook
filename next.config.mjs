/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    // WooCommerce product images are resized and converted to AVIF/WebP by Next.js
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "app.medilook.in", pathname: "/wp-content/**" }],
    minimumCacheTTL: 60 * 60 * 24 * 7, // keep optimized images for 7 days
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;