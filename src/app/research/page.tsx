import { ExternalLink } from "lucide-react";
import { Disclaimer, GovHero, InstitutionCTA } from "@/components/Gov";
import { inProgress, publications, researchAreas, researchProfile } from "@/lib/gov";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Research, Policy and Innovation", "Soluva Technologies' research areas in digital infrastructure, public services, AI, cybersecurity, cloud and digital inclusion, with a clear list of published and unpublished work.", "/research", "insights");

export default function Research() {
  return (
    <>
      <GovHero title="Research, policy and innovation" intro="Evidence should come before proposals. These are the areas we study, and a plain list of what is published and what is not." />
      <section className="py-16 sm:py-20">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">Research areas</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {researchAreas.map(([t, d]) => <li key={t} className="border-l-2 border-emerald-strong pl-4"><p className="font-display font-semibold">{t}</p><p className="mt-1 text-sm text-slate-600">{d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-mist py-16 sm:py-20">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">Published research</h2>
          <p className="mt-4 max-w-3xl text-slate-600">Preprints by our founder. Preprints have not been peer reviewed. Source references are in each paper.</p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[46rem] border-collapse bg-white text-left text-sm">
              <caption className="sr-only">Published research</caption>
              <thead><tr className="bg-black text-white">{["Title", "Author", "Date", "Methodology", "Status"].map((h) => <th key={h} scope="col" className="border border-black p-3">{h}</th>)}</tr></thead>
              <tbody>
                {publications.map((p) => (
                  <tr key={p.title} className="align-top"><th scope="row" className="border border-black p-3 font-semibold">{p.title}</th><td className="border border-black p-3">{p.author}</td><td className="border border-black p-3">{p.date}</td><td className="border border-black p-3">{p.method}</td><td className="border border-black p-3">{p.status}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <a className="link mt-6 inline-flex items-center gap-2" href={researchProfile} target="_blank" rel="noopener noreferrer">View on ResearchGate <ExternalLink size={16} aria-hidden /></a>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">Not yet published</h2>
          <p className="mt-4 max-w-3xl text-slate-600">Work in progress and proposals. These are separate from published research and should not be cited as findings.</p>
          <ul className="mt-8 space-y-4">{inProgress.map((p) => <li key={p.title} className="border border-slate-300 p-5"><p className="font-semibold">{p.title}</p><p className="mt-1 text-sm text-slate-600">{p.status}</p></li>)}</ul>
          <p className="mt-10 max-w-3xl text-sm text-slate-600">Our security research uses only non-intrusive, publicly observable checks, and we do not publish vulnerability details of named systems. Issues are reported to the owner and to Sri Lanka CERT through responsible disclosure.</p>
          <div className="mt-8"><Disclaimer /></div>
        </div>
      </section>
      <InstitutionCTA title="Interested in collaborating on research?" />
    </>
  );
}
