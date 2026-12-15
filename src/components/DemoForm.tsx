"use client";
import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/services";
import { submitNetlifyForm } from "@/lib/submit";

export function DemoForm() {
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
        <h2 className="text-2xl">Your demo request was sent</h2>
        <p className="mt-2 text-slate-600">Thank you. We will email you to confirm the date and time.</p>
      </div>
    );

  return (
    <form name="demo-request" method="POST" action="/__forms.html" onSubmit={submit} className="card grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
      <input type="hidden" name="form-name" value="demo-request" />
      <p hidden><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <label className="field">Your name<input name="name" required autoComplete="name" maxLength={100} /></label>
      <label className="field">Work email<input name="email" type="email" required autoComplete="email" maxLength={160} /></label>
      <label className="field">Company (optional)<input name="company" autoComplete="organization" maxLength={120} /></label>
      <label className="field">Country<input name="country" required autoComplete="country-name" maxLength={80} /></label>
      <label className="field sm:col-span-2">What would you like to see?
        <select name="topic" required defaultValue="">
          <option value="" disabled>Choose a topic</option>
          {[...services.map((s) => s.title), "Software or AI solution", "A website or platform"].map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label className="field">Preferred date<input name="date" type="date" required /></label>
      <label className="field">Preferred time (your local time)
        <select name="time" required defaultValue="">
          <option value="" disabled>Choose a time</option>
          {["Morning", "Afternoon", "Evening"].map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label className="field sm:col-span-2">Anything we should know (optional)<textarea name="message" rows={4} maxLength={2000} /></label>
      <p className="text-sm text-slate-600 sm:col-span-2">See the <Link className="link" href="/privacy">privacy notice</Link>.</p>
      {status === "error" && <p role="alert" className="rounded-md bg-red-50 p-4 text-sm text-red-800 sm:col-span-2">Your request was not sent. Check your connection and try again. Your details are still in the form.</p>}
      <button type="submit" disabled={status === "sending"} className="btn btn-primary justify-self-start disabled:opacity-60">{status === "sending" ? "Sending request…" : "Book a demo"}</button>
    </form>
  );
}
