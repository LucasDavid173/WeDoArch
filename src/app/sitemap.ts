import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projetos", "/estudio", "/contato", "/privacidade", ...projects.filter((p) => !p.demo).map((p) => `/projetos/${p.slug}`)].map((path) => ({ url: new URL(path, site.url).href }));
}
