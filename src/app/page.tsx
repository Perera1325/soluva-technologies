import Link from "next/link";
import { projects } from "@/lib/projects";
import { ArrowRight, BarChart3, Check, Cloud, Code2, Sparkles, Zap } from "lucide-react";
import { CTA, SectionHead, TeamSection } from "@/components/Blocks";
import { Features } from "@/components/Features";
import { DotField } from "@/components/DotField";
import { HeroConsole } from "@/components/HeroConsole";
import { Reveal } from "@/components/Motion";
import { ProblemCards } from "@/components/ProblemCards";
import { Process } from "@/components/Process";
import { industries } from "@/lib/content";
import { partnerOrg, services } from "@/lib/services";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = {
  ...pageMeta("Home", site.description, "/", "home"),
  title: { absolute: `${site.name} | ${site.tagline}` },
};

const capabilities = [
  [Sparkles, "AI & Machine Learning"], [Zap, "Automation"], [Cloud, "Cloud Engineering"], [BarChart3, "Data Intelligence"], [Code2, "Enterprise Software"],
] as const;

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <DotField />
        <div className="wrap relative flex min-h-[max(30rem,calc(100svh-19rem))] flex-col justify-between gap-16 pt-12 pb-10 sm:pt-20">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 bg-aqua-strong px-3 py-1.5 text-sm font-semibold text-white"><Sparkles size={16} aria-hidden /> AI for offices</p>
            <p className="mt-4 text-lg font-semibold sm:text-xl">Your team already has the work.<br className="hidden sm:block" /> We help AI make it easier.</p>
            <Link href="/services#ai-for-offices" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-aqua-strong hover:underline">See how <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <h1 className="accent-line text-[clamp(2.75rem,8.4vw,7.25rem)] leading-[0.95] tracking-[-0.035em]">Turning Complexity<br />Into Clarity.</h1>
        </div>
      </section>

      <section className="grid border-y border-slate-200 lg:grid-cols-[1fr_1fr_1fr]">
        <p className="px-5 py-8 font-display text-2xl leading-tight sm:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">Start with one task.</p>
        <p className="border-slate-200 px-5 pb-8 text-lg text-slate-600 sm:px-8 lg:border-x lg:pt-8">We transform complex business challenges into intelligent digital solutions.</p>
        <div className="flex flex-wrap content-center items-center gap-3 bg-aqua-strong px-5 py-8 text-white sm:px-8 [&_a]:whitespace-nowrap">
          <Link href="/demo" className="btn btn-spark">Book a demo <ArrowRight size={18} aria-hidden /></Link>
          <Link href="/solutions" className="btn btn-outline">Explore Our Solutions</Link>
        </div>
      </section>

      <section aria-label="Delivered for" className="border-b border-slate-200">
        <div className="wrap flex flex-wrap items-center gap-x-12 gap-y-3 py-7">
          <p className="text-sm font-semibold text-slate-600">Delivered for</p>
          {projects.map((p) => (
            <Link key={p.id} href={`/work#${p.id}`} className="inline-flex min-h-11 items-center font-display text-2xl font-semibold text-deep hover:text-aqua-strong">{p.title}</Link>
          ))}
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl sm:text-4xl">From tangled to clear</h2>
            <p className="mt-4 max-w-xl text-lg text-slate-300">Switch between before and after to see what we mean: the same work, with every stream in its own lane.</p>
          </div>
          <HeroConsole />
        </div>
      </section>

      <section aria-label="Technology capabilities" className="border-b border-slate-200 bg-white">
        <ul className="wrap flex flex-wrap justify-center gap-x-10 gap-y-4 py-7 lg:justify-between">
          {capabilities.map(([Icon, name]) => (
            <li key={name} className="flex items-center gap-2.5 font-display font-medium text-deep"><Icon size={20} className="text-aqua-strong" aria-hidden />{name}</li>
          ))}
        </ul>
      </section>

      <section className="py-20">
        <div className="wrap">
          <SectionHead title="Services for your office and your people" intro="Practical help to bring AI into daily work, grow skills and present them well." />
          <ul className="grid border-t border-slate-200 md:grid-cols-2">
            {services.filter((s) => s.group === "services").map((s) => (
              <li key={s.id} className="border-b border-slate-200 md:odd:border-r md:odd:pr-10 md:even:pl-10">
                <Link href={`/services#${s.id}`} className="group block py-7">
                  <h3 className="text-2xl group-hover:text-aqua-strong">{s.title}</h3>
                  <p className="mt-2 text-slate-600">{s.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-slate-200 py-20">
        <div className="wrap">
          <SectionHead title="Consultations in different fields" intro="Talk to us about AI, starting or growing a business, AI in banking, and civil engineering and QS." />
          <ul className="grid border-t border-slate-200 md:grid-cols-2">
            {services.filter((s) => s.group === "consultations").map((s) => (
              <li key={s.id} className="border-b border-slate-200 md:odd:border-r md:odd:pr-10 md:even:pl-10">
                <Link href={`/services#${s.id}`} className="group block py-7">
                  <h3 className="text-2xl group-hover:text-aqua-strong">{s.title}</h3>
                  <p className="mt-2 text-slate-600">{s.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-mist py-16">
        <div className="wrap grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-3xl sm:text-4xl">Our main partner: {partnerOrg.name}</h2>
            <p className="mt-4 max-w-xl text-lg text-slate-700">{partnerOrg.blurb}</p>
            <p className="mt-3 max-w-xl text-slate-700">Through them we offer project planning and programming, and delay analysis and extension of time support.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/services#planning-programming" className="btn btn-primary">See these services</Link>
              <a href={partnerOrg.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Visit {partnerOrg.name}</a>
            </div>
          </div>
          <ul className="space-y-3 rounded-2xl bg-white p-7">
            {["Planning and Programming", "Delay Analysis and EOT Support"].map((t) => <li key={t} className="flex gap-3 font-display text-xl"><Check aria-hidden className="mt-1 shrink-0 text-aqua-strong" size={20} />{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="border-t border-slate-200 py-20">
        <div className="wrap">
          <SectionHead title="Our work" intro="Recent websites and platforms we have delivered." />
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <li key={p.id}>
                <Link href={`/work#${p.id}`} className="card group flex h-full flex-col overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {p.image && <img src={p.image} alt={`${p.title} website`} loading="lazy" className="aspect-[19/10] w-full border-b border-slate-200 object-cover object-top" />}
                  <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-2xl group-hover:text-aqua-strong">{p.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-aqua-strong">{p.kind}</p>
                  <p className="mt-4 text-slate-600">{p.summary}</p>
                  <p className="mt-auto pt-6 text-sm">Delivered to {p.market}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24">
        <div className="wrap">
          <SectionHead title="Problems we solve" intro="Pick the one that sounds familiar and see how we would untangle it." />
          <ProblemCards />
        </div>
      </section>

      <section className="pt-20 sm:pt-24">
        <div className="wrap flex flex-wrap items-end justify-between gap-4">
          <SectionHead title="Solutions built around the problem" intro="We choose the technology after we understand the work." />
          <Link href="/solutions" className="link mb-12">View all ten solutions</Link>
        </div>
        <Features />
      </section>

      <section className="bg-deep py-20 text-white sm:py-24">
        <div className="wrap">
          <SectionHead title="Industries we serve" intro="Construction, banking and education: solutions we can develop for each sector, starting in Sri Lanka with an international outlook." />
          <ul className="grid gap-x-10 sm:grid-cols-3">
            {industries.map((i) => (
              <li key={i.id} className="border-t border-white/20">
                <Link href={`/industries#${i.id}`} className="group block py-6">
                  <h3 className="text-xl group-hover:text-aqua">{i.name}</h3>
                  <p className="mt-2 text-sm text-slate-300">{i.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="wrap">
          <SectionHead title="How we work" />
          <Process />
          <Link href="/approach" className="link mt-10 inline-block">Read our approach</Link>
        </div>
      </section>

      <section className="bg-navy py-20 text-white sm:py-24">
        <div className="wrap">
          <TeamSection />
        </div>
      </section>

      <CTA />
    </>
  );
}
