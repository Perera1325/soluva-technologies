import Link from "next/link";
import { CTA, PageHero } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";
import { Robot } from "@/components/Robot";
import { products } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Products", "SOLUVA FLOW, a business data reconciliation platform coming soon from Soluva Technologies, plus other product concepts we are exploring.", "/products", "products");

export default function Products() {
  return (
    <>
      <PageHero title="Products" intro="Our first product, SOLUVA FLOW, is an early-stage MVP and coming soon. Below it are five concepts we are exploring. None is available to buy yet." />
      <section aria-labelledby="flow-title" className="bg-navy text-white">
        <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <Reveal>
            <p className="inline-block rounded-md bg-spark px-3 py-1 text-sm font-semibold text-navy">Coming soon</p>
            <h2 id="flow-title" className="mt-5 text-4xl sm:text-5xl">SOLUVA FLOW</h2>
            <p className="mt-2 text-slate-300">A product by Soluva Technologies</p>
            <p className="mt-5 font-display text-xl font-semibold text-foam">Business Data Reconciliation Platform</p>
            <p className="mt-4 max-w-xl text-slate-200">Compare business data across systems. Identify missing, duplicate and mismatched records with a simpler reconciliation workflow.</p>
            <ul className="mt-6 grid max-w-xl gap-2 text-slate-200 sm:grid-cols-2">
              <li className="rounded-lg border border-white/15 bg-white/5 px-4 py-3"><span className="font-semibold text-white">Matched</span> records on both sides</li>
              <li className="rounded-lg border border-white/15 bg-white/5 px-4 py-3"><span className="font-semibold text-white">Missing</span> from one system</li>
              <li className="rounded-lg border border-white/15 bg-white/5 px-4 py-3"><span className="font-semibold text-white">Duplicate</span> entries</li>
              <li className="rounded-lg border border-white/15 bg-white/5 px-4 py-3"><span className="font-semibold text-white">Mismatched</span> values</li>
            </ul>
            <p className="mt-6 max-w-xl text-sm text-slate-300">Upload two CSV files, review the summary and exceptions, and export the results as CSV. It works alongside your existing systems and only reads the files you give it. Early-stage MVP: not yet available to the public.</p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link href="/products/soluva-flow" className="btn btn-spark">Explore SOLUVA FLOW</Link>
              <Link href="/products/soluva-flow#early-access" className="btn btn-outline text-white">Apply for the free pilot</Link>
            </div>
          </Reveal>
          <Reveal>
            <figure>
              <video
                className="aspect-video w-full rounded-xl border border-white/15 bg-black"
                controls
                playsInline
                preload="metadata"
                poster="/videos/soluva-flow-teaser-poster.jpg"
                aria-label="SOLUVA FLOW teaser video, 30 seconds, with music and no speech"
              >
                <source src="/videos/soluva-flow-teaser.mp4" type="video/mp4" />
                Your browser cannot play this video. <a className="link text-foam" href="/videos/soluva-flow-teaser.mp4">Download the SOLUVA FLOW teaser</a>.
              </video>
              <figcaption className="mt-3 text-xs text-slate-400">30-second teaser with music, no speech. All records shown are illustrative sample data.</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>
      <div className="wrap pt-16"><h2 className="text-3xl sm:text-4xl">Other product ideas we are exploring</h2><p className="mt-3 max-w-2xl text-slate-600">These five are concepts. None is a finished product or available to buy. We would shape each one with organisations that have the problem.</p></div>
      <div className="wrap space-y-8 py-10">
        {products.map((p) => (
          <Reveal key={p.name}>
            <article className="card grid overflow-hidden lg:grid-cols-2">
              <div className="p-7 sm:p-10">
                <p className="inline-block rounded-md bg-foam/20 px-3 py-1 text-sm font-semibold text-aqua-strong">Concept, not yet built</p>
                <h2 className="mt-4 text-2xl sm:text-3xl">{p.name}</h2>
                <p className="mt-4 text-slate-600">{p.text}</p>
                <ul className="mt-5 list-disc space-y-1 pl-5">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <Link href="/contact" className="link mt-7 inline-block">Help shape this concept</Link>
              </div>
              <figure className="bg-navy flex flex-col justify-between gap-4 p-7 text-white">
                <div className="grid gap-3 sm:w-3/4">
                  {p.panel.map((row, i) => (
                    <div key={row} className="rounded-xl border border-white/15 bg-white/10 p-4">
                      <p className="text-sm font-medium">{row}</p>
                      <div aria-hidden className="mt-3 h-2 rounded-md bg-gradient-to-r from-aqua to-foam" style={{ width: `${85 - i * 22}%` }} />
                    </div>
                  ))}
                </div>
                <div className="flex items-end justify-between gap-3">
                  <figcaption className="text-xs text-slate-300">Illustrative screen idea. No real data.</figcaption>
                  <Robot name={p.bot} className="-mt-10 w-32" />
                </div>
              </figure>
            </article>
          </Reveal>
        ))}
      </div>
      <CTA />
    </>
  );
}
