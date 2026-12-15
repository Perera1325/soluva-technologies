"use client";
import Link from "next/link";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { industries, solutions } from "@/lib/content";
import { services } from "@/lib/services";
import { submitNetlifyForm } from "@/lib/submit";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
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
      <div role="status" className="card p-8">
        <CheckCircle2 className="text-leaf-strong" aria-hidden />
        <h2 className="mt-3 text-2xl">Your enquiry was sent</h2>
        <p className="mt-2 text-slate-600">Thank you. We will reply to the business email you gave.</p>
        <button type="button" className="btn btn-outline mt-6" onClick={() => setStatus("idle")}>Send another enquiry</button>
      </div>
    );

  return (
    <form name="business-inquiry" method="POST" action="/__forms.html" onSubmit={submit} className="card grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
      <input type="hidden" name="form-name" value="business-inquiry" />
      <p hidden><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <label className="field">Full name<input name="name" required autoComplete="name" maxLength={100} /></label>
      <label className="field">Business email<input name="email" type="email" required autoComplete="email" maxLength={160} /></label>
      <label className="field">Company (optional)<input name="company" autoComplete="organization" maxLength={120} /></label>
      <label className="field">Industry
        <select name="industry" required defaultValue="">
          <option value="" disabled>Choose an industry</option>
          {[...industries.map((i) => i.name), "Conglomerate", "Education", "Individual", "Other"].map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label className="field sm:col-span-2">Service required
        <select name="service" required defaultValue="">
          <option value="" disabled>Choose a service</option>
          {[...services.map((s) => s.title), ...solutions.map((s) => s.title), "Not sure yet"].map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label className="field sm:col-span-2">Message<textarea name="message" required rows={5} maxLength={4000} /></label>
      <label className="flex items-start gap-3 text-sm sm:col-span-2">
        <input type="checkbox" name="consent" value="yes" required className="mt-1 size-5 shrink-0 accent-leaf-strong" />
        <span>I agree that Soluva Technologies may use these details to reply to my enquiry, as described in the <Link className="link" href="/privacy">privacy notice</Link>.</span>
      </label>
      <p className="text-sm text-slate-600 sm:col-span-2">Please do not include passwords, ID numbers or other sensitive information.</p>
      {status === "error" && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800 sm:col-span-2">Your enquiry was not sent. Check your connection and try again. Your text is still in the form.</p>}
      <button type="submit" disabled={status === "sending"} className="btn btn-primary justify-self-start disabled:opacity-60">{status === "sending" ? "Sending enquiry…" : "Send enquiry"}</button>
    </form>
  );
}
