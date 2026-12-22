import { siteConfig } from "@/config/site";

export default function manifest() {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#00b7d4",
    icons: [{ src: "/medilogo.png", sizes: "any", type: "image/png" }],
  };
}
