import Link from "next/link";
import { Check } from "lucide-react";
import { CTA, PageHero } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";
import { Robot, type RobotName } from "@/components/Robot";
import { industries } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Industries", "Technology solutions Soluva can develop for insurance, logistics, hospitality, retail, manufacturing, healthcare, banking and agriculture.", "/industries", "industries");

export default function Industries() {
  return (
    <>
      <PageHero title="Built for businesses outside the IT industry" intro="The sections below describe solutions we can develop. They are not completed customer deployments." />
      {industries.map((ind, i) => (
        <section key={ind.id} id={ind.id} className={`py-16 sm:py-20 ${i % 2 ? "bg-mist" : ""}`}>
          <Reveal className="wrap grid items-center gap-8 md:grid-cols-2">
            <div className={i % 2 ? "md:order-2" : ""}>
              <h2 className="text-3xl sm:text-4xl">{ind.name}</h2>
              <p className="mt-4 text-lg text-slate-600">{ind.summary}</p>
              <h3 className="mt-7 text-base">What we can develop</h3>
              <ul className="mt-3 space-y-3">{ind.items.map((t) => <li key={t} className="flex gap-3"><Check className="mt-0.5 shrink-0 text-blue-strong" aria-hidden />{t}</li>)}</ul>
              <Link href="/contact" className="link mt-7 inline-block">Talk about {ind.name.toLowerCase()}</Link>
            </div>
            <div className="bg-navy grid min-h-72 place-items-center rounded-xl p-6">
              <Robot name={ind.bot as RobotName} className="w-48 sm:w-60" />
            </div>
          </Reveal>
        </section>
      ))}
      <section className="bg-deep py-16 text-white">
        <div className="wrap max-w-3xl">
          <h2 className="text-3xl">Conglomerates, education and other sectors</h2>
          <p className="mt-4 text-slate-300">Groups with several businesses often need shared reporting and consistent workflows. Schools and institutes need less paperwork and quicker answers. If your organisation is not listed, tell us what slows it down.</p>
          <Link href="/contact" className="btn btn-primary mt-7">Describe your challenge</Link>
        </div>
      </section>
      <CTA />
    </>
  );
}
