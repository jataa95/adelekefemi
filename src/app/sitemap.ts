import type { MetadataRoute } from "next";
import { works } from "@/data/works";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "localhost:3000"}`;
  return [{ url: base }, ...works.map((w) => ({ url: `${base}/works/${w.slug}` }))];
}
