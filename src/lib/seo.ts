import type { Metadata } from "next";
import { site } from "./site";

export function pageMeta(title: string, description: string, path: string, og: string): Metadata {
  const image = { url: `/og/${og}.jpg`, width: 1200, height: 630, alt: `${title} | ${site.name}` };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url: path, siteName: site.name, type: "website", images: [image] },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [image.url] },
  };
}
