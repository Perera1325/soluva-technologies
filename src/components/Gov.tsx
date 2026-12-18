import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { architectures, disclaimer, statusInfo, type Status, type Step } from "@/lib/gov";

/** Dark page header for the institutional pages. */
export function GovHero({ title, intro, children }: { title: string; intro: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "56px 56px" }} />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-emerald/60" />
      <div className="wrap relative pt-24 pb-16 md:pt-32 md:pb-20">
        <h1 className="max-w-4xl text-4xl leading-[1.04] sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-300">{intro}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

export const btnEmerald = "btn bg-emerald text-ink hover:bg-white";
export const btnGhostLight = "btn border border-white/30 text-white hover:border-white";

export function StatusTag({ status }: { status: Status }) {
  const s = statusInfo[status];
  const tone = status === "current" ? "border-emerald-strong text-emerald-strong" : status === "proposed" ? "border-aqua-strong text-aqua-strong" : "border-slate-400 text-slate-600";
  return <span title={s.meaning} className={`inline-block rounded-sm border px-2 py-0.5 text-xs font-semibold ${tone}`}>{s.label}</span>;
}

export function StatusKey() {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {(Object.keys(statusInfo) as Status[]).map((k) => (
        <div key={k} className="border-l-2 border-emerald-strong pl-4">
          <dt><StatusTag status={k} /></dt>
          <dd className="mt-2 text-sm text-slate-600">{statusInfo[k].meaning}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Disclaimer({ dark = false }: { dark?: boolean }) {
  return (
    <p className={`max-w-3xl border-l-4 py-1 pl-4 text-sm ${dark ? "border-emerald text-slate-300" : "border-emerald-strong text-slate-600"}`}>{disclaimer}</p>
  );
}

/** A left-to-right flow that stacks vertically on small screens. */
export function ArchFlow({ steps, title, dark = false }: { steps: Step[]; title?: string; dark?: boolean }) {
  return (
    <figure>
      {title && <figcaption className="mb-4 font-display text-xl font-semibold">{title}</figcaption>}
      <ol className="flex flex-col items-stretch gap-2 lg:flex-row lg:gap-0">
        {steps.map((s, i) => (
          <li key={s.name} className="flex flex-col items-stretch gap-2 lg:flex-1 lg:flex-row lg:items-stretch lg:gap-0">
            <div className={`flex-1 border p-4 ${dark ? "border-white/20 bg-white/[0.04]" : "border-slate-300 bg-white"}`}>
              <p className="font-display font-semibold">{s.name}</p>
              <p className={`mt-1 text-sm ${dark ? "text-slate-300" : "text-slate-600"}`}>{s.note}</p>
            </div>
            {i < steps.length - 1 && (
              <span aria-hidden className={`grid place-items-center ${dark ? "text-emerald" : "text-emerald-strong"}`}>
                <ChevronRight className="hidden lg:block" size={22} />
                <ChevronDown className="lg:hidden" size={22} />
              </span>
            )}
          </li>
        ))}
      </ol>
      <p className={`mt-3 text-xs ${dark ? "text-slate-400" : "text-slate-500"}`}>Conceptual reference architecture. This is a proposed design, not an existing or deployed national system.</p>
    </figure>
  );
}

export function Arch({ id, dark }: { id: keyof typeof architectures; dark?: boolean }) {
  return <ArchFlow steps={architectures[id].steps} title={architectures[id].title} dark={dark} />;
}

export function InstitutionCTA({ title = "Discuss an infrastructure challenge with us." }: { title?: string }) {
  return (
    <section className="bg-ink py-16 text-white">
      <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <h2 className="max-w-2xl text-3xl sm:text-4xl">{title}</h2>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link href="/government-solutions#consultation" className={btnEmerald}>Request a technical consultation</Link>
          <Link href="/projects" className={btnGhostLight}>Propose a pilot project</Link>
        </div>
      </div>
    </section>
  );
}
