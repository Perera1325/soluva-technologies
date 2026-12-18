import Link from "next/link";
import { Arch, Disclaimer, GovHero, InstitutionCTA, btnEmerald } from "@/components/Gov";
import { pilots } from "@/lib/gov";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Proposed Pilot Projects", "Ten potential pilot projects Soluva Technologies could propose to institutions, each with problem, solution, security, accessibility, phases, metrics and dependencies.", "/projects", "solutions");

const rows = (p: (typeof pilots)[number]): [string, React.ReactNode][] => [
  ["Problem statement", p.problem], ["Proposed solution", p.solution], ["Intended beneficiaries", p.beneficiaries], ["Technical architecture", p.architecture],
  ["Security considerations", p.security], ["Accessibility considerations", p.accessibility],
  ["Implementation phases", <ol key="ph" className="list-decimal space-y-1 pl-5">{p.phases.map((x) => <li key={x}>{x}</li>)}</ol>],
  ["Evaluation metrics", <ul key="m" className="list-disc space-y-1 pl-5">{p.metrics.map((x) => <li key={x}>{x}</li>)}</ul>],
  ["Estimated dependencies", <ul key="d" className="list-disc space-y-1 pl-5">{p.dependencies.map((x) => <li key={x}>{x}</li>)}</ul>],
];

export default function Projects() {
  return (
    <>
      <GovHero title="Proposed pilot projects" intro="Ten ideas for small, measurable pilots. They are proposals for discussion. None has been implemented, and we publish no results or impact figures, because there are none yet.">
        <Link href="/government-solutions#consultation" className={btnEmerald}>Propose a pilot project</Link>
      </GovHero>
      <section className="py-14">
        <div className="wrap">
          <Disclaimer />
          <nav aria-label="Pilot projects" className="mt-10">
            <ol className="grid gap-x-10 md:grid-cols-2">
              {pilots.map((p, i) => <li key={p.id} className="border-b border-slate-200 py-3"><a href={`#${p.id}`} className="flex gap-3 hover:text-aqua-strong"><span className="w-6 shrink-0 text-sm text-slate-500">{i + 1}</span><span className="font-semibold">{p.title}</span></a></li>)}
            </ol>
          </nav>
          <p className="mt-6 text-sm text-slate-600">Existing client work is on the <Link className="link" href="/work">work page</Link>.</p>
        </div>
      </section>
      <div className="wrap pb-16">
        {pilots.map((p, i) => (
          <article key={p.id} id={p.id} className="scroll-mt-24 border-t-2 border-black py-12">
            <p className="text-sm font-semibold text-emerald-strong">Pilot {i + 1} of {pilots.length}. Proposal</p>
            <h2 className="mt-1 text-3xl">{p.title}</h2>
            <dl className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
              {rows(p).map(([t, v]) => (
                <div key={t} className="border-l-2 border-slate-300 pl-4"><dt className="text-sm font-semibold text-slate-500">{t}</dt><dd className="mt-1 text-slate-800">{v}</dd></div>
              ))}
            </dl>
          </article>
        ))}
      </div>
      <section className="bg-ink py-16 text-white"><div className="wrap"><Arch id="government" dark /></div></section>
      <InstitutionCTA title="Have a service that could be a pilot?" />
    </>
  );
}
