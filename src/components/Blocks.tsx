import Link from "next/link";
import { GraduationCap, Phone } from "lucide-react";
import { Github, Linkedin } from "./Icons";
import { coFounderCount, founder, qsPartners, team, type Person } from "@/lib/site";
import { Reveal } from "./Motion";
import { DotField } from "./DotField";

export function PageHero({ title, intro }: { title: string; intro: string }) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200">
      <DotField />
      <div className="wrap relative pt-24 pb-14 md:pt-36">
        <h1 className="accent-line max-w-4xl text-4xl leading-[1.02] sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-600">{intro}</p>
      </div>
    </section>
  );
}

export function SectionHead({ title, intro }: { title: string; intro?: string }) {
  return (
    <Reveal className="mb-10 max-w-2xl">
      <h2 className="accent-line text-3xl sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg opacity-80">{intro}</p>}
    </Reveal>
  );
}

export function FounderProfile({ full = false, person = founder }: { full?: boolean; person?: Person }) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,20rem)_1fr]">
      <div className="mx-auto w-full max-w-xs">
        {person.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={person.photo} alt={`Portrait of ${person.name}`} width={640} height={800} className="aspect-[4/5] w-full rounded-lg object-cover" />
        ) : (
          <div role="img" aria-label="Photograph placeholder" className="grid aspect-[4/5] place-items-center rounded-lg border border-current/20 bg-deep text-center text-white">
            <div>
              <span className="font-display text-6xl font-semibold">{person.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>
              
            </div>
          </div>
        )}
      </div>
      <div>
        <h2 className="text-3xl sm:text-4xl">“{person.slogan}”</h2>
        <p className="mt-6 font-display text-xl font-semibold">{person.name}</p>
        <p className="opacity-70">{person.role}</p>
        <p className="mt-5 max-w-xl opacity-85">{person.message}</p>
        {full && (
          <>
            <h3 className="mt-7 text-lg">Focus areas</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {person.interests.map((i) => <li key={i} className="rounded-md border border-current/20 px-4 py-1.5 text-sm">{i}</li>)}
            </ul>
          </>
        )}
        <div className="mt-7 flex flex-wrap gap-3">
          {person.linkedin && <a className="btn btn-outline" href={person.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin /> LinkedIn</a>}
          {person.phone && <a className="btn btn-spark" href={`tel:${person.phone.replace(/\s/g, "")}`}><Phone aria-hidden size={18} /> Call {person.phone}</a>}
          {person.github && <a className="btn btn-outline" href={person.github} target="_blank" rel="noopener noreferrer"><Github /> GitHub</a>}
        </div>
      </div>
    </div>
  );
}

export function TeamGrid({ full = false, group = "all" }: { full?: boolean; group?: "all" | "cofounders" | "partners" }) {
  const list = group === "cofounders" ? team.slice(0, coFounderCount) : group === "partners" ? team.slice(coFounderCount) : team;
  const rows = full ? 7 : 6; // photo, area, name, role, slogan, [message], education
  const width = "lg:grid-cols-2 xl:max-w-none xl:grid-cols-4";
  return (
    // Subgrid rows keep photo, name, slogan and education lined up across every card in a row.
    <ul className={`mx-auto grid gap-x-8 sm:grid-cols-2 ${width}`}>
      {list.map(({ person, area }) => (
        <li key={person.name} className="grid pb-14" style={{ gridRow: `span ${rows}`, gridTemplateRows: "subgrid" }}>
          {person.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={person.photo} alt={`Portrait of ${person.name}`} width={640} height={800} loading="lazy" className="aspect-[4/5] w-full rounded-lg object-cover" />
          ) : <span />}
          <p className="mt-5 flex items-start gap-3 text-sm font-semibold"><span aria-hidden className="mt-2 h-0.5 w-8 shrink-0 bg-aqua" />{area}</p>
          <h3 className="mt-2 text-2xl">{person.name}</h3>
          <p className="opacity-70">{person.role}</p>
          <p className="mt-4 font-display text-lg leading-snug">“{person.slogan}”</p>
          {full && <p className="mt-4 text-sm opacity-85">{person.message}</p>}
          <div className="mt-5 flex gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-3">
            <GraduationCap aria-hidden className="mt-0.5 shrink-0 text-aqua" size={22} />
            <ul className="space-y-1 text-sm">
              {person.credentials.map((c) => (
                <li key={c.title}>
                  <span className="font-semibold">{c.title}</span>
                  {c.school && <span className="block opacity-70">{c.school}</span>}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function QsPartnersGrid() {
  return (
    <ul className="grid gap-6 lg:grid-cols-3">
      {qsPartners.map((q) => (
        <li key={q.name} className="flex flex-col rounded-lg border border-white/15 bg-white/5 p-7">
          <div className="flex items-center gap-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={q.photo} alt={`Portrait of ${q.name}`} width={96} height={96} loading="lazy" className="h-24 w-24 shrink-0 rounded-full object-cover ring-2 ring-aqua/60" />
            <div>
              <h3 className="text-2xl">{q.name}</h3>
              <p className="mt-1 text-sm opacity-70">{q.titles[0]}</p>
            </div>
          </div>
          <p className="mt-5 flex flex-wrap gap-2">
            {q.titles.slice(1).map((t) => <span key={t} className="rounded-full border border-white/20 px-3 py-1 text-xs">{t}</span>)}
          </p>
          <p className="mt-4 text-sm opacity-85">{q.bio}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {q.quals.map((c) => <li key={c} className="rounded bg-white/10 px-2.5 py-1 text-xs font-semibold text-aqua">{c}</li>)}
          </ul>
          <ul className="mt-5 space-y-1.5 text-sm">
            {q.skills.map((k) => <li key={k} className="flex gap-2"><span aria-hidden className="mt-2 h-0.5 w-4 shrink-0 bg-aqua" />{k}</li>)}
          </ul>
        </li>
      ))}
    </ul>
  );
}

export function TeamSection({ full = false }: { full?: boolean }) {
  return (
    <>
      <SectionHead title="Meet our team" intro="Four co-founders who lead Soluva together." />
      <div><TeamGrid full={full} group="cofounders" /></div>
      <div className="mt-20"><SectionHead title="Our partners" intro="Four partners who work with Soluva in their own fields." /></div>
      <TeamGrid full={full} group="partners" />
      <div className="mt-20"><SectionHead title="Our construction and QS partners" intro="People we work with on construction, quantity surveying and project controls projects." /></div>
      <QsPartnersGrid />
    </>
  );
}

export function CTA({ title = "Let's solve something meaningful together." }: { title?: string }) {
  return (
    <section className="border-t border-slate-200 bg-mist py-16">
      <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <h2 className="max-w-2xl text-3xl sm:text-4xl">{title}</h2>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link href="/demo" className="btn btn-spark">Book a demo</Link>
          <Link href="/contact" className="btn btn-outline">Start a conversation</Link>
        </div>
      </div>
    </section>
  );
}
