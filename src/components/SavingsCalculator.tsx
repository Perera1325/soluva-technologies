"use client";
import { useId, useMemo, useState } from "react";
import Link from "next/link";

type Task = { id: string; label: string; hours: number };

// Starting values only. Every number can be changed by the visitor.
const defaultTasks: Task[] = [
  { id: "entry", label: "Typing or copying data between files", hours: 12 },
  { id: "reports", label: "Writing routine reports", hours: 10 },
  { id: "quotes", label: "Preparing quotations and cost sheets", hours: 14 },
  { id: "docs", label: "Checking documents and contracts", hours: 8 },
  { id: "questions", label: "Answering the same customer or staff questions", hours: 10 },
  { id: "followups", label: "Scheduling, reminders and follow-ups", hours: 6 },
  { id: "invoices", label: "Invoices and payment tracking", hours: 8 },
];

const HOURS_PER_MONTH = 176; // 22 working days x 8 hours

const num = (v: string) => {
  const n = Number(v.replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? n : 0;
};
const rs = (n: number) => "Rs. " + Math.round(n).toLocaleString("en-LK");

const input = "mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base font-semibold text-navy focus:border-aqua-strong focus:outline-none focus:ring-2 focus:ring-aqua/40";

export function SavingsCalculator() {
  const uid = useId();
  const [team, setTeam] = useState("5");
  const [pay, setPay] = useState("150000");
  const [share, setShare] = useState(30);
  const [cost, setCost] = useState("");
  const [on, setOn] = useState<Record<string, boolean>>({ entry: true, reports: true, quotes: false, docs: false, questions: true, followups: false, invoices: true });
  const [hours, setHours] = useState<Record<string, string>>(Object.fromEntries(defaultTasks.map((t) => [t.id, String(t.hours)])));

  const r = useMemo(() => {
    const people = Math.max(0, num(team));
    const rate = num(pay) / HOURS_PER_MONTH;
    const taskHours = defaultTasks.reduce((s, t) => s + (on[t.id] ? Math.min(num(hours[t.id]), HOURS_PER_MONTH) : 0), 0);
    const savedHoursPerPerson = (taskHours * share) / 100;
    const savedHours = savedHoursPerPerson * people;
    const monthly = savedHours * rate;
    const project = num(cost);
    return { people, taskHours, savedHours, monthly, yearly: monthly * 12, days: savedHours / 8, payback: project > 0 && monthly > 0 ? project / monthly : null };
  }, [team, pay, share, cost, on, hours]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <fieldset>
            <legend className="text-lg font-semibold text-navy">1. Which routine work takes your team's time?</legend>
            <p className="mt-1 text-sm text-slate-600">Tick what applies and change the hours per person each month to match your own office.</p>
            <ul className="mt-4 space-y-2">
              {defaultTasks.map((t) => (
                <li key={t.id} className={`flex flex-wrap items-center justify-between gap-3 rounded-lg border px-3 py-2.5 transition-colors ${on[t.id] ? "border-aqua-strong/40 bg-mist" : "border-slate-200"}`}>
                  <label className="flex min-h-9 flex-1 cursor-pointer items-center gap-3 text-sm font-medium text-navy">
                    <input type="checkbox" className="h-5 w-5 shrink-0 accent-[#0b6e7a]" checked={!!on[t.id]} onChange={(e) => setOn({ ...on, [t.id]: e.target.checked })} />
                    {t.label}
                  </label>
                  <label className="flex items-center gap-2 text-xs text-slate-600">
                    <span className="sr-only">Hours per person per month for {t.label}</span>
                    <input inputMode="numeric" disabled={!on[t.id]} value={hours[t.id]} onChange={(e) => setHours({ ...hours, [t.id]: e.target.value.replace(/[^\d]/g, "").slice(0, 3) })} className="min-h-9 w-16 rounded-md border border-slate-300 bg-white px-2 text-center text-sm font-semibold text-navy disabled:bg-slate-100 disabled:text-slate-400" />
                    hrs / person / month
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${uid}-team`} className="text-sm font-medium text-slate-700">2. People doing this work</label>
              <input id={`${uid}-team`} inputMode="numeric" value={team} onChange={(e) => setTeam(e.target.value.replace(/[^\d]/g, "").slice(0, 4))} className={input} />
            </div>
            <div>
              <label htmlFor={`${uid}-pay`} className="text-sm font-medium text-slate-700">Average monthly pay per person (Rs.)</label>
              <input id={`${uid}-pay`} inputMode="numeric" value={pay} onChange={(e) => setPay(e.target.value.replace(/[^\d]/g, "").slice(0, 9))} className={input} />
              <p className="mt-1 text-xs text-slate-500">Include EPF, ETF and benefits if you want the full cost.</p>
            </div>
          </div>

          <div className="mt-6">
            <label htmlFor={`${uid}-share`} className="flex items-baseline justify-between text-sm font-medium text-slate-700">
              <span>3. How much of that time do you expect to save?</span>
              <span className="text-base font-semibold text-aqua-strong">{share}%</span>
            </label>
            <input id={`${uid}-share`} type="range" min={10} max={70} step={5} value={share} onChange={(e) => setShare(Number(e.target.value))} className="mt-3 w-full accent-[#0b6e7a]" />
            <p className="mt-1 text-xs text-slate-500">This is your own estimate. We start low on purpose. After we look at your work, we give you a realistic figure.</p>
          </div>
        </div>

        <div className="flex flex-col rounded-xl bg-navy p-6 text-white">
          <p className="text-sm text-slate-300">Time and pay your team could get back</p>
          <dl className="mt-4 space-y-5" aria-live="polite">
            <div>
              <dt className="text-xs text-slate-400">Each month</dt>
              <dd className="mt-1 text-3xl font-semibold sm:text-4xl">{rs(r.monthly)}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Each year</dt>
              <dd className="mt-1 text-3xl font-semibold text-foam sm:text-4xl">{rs(r.yearly)}</dd>
            </div>
            <div className="border-t border-white/15 pt-4">
              <dt className="text-xs text-slate-400">Working time freed each month</dt>
              <dd className="mt-1 text-lg font-semibold">{Math.round(r.savedHours).toLocaleString("en-LK")} hours <span className="text-sm font-normal text-slate-300">({r.days.toFixed(r.days < 10 ? 1 : 0)} working days)</span></dd>
            </div>
          </dl>

          <div className="mt-6 border-t border-white/15 pt-4">
            <label htmlFor={`${uid}-cost`} className="text-sm text-slate-300">Optional: your budget for a project (Rs.)</label>
            <input id={`${uid}-cost`} inputMode="numeric" placeholder="For example 500000" value={cost} onChange={(e) => setCost(e.target.value.replace(/[^\d]/g, "").slice(0, 10))} className="mt-1.5 min-h-11 w-full rounded-lg border border-white/20 bg-white/10 px-3 text-base text-white placeholder:text-slate-400 focus:border-aqua focus:outline-none focus:ring-2 focus:ring-aqua/40" />
            {r.payback !== null && (
              <p className="mt-2 text-sm text-foam">At this estimate the project pays for itself in about {r.payback < 1 ? "less than a month" : `${r.payback.toFixed(1)} months`}.</p>
            )}
          </div>

          <Link href="/demo" className="btn btn-spark mt-6 text-center">Check this with our team</Link>
        </div>
      </div>
      <p className="mt-6 text-xs text-slate-500">
        This is a simple estimate from the numbers you enter. It is not a promise or a quote. It assumes {HOURS_PER_MONTH} paid hours a month and values saved time at the pay you enter, and it does not include the cost of the project itself or any change in how you work.
      </p>
    </div>
  );
}
