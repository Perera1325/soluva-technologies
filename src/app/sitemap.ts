import type { MetadataRoute } from "next";
import { nav, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav.map((n) => n.href), "/demo", "/products/soluva-flow", "/sri-lanka", "/privacy", "/volunteer/programs", "/volunteer/digital-futures", "/volunteer/remember", "/volunteer/tributes", "/volunteer/impact", "/volunteer/join"].map((p) => ({ url: `${site.url}${p === "/" ? "" : p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
