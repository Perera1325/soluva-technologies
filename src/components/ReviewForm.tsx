"use client";
import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/services";
import { submitNetlifyForm } from "@/lib/submit";

export function ReviewForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await submitNetlifyForm(form);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent")
    return (
      <div role="status" className="card p-8">
        <h3 className="text-2xl">Your feedback was sent</h3>
        <p className="mt-2 text-slate-600">Thank you. We read every message before anything is published.</p>
      </div>
    );

  return (
    <form name="client-feedback" method="POST" action="/__forms.html" onSubmit={submit} className="card grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
      <input type="hidden" name="form-name" value="client-feedback" />
      <p hidden><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <label className="field">Your name<input name="name" required autoComplete="name" maxLength={100} /></label>
      <label className="field">Email (not published)<input name="email" type="email" required autoComplete="email" maxLength={160} /></label>
      <label className="field">Company (optional)<input name="company" autoComplete="organization" maxLength={120} /></label>
      <label className="field">Country<input name="country" required autoComplete="country-name" maxLength={80} /></label>
      <label className="field">Service
        <select name="service" required defaultValue="">
          <option value="" disabled>Choose a service</option>
          {[...services.map((s) => s.title), "Software or AI solution", "Other"].map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label className="field">Rating
        <select name="rating" required defaultValue="">
          <option value="" disabled>Choose a rating</option>
          {["5 - Excellent", "4 - Good", "3 - Fair", "2 - Poor", "1 - Very poor"].map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label className="field sm:col-span-2">Your feedback<textarea name="review" required rows={5} maxLength={2000} /></label>
      <label className="flex items-start gap-3 text-sm sm:col-span-2">
        <input type="checkbox" name="publish" value="yes" className="mt-1 size-5 shrink-0 accent-aqua-strong" />
        <span>Soluva may publish my name, company, country, rating and feedback on this website (optional).</span>
      </label>
      <p className="text-sm text-slate-600 sm:col-span-2">See the <Link className="link" href="/privacy">privacy notice</Link>.</p>
      {status === "error" && <p role="alert" className="rounded-md bg-red-50 p-4 text-sm text-red-800 sm:col-span-2">Your feedback was not sent. Check your connection and try again. Your text is still in the form.</p>}
      <button type="submit" disabled={status === "sending"} className="btn btn-primary justify-self-start disabled:opacity-60">{status === "sending" ? "Sending feedback…" : "Send feedback"}</button>
    </form>
  );
}
