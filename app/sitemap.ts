import type { MetadataRoute } from "next";
import { categoryList } from "@/lib/products";

const base = "https://ipc2000.co.kr";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/products", "/global", "/contact"];
  const productRoutes = categoryList.map((c) => `/products/${c.slug}`);
  return [...routes, ...productRoutes].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
