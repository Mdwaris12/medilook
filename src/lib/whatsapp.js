import { siteConfig, absoluteUrl } from "@/config/site";
export function buildQuoteMessage(product) {
  if (!product) {
    return `Hello ${siteConfig.name}, I would like to get a quote for medical equipment / disposables.`;
  }

  const image = product.image || product.images?.[0]?.src || "";

  const lines = [
    `Hello ${siteConfig.name}, I want a quote for:`,
    "",
    `*${product.name}*`,
  ];

  if (product.qty && product.qty > 1) lines.push(`Quantity: ${product.qty}`);
  if (product.slug)
    lines.push(`Product: ${absoluteUrl(`/product/${product.slug}`)}`);
  if (image) lines.push(`Image: ${image}`);

  lines.push("", "Please share price & availability.");
  return lines.join("\n");
}

export function whatsappLink(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
