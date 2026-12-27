import Link from "next/link";
import { CTA, PageHero, SectionHead, TeamSection } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("About Us", "The vision, mission, philosophy and values of Soluva Technologies, an emerging technology company in Sri Lanka.", "/about", "about");

const focus = [
  { tag: "Our main goal", title: "Sri Lanka's digital infrastructure", text: "We want to use agentic AI to help make Sri Lanka's digital public services simple, secure and free of queues. This is our goal and plan, not yet a completed project.", href: "/sri-lanka", label: "Read our goal" },
  { tag: "Worldwide", title: "Agentic AI business solutions and mentoring", text: "Practical AI solutions for businesses anywhere, and mentoring for teams and individuals who want to finish their own work faster with modern AI.", href: "/services", label: "See our services" },
];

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
      <section className="pt-16">
        <div className="wrap max-w-3xl">
          <h2 className="text-2xl">Soluva Technologies at a glance</h2>
          <p className="mt-4">Soluva Technologies is an emerging AI, automation and software company based in Sri Lanka. It was founded by Vinod Ravindu Perera, with Siyath Sathnidu as co-founder. We help organisations and individuals use AI and automation well, through practical solutions, mentoring and consultations, and we are working toward making Sri Lanka's digital public services simpler and more secure.</p>
          <p className="mt-4">Soluva Technologies (soluvatechnologies.com) is a separate company from similarly named businesses in other countries.</p>
        </div>
      </section>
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
        <div className="wrap">
          <SectionHead title="What we focus on" intro="Two parts to our work, in the order we think about them." />
          <ul className="grid gap-6 md:grid-cols-3">
            {focus.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.05}>
                <li className="flex h-full flex-col rounded-lg bg-mist p-7">
                  <p className="text-sm font-semibold text-aqua-strong">{f.tag}</p>
                  <h3 className="mt-2 text-2xl">{f.title}</h3>
                  <p className="mt-3 flex-1 text-slate-600">{f.text}</p>
                  <Link href={f.href} className="link mt-5 inline-block">{f.label}</Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section className="pb-20">
        <div className="wrap grid gap-12 md:grid-cols-2">
          <div>
            <SectionHead title="Our story" />
            <p>Soluva is at the beginning of its journey. It was founded by Vinod Ravindu Perera around a simple observation: many organisations that are not technology companies still depend on manual work, scattered data and slow reporting.</p>
            <p className="mt-4">We are building Soluva to close that gap, starting in Sri Lanka with the intention of serving businesses internationally.</p>
            <p className="mt-4">Today our work is built around two parts: our goal of helping make Sri Lanka's digital public services simple and queue-free with agentic AI; and AI solutions, mentoring and personal branding support for businesses and people worldwide.</p>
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
      <section id="founders" className="bg-navy py-20 text-white">
        <div className="wrap">
          <TeamSection full />
        </div>
      </section>
      <CTA />
    </>
  );
}
