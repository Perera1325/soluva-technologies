import Link from "next/link";
import { Check } from "lucide-react";
import { CTA, PageHero } from "@/components/Blocks";
import { Scene } from "@/components/Scene";
import { partnerOrg, pillars, services, type Service } from "@/lib/services";
import { pageMeta } from "@/lib/seo";
import { divisions } from "@/lib/gov";
import { Disclaimer, StatusTag } from "@/components/Gov";

export const metadata = pageMeta("Services", "AI solutions for business, mentoring and programmes with modern AI, personal branding, and construction and QS consultations from Soluva Technologies.", "/services", "services");

function ServiceBlock({ s }: { s: Service }) {
  return (
    <section id={s.id} className="grid gap-8 border-b border-slate-200 py-14 last:border-0 md:grid-cols-[1.3fr_1fr]">
      <div>
        <h3 className="text-3xl">{s.title}</h3>
        <p className="mt-4 text-xl">{s.summary}</p>
        <p className="mt-4 max-w-2xl text-slate-600">{s.detail}</p>
        <Link href="/contact" className="btn btn-primary mt-7">Enquire about this service</Link>
      </div>
      <div className="h-fit rounded-lg bg-mist p-7">
        <h4 className="text-lg">What is included</h4>
        <ul className="mt-4 space-y-3">{s.includes.map((i) => <li key={i} className="flex gap-3"><Check className="mt-0.5 shrink-0 text-aqua-strong" aria-hidden />{i}</li>)}</ul>
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <>
      <PageHero title="Services and consultations" intro="Four ways we help: AI solutions for business, mentoring and programmes with modern AI, personal branding, and construction and QS consultations. Online worldwide, and on-site in Sri Lanka." />
      <nav aria-label="Our four services" className="border-b border-slate-200 bg-mist">
        <ul className="wrap grid gap-3 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <li key={p.id}><a href={`#${p.id}`} className="block h-full rounded-lg border border-slate-200 bg-white p-4 hover:border-aqua-strong"><span className="font-display font-semibold">{p.title}</span></a></li>
          ))}
        </ul>
      </nav>
      <section aria-labelledby="divisions" className="border-b border-slate-200 bg-ink py-16 text-white">
        <div className="wrap">
          <h2 id="divisions" className="text-3xl sm:text-4xl">Six technology divisions</h2>
          <p className="mt-4 max-w-3xl text-slate-300">Our longer-term engineering work for institutions and enterprises. Each division is labelled as a current offering, a proposed solution, a research initiative or a long-term ambition.</p>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {divisions.map((d) => (
              <li key={d.slug} className="flex flex-col border border-white/20 bg-white/[0.04] p-5">
                <div className="flex flex-wrap gap-2 [&_span]:!border-white/40 [&_span]:!text-slate-200">{d.status.map((s) => <StatusTag key={s} status={s} />)}</div>
                <h3 className="mt-3 text-xl">{d.title}</h3>
                <p className="mt-2 flex-1 text-sm text-slate-300">{d.short}</p>
                <Link href={`/services/${d.slug}`} className="mt-4 text-sm font-semibold text-emerald underline underline-offset-4">Read more</Link>
              </li>
            ))}
          </ul>
          <div className="mt-8"><Disclaimer dark /></div>
        </div>
      </section>
      <div className="wrap py-6">
        {pillars.map((p) => {
          const own = services.filter((s) => p.groups.includes(s.group) && s.group !== "partner");
          const viaPartner = services.filter((s) => s.group === "partner" && p.groups.includes("partner"));
          return (
            <div key={p.id} id={p.id} className="scroll-mt-24 border-b border-slate-300 pb-8 last:border-0">
              <div className="grid items-center gap-8 pt-14 pb-2 md:grid-cols-[1.3fr_1fr]">
                <div>
                  <h2 className="text-4xl">{p.title}</h2>
                  <p className="mt-3 max-w-2xl text-lg text-slate-600">{p.intro}</p>
                  {p.id === "ai-solutions" && <p className="mt-3"><Link className="link" href="/solutions">See our software and automation solutions</Link></p>}
                </div>
                <Scene name={p.scene} className="block aspect-[8/5] w-full rounded-xl" />
              </div>
              {own.map((s) => <ServiceBlock key={s.id} s={s} />)}
              {viaPartner.length > 0 && (
                <>
                  <div className="pt-10 pb-2">
                    <h3 className="text-3xl">Through our partner {partnerOrg.name}</h3>
                    <p className="mt-3 max-w-2xl text-slate-600">{partnerOrg.blurb} <a className="link" href={partnerOrg.url} target="_blank" rel="noopener noreferrer">Visit {partnerOrg.name}</a>.</p>
                  </div>
                  {viaPartner.map((s) => <ServiceBlock key={s.id} s={s} />)}
                </>
              )}
            </div>
          );
        })}
      </div>
      <CTA />
    </>
  );
}
