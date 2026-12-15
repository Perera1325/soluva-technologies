import Link from "next/link";
import { CTA, PageHero } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";
import { solutions } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Solutions", "AI, automation, enterprise software, document processing, analytics, support, cloud and consulting solutions from Soluva Technologies.", "/solutions", "solutions");

export default function Solutions() {
  return (
    <>
      <PageHero title="Solutions that start with your problem" intro="Ten areas we can help with. Each shows the problem, what we would build and how we would measure whether it worked." />
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[16rem_1fr]">
        <nav aria-label="Solutions on this page" className="lg:sticky lg:top-24 lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:block lg:space-y-1">
            {solutions.map((s) => <li key={s.id}><a href={`#${s.id}`} className="block rounded-md border border-slate-200 px-3 py-1.5 text-sm hover:bg-mist lg:rounded-lg lg:border-0">{s.title}</a></li>)}
          </ul>
        </nav>
        <div>
          {solutions.map((s) => (
            <section key={s.id} id={s.id} className="border-b border-slate-200 py-12 first:pt-0">
              <Reveal>
                <h2 className="text-2xl sm:text-3xl">{s.title}</h2>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div><h3 className="text-base text-slate-500">The business problem</h3><p className="mt-2">{s.problem}</p></div>
                  <div><h3 className="text-base text-aqua-strong">Our proposed solution</h3><p className="mt-2">{s.solution}</p></div>
                </div>
                <div className="mt-6 rounded-lg bg-mist p-5">
                  <h3 className="text-base">Outcomes we would measure</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">{s.measures.map((m) => <li key={m} className="rounded-md bg-white px-4 py-1.5 text-sm">{m}</li>)}</ul>
                </div>
                <Link href="/contact" className="link mt-5 inline-block">Discuss this solution</Link>
              </Reveal>
            </section>
          ))}
        </div>
      </div>
      <CTA />
    </>
  );
}
