import Link from "next/link";
import { Check } from "lucide-react";
import { CTA, PageHero } from "@/components/Blocks";
import { partnerOrg, services } from "@/lib/services";
import { Scene, type SceneName } from "@/components/Scene";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Services", "AI for office work, on-site programmes, mentoring, personal branding and consultations on AI, business, banking and civil engineering from Soluva Technologies.", "/services", "services");

export default function Services() {
  return (
    <>
      <PageHero title="Services and consultations" intro="Alongside building software, we help organisations and individuals put technology to good use, and we offer consultations across different fields. Online worldwide, and on-site in Sri Lanka." />
      <div className="wrap py-6">
        <div className="grid items-center gap-8 pt-12 pb-2 md:grid-cols-[1.3fr_1fr]">
          <div>
          <h2 className="text-4xl">Services</h2>
          <p className="mt-3 max-w-2xl text-slate-600">Hands-on help for people and teams.</p>
        </div>
          <Scene name="people" className="block aspect-[8/5] w-full rounded-xl" />
        </div>
        {services.filter((s) => s.group === "services").map((s) => (
          <section key={s.id} id={s.id} className="grid gap-8 border-b border-slate-200 py-14 last:border-0 md:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 className="text-3xl">{s.title}</h2>
              <p className="mt-4 text-xl">{s.summary}</p>
              <p className="mt-4 max-w-2xl text-slate-600">{s.detail}</p>
              <Link href="/contact" className="btn btn-primary mt-7">Enquire about this service</Link>
            </div>
            <div className="h-fit rounded-lg bg-mist p-7">
              <h3 className="text-lg">What is included</h3>
              <ul className="mt-4 space-y-3">{s.includes.map((i) => <li key={i} className="flex gap-3"><Check className="mt-0.5 shrink-0 text-aqua-strong" aria-hidden />{i}</li>)}</ul>
            </div>
          </section>
        ))}
        <div className="grid items-center gap-8 pt-12 pb-2 md:grid-cols-[1.3fr_1fr]">
          <div>
          <h2 className="text-4xl">Consultations in different fields</h2>
          <p className="mt-3 max-w-2xl text-slate-600">Talk to us about AI, starting or growing a business, AI in banking, and civil engineering and QS.</p>
        </div>
          <Scene name="consult" className="block aspect-[8/5] w-full rounded-xl" />
        </div>
        {services.filter((s) => s.group === "consultations").map((s) => (
          <section key={s.id} id={s.id} className="grid gap-8 border-b border-slate-200 py-14 last:border-0 md:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 className="text-3xl">{s.title}</h2>
              <p className="mt-4 text-xl">{s.summary}</p>
              <p className="mt-4 max-w-2xl text-slate-600">{s.detail}</p>
              <Link href="/contact" className="btn btn-primary mt-7">Enquire about this service</Link>
            </div>
            <div className="h-fit rounded-lg bg-mist p-7">
              <h3 className="text-lg">What is included</h3>
              <ul className="mt-4 space-y-3">{s.includes.map((i) => <li key={i} className="flex gap-3"><Check className="mt-0.5 shrink-0 text-aqua-strong" aria-hidden />{i}</li>)}</ul>
            </div>
          </section>
        ))}

        <div className="grid items-center gap-8 pt-12 pb-2 md:grid-cols-[1.3fr_1fr]">
          <div>
          <h2 className="text-4xl">Project controls through our partner {partnerOrg.name}</h2>
          <p className="mt-3 max-w-2xl text-slate-600">{partnerOrg.blurb} <a className="link" href={partnerOrg.url} target="_blank" rel="noopener noreferrer">Visit {partnerOrg.name}</a>.</p>
        </div>
          <Scene name="planning" className="block aspect-[8/5] w-full rounded-xl" />
        </div>
        {services.filter((s) => s.group === "partner").map((s) => (
          <section key={s.id} id={s.id} className="grid gap-8 border-b border-slate-200 py-14 last:border-0 md:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 className="text-3xl">{s.title}</h2>
              <p className="mt-4 text-xl">{s.summary}</p>
              <p className="mt-4 max-w-2xl text-slate-600">{s.detail}</p>
              <Link href="/contact" className="btn btn-primary mt-7">Enquire about this service</Link>
            </div>
            <div className="h-fit rounded-lg bg-mist p-7">
              <h3 className="text-lg">What is included</h3>
              <ul className="mt-4 space-y-3">{s.includes.map((i) => <li key={i} className="flex gap-3"><Check className="mt-0.5 shrink-0 text-aqua-strong" aria-hidden />{i}</li>)}</ul>
            </div>
          </section>
        ))}

      </div>
      <CTA />
    </>
  );
}
