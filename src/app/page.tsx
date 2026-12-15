import Link from "next/link";
import { projects } from "@/lib/projects";
import { ArrowRight, BarChart3, Bot, Cloud, Code2, FileSearch, GitBranch, Sparkles, Zap } from "lucide-react";
import { CTA, FounderProfile, SectionHead } from "@/components/Blocks";
import { DotField } from "@/components/DotField";
import { HeroConsole } from "@/components/HeroConsole";
import { Reveal } from "@/components/Motion";
import { ProblemCards } from "@/components/ProblemCards";
import { Process } from "@/components/Process";
import { industries } from "@/lib/content";
import { services } from "@/lib/services";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = {
  ...pageMeta("Home", site.description, "/", "home"),
  title: { absolute: `${site.name} | ${site.tagline}` },
};

const capabilities = [
  [Sparkles, "AI & Machine Learning"], [Zap, "Automation"], [Cloud, "Cloud Engineering"], [BarChart3, "Data Intelligence"], [Code2, "Enterprise Software"],
] as const;

const preview = [
  { icon: Zap, title: "AI Business Automation", text: "Routine steps handled automatically, exceptions sent to people.", id: "automation" },
  { icon: Bot, title: "Enterprise AI Assistants", text: "Answers drawn from your own approved knowledge.", id: "ai" },
  { icon: FileSearch, title: "Intelligent Document Processing", text: "Scans and PDFs turned into checked, usable data.", id: "documents" },
  { icon: BarChart3, title: "Business Intelligence", text: "One trusted view of how the business is doing.", id: "analytics" },
  { icon: GitBranch, title: "Workflow Automation", text: "Every request owned, tracked and moving.", id: "workflow" },
  { icon: Code2, title: "Custom Software Engineering", text: "Applications shaped around the way you work.", id: "software" },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <DotField />
        <div className="wrap relative flex min-h-[max(30rem,calc(100svh-19rem))] flex-col justify-between gap-16 pt-12 pb-10 sm:pt-20">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 bg-leaf-strong px-3 py-1.5 text-sm font-semibold text-white"><Sparkles size={16} aria-hidden /> AI for offices</p>
            <p className="mt-4 text-lg font-semibold sm:text-xl">Your team already has the work.<br className="hidden sm:block" /> We help AI make it easier.</p>
            <Link href="/services#ai-for-offices" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-leaf-strong hover:underline">See how <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <h1 className="accent-line text-[clamp(2.75rem,8.4vw,7.25rem)] leading-[0.95] tracking-[-0.035em]">Turning Complexity<br />Into Clarity.</h1>
        </div>
      </section>

      <section className="grid border-y border-slate-200 lg:grid-cols-[1fr_1fr_1fr]">
        <p className="px-5 py-8 font-display text-2xl leading-tight sm:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">Start with one task.</p>
        <p className="border-slate-200 px-5 pb-8 text-lg text-slate-600 sm:px-8 lg:border-x lg:pt-8">We transform complex business challenges into intelligent digital solutions.</p>
        <div className="flex flex-wrap content-center items-center gap-3 bg-leaf-strong px-5 py-8 text-white sm:px-8 [&_a]:whitespace-nowrap">
          <Link href="/contact" className="btn bg-navy text-white hover:bg-deep">Let&apos;s Work Together</Link>
          <Link href="/solutions" className="btn btn-outline">Explore Our Solutions</Link>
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
            <li key={name} className="flex items-center gap-2.5 font-display font-medium text-deep"><Icon size={20} className="text-leaf-strong" aria-hidden />{name}</li>
          ))}
        </ul>
      </section>

      <section className="py-20">
        <div className="wrap">
          <SectionHead title="Services for your office and your people" intro="Practical help to bring AI into daily work, grow skills and present them well." />
          <ul className="grid border-t border-slate-200 md:grid-cols-2">
            {services.map((s) => (
              <li key={s.id} className="border-b border-slate-200 md:odd:border-r md:odd:pr-10 md:even:pl-10">
                <Link href={`/services#${s.id}`} className="group block py-7">
                  <h3 className="text-2xl group-hover:text-leaf-strong">{s.title}</h3>
                  <p className="mt-2 text-slate-600">{s.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-slate-200 py-20">
        <div className="wrap">
          <SectionHead title="Our work" intro="Recent websites and platforms we have delivered." />
          <ul className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <li key={p.id}>
                <Link href={`/work#${p.id}`} className="card group flex h-full flex-col p-7">
                  <h3 className="text-2xl group-hover:text-leaf-strong">{p.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-leaf-strong">{p.kind}</p>
                  <p className="mt-4 text-slate-600">{p.summary}</p>
                  <p className="mt-auto pt-6 text-sm">Delivered to {p.market}</p>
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

      <section className="py-20 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHead title="Solutions built around the problem" intro="We choose the technology after we understand the work." />
            <Link href="/solutions" className="link">View all ten solutions</Link>
          </div>
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {preview.map(({ icon: Icon, title, text, id }) => (
              <li key={title}>
                <Link href={`/solutions#${id}`} className="group flex gap-5 py-6 transition-colors hover:bg-mist sm:px-4">
                  <Icon className="mt-1 shrink-0 text-leaf-strong " aria-hidden />
                  <span>
                    <span className="block font-display text-xl font-semibold">{title}</span>
                    <span className="mt-1 block text-slate-600">{text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-deep py-20 text-white sm:py-24">
        <div className="wrap">
          <SectionHead title="Industries we want to serve" intro="These are solutions we can develop for each sector, starting in Sri Lanka with an international outlook." />
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((i) => (
              <li key={i.id} className="border-t border-white/20">
                <Link href={`/industries#${i.id}`} className="group block py-6">
                  <h3 className="text-xl group-hover:text-leaf">{i.name}</h3>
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
        <div className="wrap"><Reveal><FounderProfile /></Reveal></div>
      </section>

      <CTA />
    </>
  );
}
