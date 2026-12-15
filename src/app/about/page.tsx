import { CTA, FounderProfile, PageHero, SectionHead } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";
import { coFounder, coFounderAu, partnerEu } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("About Us", "The vision, mission, philosophy and values of Soluva Technologies, an emerging technology company in Sri Lanka.", "/about", "about");

const values = [
  ["Innovation", "Try better ways, and keep the ones that prove useful."],
  ["Integrity", "Say what we can do, what we cannot and what is still unproven."],
  ["Simplicity", "Prefer the solution people can understand and maintain."],
  ["Trust", "Handle information carefully and keep our promises."],
  ["Excellence", "Care about the details, including the ones nobody asked for."],
  ["Human-Centered Technology", "Design for the people who use it, and keep them in control."],
];

export default function About() {
  return (
    <>
      <PageHero title="Technology that makes work clearer" intro="Soluva Technologies is an emerging enterprise technology and business solutions company focused on real business problems." />
      <section className="py-20">
        <div className="wrap grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-lg bg-mist p-8 sm:p-10">
            <h2 className="text-2xl">Our vision</h2>
            <p className="mt-4 font-display text-2xl leading-snug sm:text-3xl">To make intelligent technology accessible and useful for businesses everywhere.</p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-lg bg-deep p-8 text-white sm:p-10">
            <h2 className="text-2xl">Our mission</h2>
            <p className="mt-4 font-display text-2xl leading-snug sm:text-3xl">To transform real-world business challenges into practical, reliable and intelligent digital solutions.</p>
          </Reveal>
        </div>
      </section>
      <section className="pb-20">
        <div className="wrap grid gap-12 md:grid-cols-2">
          <div>
            <SectionHead title="Our story" />
            <p>Soluva is at the beginning of its journey. It was founded by Vinod Ravindu Perera around a simple observation: many organisations that are not technology companies still depend on manual work, scattered data and slow reporting.</p>
            <p className="mt-4">We are building Soluva to close that gap, starting in Sri Lanka with the intention of serving businesses internationally.</p>
          </div>
          <div>
            <SectionHead title="Our philosophy" />
            <p>Understand before building. The most useful technology often looks modest: it removes a step, answers a question or shows a problem early.</p>
            <p className="mt-4">We name what is a concept, what is a prototype and what is ready, and we judge our work by what changes for the people doing it.</p>
          </div>
        </div>
      </section>
      <section className="bg-mist py-20">
        <div className="wrap">
          <SectionHead title="Our values" />
          <dl className="grid gap-x-10 md:grid-cols-2">
            {values.map(([v, t]) => (
              <div key={v} className="border-t border-slate-300 py-6">
                <dt className="font-display text-xl font-semibold">{v}</dt>
                <dd className="mt-2 text-slate-600">{t}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section id="founder" className="bg-navy py-20 text-white">
        <div className="wrap"><FounderProfile full /></div>
      </section>
      <section id="co-founder" className="bg-deep py-20 text-white">
        <div className="wrap"><FounderProfile full person={coFounder} /></div>
      </section>
      <section id="australia-new-zealand" className="bg-navy py-20 text-white">
        <div className="wrap"><FounderProfile full person={coFounderAu} /></div>
      </section>
      <section id="europe" className="bg-deep py-20 text-white">
        <div className="wrap"><FounderProfile full person={partnerEu} /></div>
      </section>
      <CTA />
    </>
  );
}
