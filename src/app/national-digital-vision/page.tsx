import Link from "next/link";
import { Disclaimer, GovHero, InstitutionCTA, StatusKey, btnEmerald, btnGhostLight } from "@/components/Gov";
import { challenges, roadmap } from "@/lib/gov";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Building a Digitally Empowered Sri Lanka", "Soluva Technologies' long-term vision for contributing to Sri Lanka's digital transformation: potential challenges, technology approaches and a staged roadmap.", "/national-digital-vision", "solutions");

export default function Vision() {
  return (
    <>
      <GovHero title="Building a digitally empowered Sri Lanka" intro="A digitally empowered nation is built on reliable infrastructure, connected institutions, secure systems, accessible services and technology that works for everyone.">
        <Link href="/government-solutions" className={btnEmerald}>Explore government solutions</Link>
        <Link href="/government-solutions#consultation" className={btnGhostLight}>Partner with Soluva</Link>
      </GovHero>

      <section className="py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <h2 className="text-3xl sm:text-4xl">An ambition, honestly stated</h2>
          <div className="space-y-4 text-lg text-slate-600">
            <p>We are not simply building software. We are working towards the digital foundations that help organisations, communities and nations move forward.</p>
            <p>That is an ambition, not an achievement. Soluva is an emerging company. We have not built national infrastructure, and we hold no government contract. What we can offer today is research, honest proposals and careful pilots, step by step, with the institutions who choose to work with us.</p>
          </div>
        </div>
      </section>

      <section id="challenges" className="scroll-mt-24 border-y border-slate-200 bg-mist py-16 sm:py-20">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">Challenges digital modernisation can address</h2>
          <p className="mt-4 max-w-3xl text-slate-600">These are potential challenges, not findings. We do not claim that every one exists in every Sri Lankan institution. Each should be investigated through evidence-based research, institutional consultation and authorised technical assessment. For each, we suggest a possible technology approach.</p>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
              <caption className="sr-only">Potential challenges and possible technology approaches</caption>
              <thead><tr className="bg-black text-white"><th scope="col" className="w-12 border border-black p-3">No.</th><th scope="col" className="w-1/3 border border-black p-3">Potential challenge</th><th scope="col" className="border border-black p-3">Possible technology approach</th></tr></thead>
              <tbody>
                {challenges.map((c, i) => (
                  <tr key={c.problem} className="bg-white align-top"><td className="border border-black p-3">{i + 1}</td><th scope="row" className="border border-black p-3 font-semibold">{c.problem}</th><td className="border border-black p-3 text-slate-700">{c.approach}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">A staged transformation roadmap</h2>
          <p className="mt-4 max-w-3xl text-slate-600">Illustrative stages. Durations depend on access, approvals and what each pilot teaches us. The State, not Soluva, decides what scales.</p>
          <ol className="mt-12 grid gap-0 lg:grid-cols-5">
            {roadmap.map((r, i) => (
              <li key={r.phase} className="relative border-t-4 border-emerald-strong pt-5 pr-6 pb-8 lg:pb-0">
                <p className="font-display text-sm font-semibold text-emerald-strong">Stage {i + 1}</p>
                <p className="mt-1 font-display text-xl font-semibold">{r.phase}</p>
                <p className="mt-2 text-sm text-slate-600">{r.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">Working towards a connected Sri Lanka</h2>
          <p className="mt-4 max-w-3xl text-slate-600">We seek to engage with relevant ministries, government departments, regulators, universities, telecommunications providers and public institutions, through consultation, research, assessments, proofs of concept and pilots. Details and a way to get in touch are on the government solutions page.</p>
          <Link href="/government-solutions" className="btn btn-primary mt-6">Government solutions</Link>
          <div className="mt-12"><StatusKey /></div>
        </div>
      </section>

      <section className="py-10"><div className="wrap"><Disclaimer /></div></section>
      <InstitutionCTA />
    </>
  );
}
