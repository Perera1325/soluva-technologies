import Link from "next/link";
import { Arch, Disclaimer, GovHero, btnEmerald, btnGhostLight, StatusKey } from "@/components/Gov";
import { InquiryForm } from "@/components/InquiryForm";
import { challenges, divisions, engagement, method, pilots, principles, roadmap } from "@/lib/gov";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Government Solutions", "Concept proposals from Soluva Technologies for digital public services, secure systems and national digital infrastructure in Sri Lanka. Reference architecture, pilot ideas and how to start a conversation.", "/government-solutions", "solutions");

export default function GovernmentSolutions() {
  return (
    <>
      <GovHero title="Government solutions" intro="Concept proposals for digital public services, secure systems and national digital infrastructure in Sri Lanka. We are an emerging company, so everything on this page is a proposal for discussion, not a delivered system.">
        <a href="#consultation" className={btnEmerald}>Request a technical consultation</a>
        <Link href="/projects" className={btnGhostLight}>Propose a pilot project</Link>
      </GovHero>

      <section className="py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-3xl sm:text-4xl">Executive overview</h2>
            <p className="mt-5 text-lg text-slate-600">Many public services still ask people to travel, queue and repeat the same documents. Sri Lanka already has national programmes for identity, payments and local-government digitalisation. What citizens notice next is whether a specific service finishes end to end.</p>
          </div>
          <div className="space-y-4 text-slate-600">
            <p>Soluva would help institutions design and test that last stretch: shared building blocks, secure interfaces between systems, officer tools and citizen help in Sinhala, Tamil and English.</p>
            <p>We would work under the direction of the Ministry of Digital Economy, ICTA, GovTech and the institution that owns each service, reuse national platforms instead of duplicating them, and hand every output over to the State.</p>
            <p>A detailed concept proposal is available on request.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-mist py-14">
        <div className="wrap">
          <h2 className="text-2xl sm:text-3xl">What is current, proposed, research or ambition</h2>
          <p className="mt-3 mb-8 max-w-2xl text-slate-600">We label every capability so nobody has to guess. Each division carries these tags.</p>
          <StatusKey />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">National digital transformation vision</h2>
          <p className="mt-5 max-w-3xl text-lg text-slate-600">A digitally empowered nation is built on reliable infrastructure, connected institutions, secure systems, accessible services and technology that works for everyone. Our long-term aim is to contribute to that, step by step, through small proven pilots.</p>
          <Link href="/national-digital-vision" className="link mt-6 inline-block">Read the full vision</Link>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">Problem areas to investigate</h2>
          <p className="mt-4 max-w-3xl text-slate-600">These are potential challenges. We do not claim that each one exists in every institution. Each would be investigated through research, consultation and authorised assessment.</p>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {challenges.slice(0, 6).map((c) => (
              <li key={c.problem} className="border border-slate-300 bg-white p-5"><p className="font-display font-semibold">{c.problem}</p><p className="mt-2 text-sm text-slate-600">{c.approach}</p></li>
            ))}
          </ul>
          <Link href="/national-digital-vision#challenges" className="link mt-6 inline-block">See all twelve</Link>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">Proposed technical solutions</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {divisions.map((d) => (
              <li key={d.slug} className="flex flex-col border border-slate-300 p-5">
                <h3 className="text-xl">{d.title}</h3>
                <p className="mt-2 flex-1 text-sm text-slate-600">{d.short}</p>
                <Link href={`/services/${d.slug}`} className="link mt-4 text-sm">Read more</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink py-16 text-white sm:py-20">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">Reference architecture</h2>
          <p className="mt-4 mb-10 max-w-3xl text-slate-300">How a citizen request could pass through a secure, interoperable service. It reuses national identity and payment platforms and wraps existing back-end systems with adapters.</p>
          <Arch id="government" dark />
          <p className="mt-8"><Link href="/technology" className="font-semibold text-emerald underline underline-offset-4">All five reference architectures</Link></p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">Potential pilot projects</h2>
          <p className="mt-4 max-w-3xl text-slate-600">Ten ideas we could propose to willing institutions. Each lists its problem, solution, security and accessibility considerations, phases, evaluation metrics and dependencies.</p>
          <ul className="mt-8 grid gap-x-10 md:grid-cols-2">
            {pilots.map((p, i) => (
              <li key={p.id} className="border-b border-slate-200 py-3"><Link href={`/projects#${p.id}`} className="flex items-baseline gap-3 hover:text-aqua-strong"><span className="w-6 shrink-0 text-sm text-slate-500">{i + 1}</span><span className="font-semibold">{p.title}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-mist py-16 sm:py-20">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">Security and governance principles</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map(([t, d]) => (<li key={t} className="border-l-2 border-emerald-strong pl-4"><p className="font-display font-semibold">{t}</p><p className="text-sm text-slate-600">{d}</p></li>))}
          </ul>
          <p className="mt-10 max-w-3xl text-sm text-slate-600">We do not display security certifications, legal registrations, partnerships or compliance claims, because we have none to show yet. We will publish them only when evidence exists.</p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl sm:text-4xl">Implementation methodology</h2>
            <ol className="mt-8 space-y-4">
              {method.map(([t, d], i) => (<li key={t} className="grid grid-cols-[2rem_1fr] gap-3"><span className="font-display text-lg font-semibold text-emerald-strong">{i + 1}</span><div><p className="font-semibold">{t}</p><p className="text-sm text-slate-600">{d}</p></div></li>))}
            </ol>
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl">A staged path</h2>
            <ol className="mt-8 space-y-4">
              {roadmap.map((r) => (<li key={r.phase} className="border-l-2 border-slate-300 pl-4"><p className="font-semibold">{r.phase}</p><p className="text-sm text-slate-600">{r.text}</p></li>))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-mist py-16 sm:py-20">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">Collaboration proposal</h2>
          <p className="mt-4 max-w-3xl text-slate-600">We seek to work with relevant ministries, departments, regulators, universities, telecommunications providers and public institutions. Ways we could engage:</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {engagement.map((e) => <li key={e} className="border border-slate-300 bg-white px-4 py-2 text-sm">{e}</li>)}
          </ul>
          <p className="mt-8 max-w-3xl text-slate-600">We do not currently hold a partnership, contract or approval with any government body. If that changes, we will say so here with evidence.</p>
        </div>
      </section>

      <section id="consultation" className="scroll-mt-24 bg-ink py-16 text-white sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-3xl sm:text-4xl">Request a technical consultation</h2>
            <p className="mt-4 text-slate-300">Use this form for government, institutional or enterprise inquiries. We read every one. Please describe your challenge in general terms.</p>
            <p className="mt-4 text-sm text-slate-400">Do not send confidential infrastructure details, credentials, vulnerability reports or citizens' personal data through this form.</p>
          </div>
          <InquiryForm />
        </div>
      </section>

      <section className="py-10"><div className="wrap"><Disclaimer /></div></section>
    </>
  );
}
