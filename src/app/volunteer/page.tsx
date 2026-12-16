import Link from "next/link";
import { ArrowRight, BookOpen, HandHeart, Soup, TreePine } from "lucide-react";
import { HeroArt } from "@/components/volunteer/Art";
import { DonateWidget } from "@/components/volunteer/DonateWidget";
import { Planned, VSection } from "@/components/volunteer/Parts";
import { Reveal } from "@/components/Motion";
import { faqs, initiative, programs, trustSections } from "@/lib/volunteer";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Make a Better World", "The Soluva volunteer initiative: honour loved ones, support children and protect nature through small acts of kindness.", "/volunteer", "volunteer");

const icons = { tree: TreePine, meal: Soup, hope: BookOpen };

export default function Volunteer() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-navy via-navy to-deep text-white">
        <div className="wrap grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold text-aqua">Soluva Technologies · Make a Better World</p>
            <h1 className="mt-5 text-5xl leading-[1.02] sm:text-7xl">{initiative.hero}</h1>
            <p className="mt-6 font-display text-2xl text-aqua">{initiative.support}</p>
            <p className="mt-5 max-w-xl text-lg text-slate-200">{initiative.description}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="#contribute" className="btn btn-spark">Donate $1</Link>
              <Link href="/volunteer/remember" className="btn border border-white/40 hover:bg-white hover:text-navy">Remember a Loved One</Link>
              <Link href="/volunteer/programs" className="btn btn-outline">Explore Our Programs <ArrowRight size={18} aria-hidden /></Link>
            </div>
            <p className="mt-5 max-w-xl text-sm text-slate-300">Online donations are not open yet. You can send a contribution intent and we will email you when they open.</p>
          </div>
          <HeroArt className="mx-auto w-full max-w-lg" />
        </div>
      </section>

      <section className="bg-deep py-14 text-center text-white">
        <Reveal className="wrap">
          <p className="mx-auto max-w-3xl font-display text-3xl leading-snug sm:text-5xl">“{initiative.quote}”</p>
          <p className="mx-auto mt-5 max-w-xl text-slate-200">You can give in memory of someone you deeply loved. We want to keep memories alive through meaningful actions.</p>
        </Reveal>
      </section>

      <VSection id="programs" title="Our three programs" intro="Each one is planned. We will show clearly which activities are planned and which are completed.">
        <ul className="grid gap-6 lg:grid-cols-3">
          {programs.map((p, i) => {
            const Icon = icons[p.id];
            return (
              <li key={p.id}>
                <Reveal delay={i * 0.08} className="h-full">
                  <Link href={`/volunteer/programs#${p.id}`} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-8 transition-shadow hover:shadow-xl">
                    <span className="grid size-14 place-items-center rounded-full bg-deep text-aqua"><Icon aria-hidden /></span>
                    <p className="mt-6 text-sm font-semibold text-slate-600">Program {p.number}</p>
                    <h3 className="mt-1 text-2xl group-hover:text-aqua-strong">{p.title}</h3>
                    <p className="mt-3 text-slate-700">{p.short}</p>
                    <p className="mt-auto pt-6"><Planned /></p>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </VSection>

      <VSection tone="white">
        <div className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-3xl sm:text-4xl">Digital Futures for Everyone</h2>
            <p className="mt-2 font-display text-xl text-aqua-strong">Empowering the Next Generation Through Technology.</p>
            <p className="mt-4 max-w-xl text-lg text-slate-700">We believe every child deserves the opportunity to understand, explore and participate in the digital world. Our educational outreach initiative aims to introduce children and young people in Sri Lanka to the technologies shaping our future.</p>
            <p className="mt-4"><Planned /></p>
            <Link href="/volunteer/digital-futures" className="btn btn-primary mt-6">Explore Digital Futures <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <p className="rounded-2xl bg-deep p-8 font-display text-2xl text-white">Because the future should not belong only to those who have access to technology.</p>
        </div>
      </VSection>

      <VSection id="contribute" tone="night" title="Start with as little as $1" intro="Choose a program, an amount and how often. This sends us your intention. No payment is taken here.">
        <div className="mx-auto max-w-2xl"><DonateWidget /></div>
      </VSection>

      <VSection tone="forest">
        <div className="grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-3xl sm:text-4xl">A place to remember</h2>
            <p className="mt-4 text-lg text-slate-200">Every contribution carries a story. Every act of kindness keeps a memory alive.</p>
            <p className="mt-4 text-slate-200">Tributes appear only after the donor agrees and we have reviewed and verified them. No private tribute is ever shown.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/volunteer/remember" className="btn btn-spark"><HandHeart aria-hidden size={18} /> Remember a loved one</Link>
              <Link href="/volunteer/tributes" className="btn btn-outline">See the tribute wall</Link>
            </div>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-8">
            <p className="font-display text-2xl">Our journey is just beginning.</p>
            <p className="mt-2 text-slate-200">No tributes have been published yet.</p>
          </div>
        </div>
      </VSection>

      <VSection tone="white" title="See the difference we make" intro="Every figure will come from a verified record. Until there is something to report, we say so.">
        <p className="max-w-2xl border-l-4 border-aqua pl-5 font-display text-2xl">Our journey is just beginning.</p>
        <Link href="/volunteer/impact" className="link mt-6 inline-block">How we report our impact</Link>
      </VSection>

      <VSection id="trust" title="Trust and transparency" intro="What we promise, and what we will not claim.">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {trustSections.map((s) => (
            <section key={s.id} id={s.id} className="rounded-2xl border border-slate-200 bg-white p-7">
              <h3 className="text-xl">{s.title}</h3>
              {s.body.map((t) => <p key={t} className="mt-3 text-slate-700">{t}</p>)}
              {s.id === "privacy" && <Link href="/privacy" className="link mt-4 inline-block">Privacy notice</Link>}
            </section>
          ))}
        </div>
      </VSection>

      <VSection id="faq" tone="white" title="Frequently asked questions">
        <ul className="max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map(([q, a]) => (
            <li key={q}>
              <details className="group py-5">
                <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 font-display text-lg font-semibold">{q}<span aria-hidden className="text-2xl text-aqua-strong transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-3 text-slate-700">{a}</p>
              </details>
            </li>
          ))}
        </ul>
      </VSection>

      <VSection tone="night">
        <div className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-3xl sm:text-4xl">Give your time as well</h2>
            <p className="mt-4 max-w-xl text-lg text-slate-200">Plant, cook, teach, fundraise or volunteer online. Tell us how you would like to help.</p>
            <Link href="/volunteer/join" className="btn btn-spark mt-7">Become a volunteer</Link>
          </div>
          <div className="rounded-2xl bg-deep p-8 text-center">
            <p className="text-sm font-semibold text-aqua">Soluva Technologies · Make a Better World</p>
            <p className="mt-3 font-display text-2xl">“{initiative.quote}”</p>
            <p className="mt-5 text-sm text-slate-200">Creating a Better World Through Intelligent Innovation.</p>
            <p className="text-sm text-slate-200">Turning Complexity Into Clarity.</p>
          </div>
        </div>
      </VSection>
    </>
  );
}
