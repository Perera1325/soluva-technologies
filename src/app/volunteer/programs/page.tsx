import Link from "next/link";
import { Check } from "lucide-react";
import { Planned, VHero, VSection } from "@/components/volunteer/Parts";
import { programs } from "@/lib/volunteer";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Our Programs", "Three Soluva volunteer programs: a tree in their memory, a meal of hope, and hope for the next generation.", "/volunteer/programs", "volunteer");

export default function Programs() {
  return (
    <>
      <VHero title="Our programs" intro="Three ways to turn a small contribution into something lasting. Every program is planned, and we show clearly what is planned and what is complete." />
      {programs.map((p, i) => (
        <VSection key={p.id} id={p.id} tone={i % 2 ? "white" : "paper"}>
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-sm font-semibold text-slate-600">Program {p.number}</p>
              <h2 className="mt-1 text-3xl sm:text-5xl">{p.title}</h2>
              <p className="mt-4"><Planned /></p>
              <p className="mt-6 max-w-2xl text-lg text-slate-700">{p.description}</p>
              <div className="mt-6 max-w-2xl rounded-xl border-l-4 border-gold bg-gold/15 p-5 text-sm">
                {p.notes.map((n) => <p key={n} className="mt-1 first:mt-0">{n}</p>)}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/volunteer/remember?program=${p.id}`} className="btn btn-forest">Remember a loved one</Link>
                <Link href="/volunteer#contribute" className="btn btn-outline">Send a contribution intent</Link>
              </div>
            </div>
            <div className="h-fit rounded-2xl bg-forest p-7 text-white">
              <h3 className="text-lg">{p.id === "tree" ? "What each tribute holds" : "What it includes"}</h3>
              <ul className="mt-4 space-y-3">{p.features.map((f) => <li key={f} className="flex gap-3"><Check aria-hidden className="mt-0.5 shrink-0 text-gold" />{f}</li>)}</ul>
            </div>
          </div>
        </VSection>
      ))}
    </>
  );
}
