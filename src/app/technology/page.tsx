import Link from "next/link";
import { Arch, Disclaimer, GovHero, InstitutionCTA } from "@/components/Gov";
import { architectures, principles } from "@/lib/gov";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Technology and Reference Architecture", "Five conceptual reference architectures and the engineering principles behind Soluva Technologies' proposals for digital government, cloud, security, AI and connectivity.", "/technology", "approach");

export default function Technology() {
  const ids = Object.keys(architectures) as (keyof typeof architectures)[];
  return (
    <>
      <GovHero title="Technology and reference architecture" intro="Five conceptual architectures that show how we think about digital government, cloud, security, AI and connectivity. They are design references for discussion." />
      <section className="py-14"><div className="wrap"><Disclaimer /></div></section>
      <div className="wrap space-y-16 pb-16">
        {ids.map((id) => <section key={id} id={id} className="scroll-mt-24"><Arch id={id} /></section>)}
      </div>
      <section className="bg-ink py-16 text-white sm:py-20">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">Engineering principles</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map(([t, d]) => <li key={t} className="border-l-2 border-emerald pl-4"><p className="font-display font-semibold">{t}</p><p className="text-sm text-slate-300">{d}</p></li>)}
          </ul>
          <p className="mt-10 text-sm text-slate-400">Read about the six divisions on the <Link className="text-emerald underline underline-offset-4" href="/services">services page</Link>.</p>
        </div>
      </section>
      <InstitutionCTA />
    </>
  );
}
