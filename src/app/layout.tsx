import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "@fontsource-variable/sora";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/Motion";
import { contact, site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | AI, Automation and Software Company in Sri Lanka`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      alternateName: "Soluva",
      url: site.url,
      logo: `${site.url}/wordmark.png`,
      description: site.description,
      slogan: site.tagline,
      areaServed: "Worldwide",
      knowsAbout: ["Artificial intelligence", "Agentic AI", "Business automation", "Software development", "Cyber security", "Digital public services"],
      address: { "@type": "PostalAddress", addressCountry: "LK" },
      sameAs: [contact.linkedin, contact.facebook, "https://www.youtube.com/@StackAndState"].filter(Boolean),
      founder: { "@id": `${site.url}/#vinod-perera` },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#vinod-perera`,
      name: "Vinod Ravindu Perera",
      alternateName: ["Vinod Perera", "Vinod R. Perera"],
      jobTitle: "Founder",
      url: `${site.url}/about`,
      worksFor: { "@id": `${site.url}/#organization` },
      nationality: "Sri Lankan",
      sameAs: [
        "https://www.linkedin.com/in/vinod-perera-a2136131a",
        "https://github.com/Perera1325",
        "https://medium.com/@bamunuge2002",
        "https://www.youtube.com/@StackAndState",
        "https://www.researchgate.net/profile/Vinod-Perera",
      ],
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, publisher: { "@id": `${site.url}/#organization` } },
  ],
};
export const viewport: Viewport = { themeColor: "#111B2E" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript><style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style></noscript>
        <a href="#main" className="sr-only z-[60] rounded-full bg-white px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <MotionProvider>
          <aside aria-label="Availability" className="bg-navy px-5 py-2.5 text-center text-sm text-white">
            <span className="font-semibold">Online worldwide, on-site in Sri Lanka</span>
            <Link href="/services" className="ml-4 inline-flex items-center gap-1 font-semibold text-foam hover:underline">Our services <ArrowRight size={14} aria-hidden /></Link>
          </aside>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
