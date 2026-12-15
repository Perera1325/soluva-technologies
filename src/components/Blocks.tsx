import Link from "next/link";
import { Github, Linkedin } from "./Icons";
import { founder } from "@/lib/site";
import { projects } from "@/lib/projects";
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

export function FounderProfile({ full = false }: { full?: boolean }) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,20rem)_1fr]">
      <div className="mx-auto w-full max-w-xs">
        {founder.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={founder.photo} alt={`Portrait of ${founder.name}`} width={640} height={800} className="aspect-[4/5] w-full rounded-lg object-cover" />
        ) : (
          <div role="img" aria-label="Founder photograph placeholder" className="grid aspect-[4/5] place-items-center rounded-lg border border-current/20 bg-deep text-center text-white">
            <div>
              <span className="font-display text-6xl font-semibold">VP</span>
              <p className="mt-3 text-sm">Founder photograph to be added</p>
            </div>
          </div>
        )}
      </div>
      <div>
        <h2 className="text-3xl sm:text-4xl">“{founder.slogan}”</h2>
        <p className="mt-6 font-display text-xl font-semibold">{founder.name}</p>
        <p className="opacity-70">{founder.role}</p>
        <p className="mt-5 max-w-xl opacity-85">{founder.message}</p>
        {full && (
          <>
            <h3 className="mt-7 text-lg">Technology and innovation interests</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {founder.interests.map((i) => <li key={i} className="rounded-md border border-current/20 px-4 py-1.5 text-sm">{i}</li>)}
            </ul>
          </>
        )}
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="btn btn-outline" href={founder.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin /> LinkedIn</a>
          <a className="btn btn-outline" href={founder.github} target="_blank" rel="noopener noreferrer"><Github /> GitHub</a>
        </div>
      </div>
    </div>
  );
}

export function FounderProjects() {
  if (projects.length === 0) return null;
  return (
    <section className="py-20">
      <div className="wrap">
        <SectionHead title="Projects by our founder" />
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <li key={p.title} className="card overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.image && <img src={p.image} alt="" loading="lazy" className="aspect-video w-full object-cover" />}
              <div className="p-6">
                <h3 className="text-xl">{p.title}</h3>
                <p className="mt-2 text-slate-600">{p.summary}</p>
                {p.tags && <p className="mt-3 text-sm text-slate-500">{p.tags.join(", ")}</p>}
                {p.link && <a className="link mt-4 inline-block" href={p.link} target="_blank" rel="noopener noreferrer">View {p.title}</a>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CTA({ title = "Let's solve something meaningful together." }: { title?: string }) {
  return (
    <section className="border-t border-slate-200 bg-mist py-16">
      <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <h2 className="max-w-2xl text-3xl sm:text-4xl">{title}</h2>
        <Link href="/contact" className="btn btn-primary shrink-0">Start a conversation</Link>
      </div>
    </section>
  );
}
