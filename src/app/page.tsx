import Link from "next/link";
import { projects } from "@/lib/projects";
import { ArrowRight, Check, Clock3, Layers, MapPin, Sparkles, Users } from "lucide-react";
import { CTA, SectionHead, TeamSection } from "@/components/Blocks";
import { Features } from "@/components/Features";
import { Globe } from "@/components/Globe";
import { DotField } from "@/components/DotField";
import { TidyScene } from "@/components/TidyScene";
import { Reveal } from "@/components/Motion";
import { ProblemCards } from "@/components/ProblemCards";
import { Process } from "@/components/Process";
import { SavingsCalculator } from "@/components/SavingsCalculator";
import { industries } from "@/lib/content";
import { partnerOrg, pillars, services } from "@/lib/services";
import { pageMeta } from "@/lib/seo";
import { Disclaimer } from "@/components/Gov";
import { divisions } from "@/lib/gov";
import { site } from "@/lib/site";

export const metadata = {
  ...pageMeta("Home", site.description, "/", "home"),
  title: { absolute: `${site.name} | ${site.tagline}` },
};

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <DotField />
        <div className="wrap relative flex min-h-[max(30rem,calc(100svh-19rem))] flex-col justify-between gap-16 pt-12 pb-10 sm:pt-20">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 bg-aqua-strong px-3 py-1.5 text-sm font-semibold text-white"><Sparkles size={16} aria-hidden /> Modern AI, made simple</p>
            <p className="mt-4 text-lg font-semibold sm:text-xl">Your team already has the work.<br className="hidden sm:block" /> We help AI make it easier.</p>
            <Link href="/services" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-aqua-strong hover:underline">See how <ArrowRight size={18} aria-hidden /></Link>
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
            <p className="mt-4 max-w-xl text-lg text-slate-300">Press Before and After to see what we mean: a heap of loose documents, requests and reports, sorted by our assistant onto shelves where each one has its place.</p>
          </div>
          <TidyScene />
        </div>
      </section>

      <section className="py-20">
        <div className="wrap">
          <SectionHead title="What we do" intro="Four ways we help people and companies get more done with modern AI." />
          <ul className="grid border-t border-slate-200 md:grid-cols-2">
            {pillars.map((p) => (
              <li key={p.id} className="border-b border-slate-200 md:odd:border-r md:odd:pr-10 md:even:pl-10">
                <div className="py-8">
                  <Link href={`/services#${p.id}`} className="group block">
                    <h3 className="text-2xl group-hover:text-aqua-strong">{p.title}</h3>
                    <p className="mt-2 text-slate-600">{p.short}</p>
                  </Link>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {services.filter((s) => p.groups.includes(s.group)).map((s) => (
                      <li key={s.id}><Link href={`/services#${s.id}`} className="inline-flex min-h-9 items-center rounded-md border border-slate-200 px-3 text-sm hover:border-aqua-strong hover:text-aqua-strong">{s.title}</Link></li>
                    ))}
                  </ul>
                </div>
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
              <Link href="/services#construction-qs" className="btn btn-primary">See construction and QS services</Link>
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

      <section className="border-y border-aqua/20 bg-gradient-to-b from-[#e3f3f4] via-[#eaf5f6] to-[#f3f7f9] py-20 sm:py-24">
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

      <section id="savings" aria-labelledby="savings-title" className="border-y border-slate-200 bg-mist py-20 sm:py-24">
        <div className="wrap">
          <Reveal className="mb-10 max-w-2xl">
            <h2 id="savings-title" className="accent-line text-3xl sm:text-4xl">What could simple AI give back to your team?</h2>
            <p className="mt-4 text-lg opacity-80">Add your own numbers in rupees. See how much time and pay goes into routine work each month, and what a modest saving is worth.</p>
          </Reveal>
          <SavingsCalculator />
        </div>
      </section>

      <section className="bg-deep py-20 text-white sm:py-24">
        <div className="wrap">
          <SectionHead title="Industries we serve" intro="Construction, banking, education, healthcare, government and professional services: solutions we can develop for each sector, starting in Sri Lanka with an international outlook." />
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

      <section aria-labelledby="global-team" className="border-t border-slate-200 py-20 sm:py-24">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="global-team" className="text-3xl sm:text-5xl">One team, working across time zones</h2>
            <p className="mt-4 text-lg text-slate-600">Our co-founders and partners are based in four regions, so there is someone to talk to in your day.</p>
          </div>
          <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
            <ul>
              {([
                [Users, "Co-founders and partners in four regions", "Sri Lanka, Australia, New Zealand and Europe, working together on every project."],
                [Clock3, "Someone in your time zone", "Daham looks after clients in Australia and New Zealand, and Anjana looks after clients in Europe."],
                [Layers, "Different skills, one team", "AI, software, cyber security, information systems, project management and quantity surveying."],
                [MapPin, "Online worldwide, on-site in Sri Lanka", "Work with us from anywhere. When you are in Sri Lanka, we can come to your office."],
              ] as const).map(([Icon, title, text]) => (
                <li key={title} className="flex gap-5 border-b border-slate-200 py-6 first:pt-0 last:border-0">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mist text-aqua-strong"><Icon size={22} aria-hidden /></span>
                  <div><h3 className="text-lg">{title}</h3><p className="mt-1 text-slate-600">{text}</p></div>
                </li>
              ))}
            </ul>
            <div className="overflow-hidden rounded-3xl bg-navy p-5 text-white sm:p-7">
              <Globe className="aspect-square w-full sm:aspect-[5/4]" />
              <h3 className="mt-2 text-2xl sm:text-3xl">One team, spread across the world.</h3>
              <p className="mt-2 text-slate-300">Drag the globe to turn it. Highlighted countries are where our team is based.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-white sm:py-24">
        <div className="wrap">
          <TeamSection />
        </div>
      </section>

      <section aria-labelledby="national" className="bg-ink py-20 text-white sm:py-24">
        <div className="wrap">
          <h2 id="national" className="max-w-3xl text-3xl sm:text-5xl">Building a digitally empowered Sri Lanka</h2>
          <p className="mt-6 max-w-3xl text-lg text-slate-300">We are not simply building software. We are working towards the digital foundations that help organisations, communities and nations move forward. This is a long-term ambition, and we say so plainly. Today it means research, honest proposals and careful pilots.</p>
          <ul className="mt-10 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
            {divisions.map((d) => (
              <li key={d.slug} className="bg-ink"><Link href={`/services/${d.slug}`} className="block h-full p-6 hover:bg-white/[0.05]"><p className="font-display text-lg font-semibold">{d.title}</p><p className="mt-2 text-sm text-slate-300">{d.short}</p></Link></li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/national-digital-vision" className="btn bg-emerald text-ink hover:bg-white">Read the national vision</Link>
            <Link href="/government-solutions" className="btn border border-white/30 text-white hover:border-white">Explore government solutions</Link>
          </div>
          <div className="mt-10"><Disclaimer dark /></div>
        </div>
      </section>

      <CTA />
    </>
  );
}
