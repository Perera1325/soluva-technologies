import Link from "next/link";
import { GraduationCap, Phone } from "lucide-react";
import { Github, Linkedin } from "./Icons";
import { coFounder, coFounderCount, founder, team, type Person } from "@/lib/site";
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

export function TeamGrid({ full = false, group = "all" }: { full?: boolean; group?: "all" | "cofounders" | "more-cofounders" | "partners" }) {
  const list = group === "more-cofounders" ? team.slice(2, coFounderCount) : group === "cofounders" ? team.slice(0, coFounderCount) : group === "partners" ? team.slice(coFounderCount) : team;
  const rows = full ? 7 : 6; // photo, area, name, role, slogan, [message], education
  const width = group === "more-cofounders" ? "lg:grid-cols-2 max-w-4xl" : "lg:grid-cols-2 xl:max-w-none xl:grid-cols-4";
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

function FounderCard({ person, badge }: { person: Person; badge: string }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/15 bg-white/5">
      <div className="relative">
        {person.photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={person.photo} alt={`Portrait of ${person.name}`} width={640} height={800} loading="lazy" className="aspect-[4/3] w-full object-cover object-[50%_18%]" />
        )}
        <span className="absolute left-5 top-5 rounded-full bg-aqua px-4 py-1.5 text-sm font-semibold text-navy">{badge}</span>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/80 to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-7 sm:p-9">
        <h3 className="text-3xl">{person.name}</h3>
        <p className="mt-3 font-display text-xl leading-snug text-aqua">“{person.slogan}”</p>
        <p className="mt-5 opacity-85">{person.message}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {person.interests.map((i) => <li key={i} className="rounded-md border border-white/20 px-3 py-1 text-sm">{i}</li>)}
        </ul>
        <div className="mt-6 flex gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-3">
          <GraduationCap aria-hidden className="mt-0.5 shrink-0 text-aqua" size={22} />
          <ul className="space-y-1 text-sm">
            {person.credentials.map((c) => (
              <li key={c.title}><span className="font-semibold">{c.title}</span>{c.school && <span className="block opacity-70">{c.school}</span>}</li>
            ))}
          </ul>
        </div>
        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          {person.linkedin && <a className="btn btn-outline" href={person.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin /> LinkedIn</a>}
          {person.github && <a className="btn btn-outline" href={person.github} target="_blank" rel="noopener noreferrer"><Github /> GitHub</a>}
        </div>
      </div>
    </article>
  );
}

export function FoundersSpotlight() {
  return (
    <div>
      <SectionHead title="Our founders" intro="Soluva started as an idea between two friends. Today they lead it together." />
      <div className="grid gap-8 lg:grid-cols-2">
        <FounderCard person={founder} badge="Founder" />
        <FounderCard person={coFounder} badge="Co-Founder" />
      </div>
    </div>
  );
}

export function TeamSection({ full = false }: { full?: boolean }) {
  return (
    <>
      <FoundersSpotlight />
      <div className="mt-20"><SectionHead title="Our co-founders" intro="Two more co-founders who lead Soluva with them, in their own regions." /></div>
      <TeamGrid full={full} group="more-cofounders" />
      <div className="mt-20"><SectionHead title="Our partners" intro="Four partners who work with Soluva in their own fields." /></div>
      <TeamGrid full={full} group="partners" />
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
