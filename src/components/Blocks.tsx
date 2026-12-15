import Link from "next/link";
import { Github, Linkedin } from "./Icons";
import { founder } from "@/lib/site";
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

export function CTA({ title = "Let's solve something meaningful together." }: { title?: string }) {
  return (
    <section className="border-t border-slate-200 bg-mist py-16">
      <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <h2 className="max-w-2xl text-3xl sm:text-4xl">{title}</h2>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link href="/demo" className="btn btn-primary">Book a demo</Link>
          <Link href="/contact" className="btn btn-outline">Start a conversation</Link>
        </div>
      </div>
    </section>
  );
}
