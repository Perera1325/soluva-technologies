import { Download } from "lucide-react";
import { reports, verified } from "@/data/impact";

const sum = (r: { quantity: number }[]) => r.reduce((a, b) => a + b.quantity, 0);

export function ImpactBoard() {
  const byCurrency = verified.contributions.reduce<Record<string, number>>((m, c) => ({ ...m, [c.currency]: (m[c.currency] ?? 0) + c.amount }), {});
  const metrics: [string, string | null][] = [
    ["Total verified contributions", Object.keys(byCurrency).length ? Object.entries(byCurrency).map(([c, a]) => `${a.toLocaleString("en")} ${c}`).join(" · ") : null],
    ["Trees actually planted", verified.treesPlanted.length ? sum(verified.treesPlanted).toLocaleString("en") : null],
    ["Meals actually provided", verified.mealsProvided.length ? sum(verified.mealsProvided).toLocaleString("en") : null],
    ["Children supported", verified.childrenSupported.length ? sum(verified.childrenSupported).toLocaleString("en") : null],
    ["Completed volunteer initiatives", verified.initiativesCompleted.length ? sum(verified.initiativesCompleted).toLocaleString("en") : null],
  ];
  const any = metrics.some(([, v]) => v);
  return (
    <div>
      {!any && (
        <div className="rounded-2xl border border-white/15 bg-white/5 p-8 text-white">
          <p className="font-display text-3xl">Our journey is just beginning.</p>
          <p className="mt-3 max-w-2xl text-slate-200">We have no verified results to report yet. We will never show estimates or invented numbers: every figure here will come from a verified record.</p>
        </div>
      )}
      <ul className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${any ? "" : "mt-6"}`}>
        {metrics.map(([label, value]) => (
          <li key={label} className="rounded-2xl bg-white p-6 text-night">
            <p className="text-sm font-semibold text-slate-600">{label}</p>
            <p className={`mt-2 font-display ${value ? "text-4xl" : "text-lg text-slate-500"}`}>{value ?? "Not yet verified"}</p>
          </li>
        ))}
      </ul>
      <h2 id="reports" className="mt-16 text-3xl text-white">Monthly impact reports</h2>
      {reports.length === 0 ? (
        <p className="mt-4 max-w-2xl text-slate-200">Verified monthly reports will be published here. None have been published yet.</p>
      ) : (
        <ul className="mt-6 grid gap-3">
          {reports.map((r) => (
            <li key={r.file}><a href={r.file} className="flex items-center justify-between rounded-xl bg-white p-5 text-night hover:bg-sage"><span><span className="block text-sm text-slate-600">{r.month}</span><span className="font-semibold">{r.title}</span></span><Download aria-hidden /></a></li>
          ))}
        </ul>
      )}
    </div>
  );
}
