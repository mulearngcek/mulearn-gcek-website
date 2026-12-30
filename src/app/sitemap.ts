import type { MetadataRoute } from "next";
import { origin } from "@/lib/origin";
import { committees } from "@/content/execom";
import { albums } from "@/content/gallery";
import { navItems } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!origin) return [];
  return [
    ...navItems.map((i) => i.href),
    "/contact",
    ...committees.map((t) => "/team/" + t.year),
    ...albums.map((a) => "/gallery/" + a.slug),
  ].map((path) => ({ url: origin + path }));
}
