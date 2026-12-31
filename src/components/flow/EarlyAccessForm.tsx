"use client";
import Link from "next/link";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitNetlifyForm } from "@/lib/submit";

type Status = "idle" | "sending" | "sent" | "error";

const roles = ["Finance or accounting", "Operations", "IT or systems", "ERP consultant or partner", "Business owner", "Other"];

export function EarlyAccessForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await submitNetlifyForm(form);
      form.reset();
      setStatus("sent");
    } catch {
      // The typed text stays in the form so nothing is lost.
      setStatus("error");
    }
  }

  if (status === "sent")
    return (
      <div role="status" className="rounded-2xl border border-white/15 bg-white p-8 text-navy">
        <CheckCircle2 className="text-aqua-strong" aria-hidden />
        <h3 className="mt-3 text-2xl">Thank you. Your request was sent.</h3>
        <p className="mt-2 text-slate-600">Thank you. We will email you to talk about the free 3-month pilot, and may ask a few questions about how you compare data today.</p>
        <button type="button" className="btn btn-outline mt-6" onClick={() => setStatus("idle")}>Send another request</button>
      </div>
    );

  return (
    <form name="flow-early-access" method="POST" action="/__forms.html" onSubmit={submit} className="grid gap-5 rounded-2xl border border-white/15 bg-white p-6 text-navy sm:grid-cols-2 sm:p-8">
      <input type="hidden" name="form-name" value="flow-early-access" />
      <p hidden><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <label className="field">Full name<input name="name" required autoComplete="name" maxLength={100} /></label>
      <label className="field">Work email<input name="email" type="email" required autoComplete="email" maxLength={160} /></label>
      <label className="field">Company (optional)<input name="company" autoComplete="organization" maxLength={120} /></label>
      <label className="field">Your role
        <select name="role" required defaultValue="">
          <option value="" disabled>Choose a role</option>
          {roles.map((r) => <option key={r}>{r}</option>)}
        </select>
      </label>
      <label className="field sm:col-span-2">Which two systems or files do you compare today? (optional)
        <textarea name="systems" rows={3} maxLength={1000} placeholder="For example: sales export and ERP export" />
      </label>
      <label className="flex items-start gap-3 text-sm sm:col-span-2">
        <input type="checkbox" name="consent" value="yes" required className="mt-1 size-5 shrink-0 accent-aqua-strong" />
        <span>I agree that Soluva Technologies may use these details to contact me about the Soluva Flow free pilot, as described in the <Link className="link" href="/privacy">privacy notice</Link>.</span>
      </label>
      <p className="text-sm text-slate-600 sm:col-span-2">Please do not include real business records, passwords or other sensitive information.</p>
      {status === "error" && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800 sm:col-span-2">Your request was not sent. Check your connection and try again. Your text is still in the form.</p>}
      <button type="submit" disabled={status === "sending"} className="btn justify-self-start bg-navy text-white hover:bg-aqua-strong disabled:opacity-60">{status === "sending" ? "Sending…" : "Apply for the free pilot"}</button>
    </form>
  );
}
