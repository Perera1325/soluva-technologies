import Link from "next/link";
import { Check } from "lucide-react";
import { CTA, PageHero } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";
import { Robot, type RobotName } from "@/components/Robot";
import { Scene, type SceneName } from "@/components/Scene";
import { industries } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Industries", "Technology solutions Soluva can develop for the construction, banking, education, healthcare, government and professional services sectors.", "/industries", "industries");

export default function Industries() {
  return (
    <>
      <PageHero title="Built for the sectors we serve" intro="The sections below describe solutions we can develop. They are not completed customer deployments." />
      {industries.map((ind, i) => (
        <section key={ind.id} id={ind.id} className={`py-16 sm:py-20 ${i % 2 ? "bg-mist" : ""}`}>
          <Reveal className="wrap grid items-center gap-8 md:grid-cols-2">
            <div className={i % 2 ? "md:order-2" : ""}>
              <h2 className="text-3xl sm:text-4xl">{ind.name}</h2>
              <p className="mt-4 text-lg text-slate-600">{ind.summary}</p>
              <h3 className="mt-7 text-base">What we can develop</h3>
              <ul className="mt-3 space-y-3">{ind.items.map((t) => <li key={t} className="flex gap-3"><Check className="mt-0.5 shrink-0 text-aqua-strong" aria-hidden />{t}</li>)}</ul>
              <p className="mt-7 flex flex-wrap gap-x-6 gap-y-2"><Link href="/contact" className="link">Talk about {ind.name.toLowerCase()}</Link><Link href={ind.related.href} className="link">{ind.related.label}</Link></p>
            </div>
            <div className="relative overflow-hidden rounded-xl">
              <Scene name={ind.id as SceneName} className="block aspect-[8/5] w-full" />
              <Robot name={ind.bot as RobotName} className="absolute -bottom-2 left-3 w-24 sm:w-28" />
            </div>
          </Reveal>
        </section>
      ))}
      <section className="bg-deep py-16 text-white">
        <div className="wrap max-w-3xl">
          <h2 className="text-3xl">Another sector?</h2>
          <p className="mt-4 text-slate-300">Our focus is the six sectors above. If your organisation works in another field, tell us what slows it down and we will say honestly whether we can help.</p>
          <Link href="/contact" className="btn btn-primary mt-7">Describe your challenge</Link>
        </div>
      </section>
      <CTA />
    </>
  );
}
