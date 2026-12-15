"use client";
import Link from "next/link";
import { useState } from "react";
import { contribution, payments, programs, type ProgramId } from "@/lib/volunteer";
import { submitNetlifyForm } from "@/lib/submit";

type Status = "idle" | "sending" | "sent" | "error";

export function DonateWidget({ initialProgram = "tree" }: { initialProgram?: ProgramId }) {
  const [program, setProgram] = useState<ProgramId>(initialProgram);
  const [preset, setPreset] = useState<number | "custom">(1);
  const [custom, setCustom] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [frequency, setFrequency] = useState("One-time");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const isCustom = preset === "custom";
  const cur = isCustom ? currency : "USD";
  const amount = isCustom ? Number(custom) : preset;
  const valid = Number.isFinite(amount) && amount >= 1 && amount <= contribution.max;
  const title = programs.find((p) => p.id === program)!.title;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!valid) return setError(`Enter an amount from 1 to ${contribution.max.toLocaleString("en")}.`);
    setError("");
    setStatus("sending");
    try {
      await submitNetlifyForm(e.currentTarget);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent")
    return (
      <div role="status" className="rounded-2xl bg-white p-8 text-navy">
        <h3 className="text-2xl">We have recorded your intention</h3>
        <p className="mt-3">Thank you. No payment has been taken. We will email you when online contributions open, and you can decide then.</p>
        <p className="mt-3 text-sm text-slate-600">{title}, {amount} {cur}, {frequency.toLowerCase()}.</p>
      </div>
    );

  return (
    <form name="contribution-intent" method="POST" action="/__forms.html" onSubmit={submit} className="rounded-2xl bg-white p-6 text-navy shadow-2xl shadow-black/30 sm:p-8">
      <input type="hidden" name="form-name" value="contribution-intent" />
      <p hidden><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <input type="hidden" name="program" value={title} />
      <input type="hidden" name="amount" value={valid ? String(amount) : ""} />
      <input type="hidden" name="currency" value={cur} />
      <input type="hidden" name="frequency" value={frequency} />

      <p role="note" className="rounded-lg border border-aqua bg-mist p-4 text-sm">
        <strong>{payments.enabled ? "Online contributions are open." : "Online donations are not open yet."}</strong>{" "}
        {payments.enabled ? "" : "No payment is taken on this page. You can send us your contribution intent, and we will email you when payments open."}
      </p>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold">Program</legend>
        <div className="mt-2 grid gap-2">
          {programs.map((p) => (
            <label key={p.id} className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm ${program === p.id ? "border-aqua-strong bg-mist font-semibold" : "border-slate-300"}`}>
              <input type="radio" name="program-choice" checked={program === p.id} onChange={() => setProgram(p.id)} className="size-4 accent-aqua-strong" />
              {p.title}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold">Amount</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {contribution.presets.map((n) => (
            <label key={n} className={`has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-aqua-strong min-h-12 cursor-pointer rounded-full border px-6 py-3 text-center font-semibold ${preset === n ? "border-aqua-strong bg-aqua-strong text-white" : "border-slate-300"}`}>
              <input type="radio" name="amount-choice" className="sr-only" checked={preset === n} onChange={() => setPreset(n)} />${n}
            </label>
          ))}
          <label className={`has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-aqua-strong min-h-12 cursor-pointer rounded-full border px-6 py-3 text-center font-semibold ${isCustom ? "border-aqua-strong bg-aqua-strong text-white" : "border-slate-300"}`}>
            <input type="radio" name="amount-choice" className="sr-only" checked={isCustom} onChange={() => setPreset("custom")} />Custom
          </label>
        </div>
        {isCustom && (
          <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_8rem]">
            <label className="field">Your amount<input inputMode="decimal" type="number" min={1} max={contribution.max} step="any" value={custom} onChange={(e) => setCustom(e.target.value)} required /></label>
            <label className="field">Currency<select value={currency} onChange={(e) => setCurrency(e.target.value)}>{contribution.currencies.map((c) => <option key={c}>{c}</option>)}</select></label>
          </div>
        )}
        <p className="mt-2 text-xs text-slate-600">We do not convert currencies. Your amount is recorded in {cur}, exactly as you enter it. How exchange and fees are handled will be published before payments open.</p>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold">How often</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {["One-time", "Monthly"].map((f) => (
            <label key={f} className={`has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-aqua-strong min-h-12 cursor-pointer rounded-full border px-6 py-3 font-semibold ${frequency === f ? "border-aqua-strong bg-aqua-strong text-white" : "border-slate-300"}`}>
              <input type="radio" name="frequency-choice" className="sr-only" checked={frequency === f} onChange={() => setFrequency(f)} />{f === "Monthly" ? "Monthly recurring" : "One-time"}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 rounded-lg bg-mist p-4 text-sm" aria-live="polite">
        <p className="font-semibold">Your intention</p>
        <p>{title}</p>
        <p>{valid ? `${amount.toLocaleString("en")} ${cur}` : "Choose an amount"}, {frequency === "Monthly" ? "monthly recurring" : "one-time"}</p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="field">Your name<input name="name" required autoComplete="name" maxLength={100} /></label>
        <label className="field">Email<input name="email" type="email" required autoComplete="email" maxLength={160} /></label>
        <label className="field sm:col-span-2">Country<input name="country" required autoComplete="country-name" maxLength={80} /></label>
      </div>
      <label className="check mt-5"><input type="checkbox" name="consent" value="yes" required />I agree that Soluva may email me about this contribution intent. This is not a payment. See the <Link className="link" href="/privacy">privacy notice</Link>.</label>

      {error && <p role="alert" className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {status === "error" && <p role="alert" className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-800">Your intention was not sent. Check your connection and try again. Your details are still in the form.</p>}
      <button type="submit" disabled={status === "sending"} className="btn btn-primary mt-6 w-full disabled:opacity-60">{status === "sending" ? "Sending…" : "Send my contribution intent"}</button>
    </form>
  );
}
