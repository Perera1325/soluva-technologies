import Link from "next/link";
import { Check } from "lucide-react";
import { CTA, PageHero } from "@/components/Blocks";
import { Scene } from "@/components/Scene";
import { partnerOrg, pillars, services, type Service } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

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
                    <p className="mt-2 max-w-2xl text-slate-600">Industries covered: {partnerOrg.industries.join(", ")}.</p>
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
