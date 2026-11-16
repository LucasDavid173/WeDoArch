import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  const indexable = process.env.SITE_INDEXABLE === "true" && !site.demonstration;
  return { rules: { userAgent: "*", allow: indexable ? "/" : undefined, disallow: indexable ? "/api/" : "/" }, sitemap: new URL("/sitemap.xml", site.url).href };
}
