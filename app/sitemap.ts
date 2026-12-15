import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { products } from "@/content/products";
import { news } from "@/content/news";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${site.domain}`;
  const staticPages = [
    "",
    "/products",
    "/solutions",
    "/developers",
    "/about",
    "/about/honors",
    "/news",
    "/contact",
    "/privacy",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const productPages = products.map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: new Date(),
  }));

  const newsPages = news.map((n) => ({
    url: `${base}/news/${n.slug}`,
    lastModified: new Date(),
  }));

  return [...staticPages, ...productPages, ...newsPages];
}
