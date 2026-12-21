import Link from "next/link";
import { Check, Clock, Languages, ShieldCheck, UserCheck } from "lucide-react";
import { CTA, PageHero, SectionHead } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";
import { Robot } from "@/components/Robot";
import { Scene } from "@/components/Scene";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Soluva for Sri Lanka",
  "Soluva's goal: use agentic AI to help make Sri Lanka's digital public services simple, secure and queue-free. Early-stage vision and plan, not a government project.",
  "/sri-lanka",
  "industries",
);

const pillars = [
  { icon: Clock, title: "Services that finish online", text: "Check what is needed, upload the documents, see where the application stands, all without a trip to the office." },
  { icon: Languages, title: "Help in your own language", text: "A plain-language assistant in Sinhala, Tamil and English that explains the steps and catches missing items before you submit." },
  { icon: UserCheck, title: "Officers keep the decisions", text: "AI handles the routine steps. People handle the cases that need judgement, and they receive a complete, organised file." },
  { icon: ShieldCheck, title: "Secure and private by design", text: "Role-based access, a record of who viewed what, encryption, and no citizen data used to train models without permission." },
];

const steps = [
  { t: "Study", d: "Pick one frequent public service. Measure how long it takes today and how many visits it needs." },
  { t: "Design", d: "Map the steps with the people who run the service, so the digital version fits the real rules." },
  { t: "Pilot", d: "Build it for one office that agrees to try it, with data protection and security checks first." },
  { t: "Measure", d: "Compare time, visits and errors before and after, and publish what we learn honestly." },
  { t: "Grow", d: "Only then repeat it for the next service, one step at a time." },
];

export default function SriLanka() {
  return (
    <>
      <PageHero
        title="A Sri Lanka without the queue."
        intro="Our goal is to use agentic AI to help make Sri Lanka's digital infrastructure and public services simple, secure and fast, so that people spend their time living, not waiting."
      />

      <section className="py-16 sm:py-20">
        <Reveal className="wrap grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="accent-line text-3xl sm:text-4xl">Why we want to do this</h2>
            <p className="mt-5 text-lg text-slate-600">Many people in Sri Lanka know the trip: travel to an office, wait in line, and learn that a document is missing or the officer is away. It costs a day of pay, a day of work and a lot of patience.</p>
            <p className="mt-4 text-lg text-slate-600">We believe most of those steps can be handled well online, at any hour, with a person still making the important decisions. Our aim is a calmer, freer everyday life for people who deal with public services.</p>
          </div>
          <div className="relative overflow-hidden rounded-xl">
            <Scene name="government" className="block aspect-[8/5] w-full" />
            <Robot name="support" className="absolute -bottom-2 left-3 w-24 sm:w-28" />
          </div>
        </Reveal>
      </section>

      <section className="bg-deep py-16 text-white sm:py-20">
        <div className="wrap">
          <SectionHead title="What we want to build" intro="Four ideas guide everything we study and design." />
          <ul className="grid gap-x-10 gap-y-2 sm:grid-cols-2">
            {pillars.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t border-white/20 py-6">
                <Icon className="text-aqua" aria-hidden />
                <h3 className="mt-3 text-xl">{title}</h3>
                <p className="mt-2 text-slate-300">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="wrap">
          <SectionHead title="How we would start" intro="Small, careful steps, one service at a time." />
          <ol className="grid gap-6 md:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.05}>
                <li className="h-full rounded-lg bg-mist p-6">
                  <p className="text-sm font-semibold text-aqua-strong">Step {i + 1}</p>
                  <h3 className="mt-1 text-xl">{s.t}</h3>
                  <p className="mt-3 text-slate-600">{s.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <Reveal className="wrap max-w-3xl">
          <h2 className="text-3xl">What this is, and what it is not</h2>
          <ul className="mt-6 space-y-3">
            {[
              "Soluva is an early-stage company. This page describes our goal and plan.",
              "We have not built a national system, and we do not have a government partnership or contract.",
              "Any real project would need the agreement of the responsible public office, and must be checked against Sri Lanka's Personal Data Protection Act and that office's own rules.",
              "We do not comment on, test or access any government website as part of this plan.",
            ].map((t) => <li key={t} className="flex gap-3"><Check className="mt-0.5 shrink-0 text-aqua-strong" aria-hidden />{t}</li>)}
          </ul>
          <p className="mt-7 text-slate-600">If you work in a public office, a university or an organisation that wants to explore this with us, we would be glad to hear from you. You can also read <Link href="/insights/public-services-without-the-queue" className="link">how a queue-free public service could work</Link>.</p>
        </Reveal>
      </section>

      <CTA title="Help us start with one service." />
    </>
  );
}
