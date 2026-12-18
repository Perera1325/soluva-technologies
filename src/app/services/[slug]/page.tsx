import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Arch, Disclaimer, GovHero, InstitutionCTA, StatusKey, StatusTag, btnEmerald } from "@/components/Gov";
import { divisions } from "@/lib/gov";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() { return divisions.map((d) => ({ slug: d.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = divisions.find((x) => x.slug === slug);
  return d ? pageMeta(d.title, d.short, `/services/${d.slug}`, "services") : {};
}

export default async function Division({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = divisions.find((x) => x.slug === slug);
  if (!d) notFound();
  return (
    <>
      <GovHero title={d.title} intro={d.short}>
        <a href="/government-solutions#consultation" className={btnEmerald}>Request a technical consultation</a>
      </GovHero>
      <section className="py-16 sm:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="flex flex-wrap gap-2">{d.status.map((s) => <StatusTag key={s} status={s} />)}</p>
            <p className="mt-6 text-lg text-slate-700">{d.intro}</p>
            <p className="mt-4 text-slate-600"><span className="font-semibold">Our focus: </span>{d.focus}</p>
            {d.note && <p className="mt-8 border-l-4 border-emerald-strong bg-mist p-4 text-sm text-slate-700"><span className="font-semibold">Scope and limits. </span>{d.note}</p>}
          </div>
          <div>
            <h2 className="text-2xl">Services</h2>
            <ul className="mt-5 space-y-3">{d.services.map((s) => <li key={s} className="flex gap-3"><Check className="mt-0.5 shrink-0 text-emerald-strong" aria-hidden />{s}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="bg-ink py-16 text-white sm:py-20">
        <div className="wrap"><Arch id={d.arch} dark /></div>
      </section>
      <section className="py-16">
        <div className="wrap">
          <h2 className="text-2xl">How we label our work</h2>
          <div className="mt-6"><StatusKey /></div>
          <p className="mt-10 text-slate-600">See all six divisions on the <Link className="link" href="/services">services page</Link>, or read the <Link className="link" href="/government-solutions">government solutions overview</Link>.</p>
          <div className="mt-8"><Disclaimer /></div>
        </div>
      </section>
      <InstitutionCTA />
    </>
  );
}
