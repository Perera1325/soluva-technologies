import type { MetadataRoute } from "next";
import { divisions } from "@/lib/gov";
import { nav, navMore, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav.map((n) => n.href), ...navMore.map((n) => n.href), ...divisions.map((d) => `/services/${d.slug}`), "/demo", "/privacy", "/volunteer/programs", "/volunteer/digital-futures", "/volunteer/remember", "/volunteer/tributes", "/volunteer/impact", "/volunteer/join"].map((p) => ({ url: `${site.url}${p === "/" ? "" : p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
