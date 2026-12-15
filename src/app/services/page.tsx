import Link from "next/link";
import { Check } from "lucide-react";
import { CTA, PageHero } from "@/components/Blocks";
import { services } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Services", "AI for office work, on-site office programmes, mentoring and personal branding support from Soluva Technologies.", "/services", "services");

export default function Services() {
  return (
    <>
      <PageHero title="Services for people and teams" intro="Alongside building software, we help organisations and individuals put technology to good use. Online worldwide, and on-site in Sri Lanka." />
      <div className="wrap py-6">
        {services.map((s) => (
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
