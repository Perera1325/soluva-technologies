import Link from "next/link";
import { CTA, PageHero } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";
import { Robot } from "@/components/Robot";
import { products } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Products", "Product concepts from Soluva Technologies. These are early ideas, not yet available as finished products.", "/products", "products");

export default function Products() {
  return (
    <>
      <PageHero title="Product ideas we are exploring" intro="All five are concepts. None is a finished product or available to buy. We would shape each one with organisations that have the problem." />
      <div className="wrap space-y-8 py-16">
        {products.map((p) => (
          <Reveal key={p.name}>
            <article className="card grid overflow-hidden lg:grid-cols-2">
              <div className="p-7 sm:p-10">
                <p className="inline-block rounded-md bg-mint/20 px-3 py-1 text-sm font-semibold text-leaf-strong">Concept, not yet built</p>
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
                      <div aria-hidden className="mt-3 h-2 rounded-md bg-gradient-to-r from-leaf to-mint" style={{ width: `${85 - i * 22}%` }} />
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
