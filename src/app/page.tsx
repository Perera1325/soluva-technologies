import Link from "next/link";
import { BarChart3, Bot, Cloud, Code2, FileSearch, GitBranch, Sparkles, Zap } from "lucide-react";
import { CTA, FounderProfile, SectionHead } from "@/components/Blocks";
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
      <section className="bg-navy text-white">
        <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-24">
          <div>
            <h1 className="text-5xl sm:text-6xl">Turning Complexity Into Clarity.</h1>
            <p className="mt-6 max-w-xl text-lg text-slate-300 sm:text-xl">We transform complex business challenges into intelligent digital solutions, and help your people use AI with confidence.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/solutions" className="btn btn-primary">Explore Our Solutions</Link>
              <Link href="/contact" className="btn btn-outline">Let&apos;s Work Together</Link>
            </div>
            <p className="mt-8 text-sm text-slate-400">Based in Sri Lanka. Working with clients worldwide.</p>
          </div>
          <HeroConsole />
        </div>
      </section>

      <section aria-label="Technology capabilities" className="border-b border-slate-200 bg-white">
        <ul className="wrap flex flex-wrap justify-center gap-x-10 gap-y-4 py-7 lg:justify-between">
          {capabilities.map(([Icon, name]) => (
            <li key={name} className="flex items-center gap-2.5 font-display font-medium text-deep"><Icon size={20} className="text-blue-strong" aria-hidden />{name}</li>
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
                  <h3 className="text-2xl group-hover:text-blue-strong">{s.title}</h3>
                  <p className="mt-2 text-slate-600">{s.summary}</p>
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
                  <Icon className="mt-1 shrink-0 text-blue-strong " aria-hidden />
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
                  <h3 className="text-xl group-hover:text-blue">{i.name}</h3>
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
