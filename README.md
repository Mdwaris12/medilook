# Medilook — Next.js + WooCommerce (headless)

Quote-based storefront for medical equipment and disposables.
Products come from WordPress/WooCommerce; customers request prices on WhatsApp ("Get Quote").

## Setup

```bash
npm install
cp .env.example .env.local   # fill in the WooCommerce keys
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

Requires Node.js 20.9+.

## Environment variables

| Variable | Used for | Public |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, Open Graph, WhatsApp links | yes |
| `NEXT_PUBLIC_WP_API_BASE` | Contact form endpoint (`/wp-json`) | yes |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 (optional) | yes |
| `WC_API_URL` | WooCommerce REST API (`/wp-json/wc/v3`) | **no** |
| `WC_CONSUMER_KEY` / `WC_CONSUMER_SECRET` | WooCommerce keys (Read access) | **no — never prefix with `NEXT_PUBLIC_`** |

## Folder structure

```
src/
├── app/                      # routes
│   ├── layout.js             # global CSS, font, header/footer, SEO defaults, analytics
│   ├── page.js               # home
│   ├── shop/                 # all products (+ loading skeleton)
│   ├── product/[slug]/       # product page (old /product/123 URLs redirect here)
│   ├── product-category/[slug]/
│   ├── about/  contact/
│   ├── api/search/           # live search suggestions
│   ├── sitemap.js  robots.js  manifest.js  not-found.js
├── components/               # UI, each folder with its own CSS
│   ├── Header/  Footer/  HeroBanner/  InfoBlocks/  CategoryGrid/
│   ├── HomeSections/  ProductSlider/  ProductCard/  PromoBanners/
│   ├── Shop/  Product/  Contact/  GetQuote/  Shared/
├── config/site.js            # business details, WhatsApp numbers, hours, social links
├── context/QuoteContext.jsx  # Get Quote popup used across the site
├── lib/                      # woocommerce, products, seo, whatsapp, analytics
└── styles/                   # page CSS + globals
```

## Common changes

- **Phone, email, address, business hours, WhatsApp numbers, social links:** `src/config/site.js`
- **Side spacing of the whole site:** `--page-gutter` in `src/components/Header/header.css`
- **New CSS file:** import it in `src/app/layout.js`

## Analytics events (GA4)

- `get_quote_click` — every Get Quote click (`product_name`, `product_id`, `quantity`, `page_path`)
- `whatsapp_open` — WhatsApp opened (`team`, `product_name`)