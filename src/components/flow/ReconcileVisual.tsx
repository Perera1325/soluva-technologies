/** Illustrative hero panel: two sources compared, results marked. Sample data only, no real records. */
const rows = [
  { a: "ORD-1041  Northwind Trading", b: "ORD-1041  Northwind Trading", tag: "Matched", tone: "text-aqua border-aqua/40 bg-aqua/10" },
  { a: "ORD-1042  Atlas Retail", b: "ORD-1042  Atlas Retail", tag: "Matched", tone: "text-aqua border-aqua/40 bg-aqua/10" },
  { a: "ORD-1043  9,720.00", b: "ORD-1043  9,270.00", tag: "Mismatch", tone: "text-violet-300 border-violet-300/40 bg-violet-300/10" },
  { a: "ORD-1044  Helix Supply", b: "not found", tag: "Missing", tone: "text-rose-300 border-rose-300/40 bg-rose-300/10" },
  { a: "ORD-1045  Orion Logistics", b: "ORD-1045  Orion  (x2)", tag: "Duplicate", tone: "text-amber-300 border-amber-300/40 bg-amber-300/10" },
] as const;

export function ReconcileVisual() {
  return (
    <figure aria-label="Illustration of two data sources being compared" className="relative">
      <div className="flow-sweep relative overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-4 shadow-2xl shadow-black/30 backdrop-blur sm:p-5">
        <div className="mb-3 flex items-center gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-white/25" /><span className="size-2.5 rounded-full bg-white/25" /><span className="size-2.5 rounded-full bg-white/25" />
          <span className="ml-3 text-xs font-medium tracking-wide text-slate-300">Reconciliation · sample data</span>
        </div>
        <div className="grid grid-cols-2 gap-2 px-1 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400"><span>Source A · Sales export</span><span>Source B · ERP export</span></div>
        <ul className="space-y-2">
          {rows.map((r, i) => (
            <li key={r.a} className="rounded-lg border border-white/10 bg-navy/60 p-2.5 text-xs text-slate-200 sm:text-[13px]">
              <div className="grid grid-cols-2 gap-2 font-mono"><span className="truncate">{r.a}</span><span className="truncate text-slate-300">{r.b}</span></div>
              <span style={{ "--d": `${0.5 + i * 0.45}s` } as React.CSSProperties} className={`flow-chip mt-2 inline-block rounded-md border px-2 py-0.5 text-[11px] font-semibold ${r.tone}`}>{r.tag}</span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-xs text-slate-400">Illustrative sample data. Not a real customer record.</figcaption>
    </figure>
  );
}
