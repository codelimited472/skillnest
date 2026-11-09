import type { MetadataRoute } from "next";
import { brand } from "@/config/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/programs", "/approach", "/for-colleges", "/contact", "/privacy", "/terms"];
  return paths.map((p) => ({ url: `${brand.siteUrl}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}

