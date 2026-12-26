import { ArrowUpRight, Check } from "lucide-react";
import { CTA, PageHero } from "@/components/Blocks";
import { projects } from "@/lib/projects";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Our Work", "Websites and platforms delivered by Soluva Technologies, including the official website for October One.", "/work", "home");

export default function Work() {
  return (
    <>
      <PageHero title="Our work" intro="Websites and platforms we have delivered, and the businesses behind them." />
      <div className="wrap py-6">
        {projects.map((p) => (
          <section key={p.id} id={p.id} className="grid gap-8 border-b border-slate-200 py-14 last:border-0 md:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 className="text-3xl">{p.title}</h2>
              <p className="mt-2 font-semibold text-aqua-strong">{p.kind}</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.image && <img src={p.image} alt={`${p.title} website`} loading="lazy" className="mt-6 w-full rounded-lg border border-slate-200" />}
              <p className="mt-4 max-w-2xl text-lg text-slate-600">{p.about}</p>
              <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="border-l-4 border-aqua pl-4"><dt className="text-sm text-slate-600">What we delivered</dt><dd className="font-semibold">{p.delivered}</dd></div>
                <div className="border-l-4 border-aqua pl-4"><dt className="text-sm text-slate-600">Delivered to</dt><dd className="font-semibold">{p.market}</dd></div>
              </dl>
              <a className="btn btn-primary mt-7" href={p.link} target="_blank" rel="noopener noreferrer">Visit {p.title} <ArrowUpRight size={18} aria-hidden /></a>
            </div>
            <div className="h-fit rounded-lg bg-mist p-7">
              <h3 className="text-lg">{p.highlightsTitle}</h3>
              <ul className="mt-4 space-y-3">{p.highlights.map((i) => <li key={i} className="flex gap-3"><Check className="mt-0.5 shrink-0 text-aqua-strong" aria-hidden />{i}</li>)}</ul>
            </div>
          </section>
        ))}
      </div>
      <CTA />
    </>
  );
}
