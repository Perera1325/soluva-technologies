"use client";
import Link from "next/link";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { contact } from "@/lib/site";
import { submitNetlifyForm } from "@/lib/submit";

type Status = "idle" | "sending" | "sent" | "error";
const interests = ["Digital government and public services", "Cloud and infrastructure engineering", "Connectivity and networks", "Cybersecurity", "Artificial intelligence and automation", "Smart nation and innovation", "Research collaboration", "Other"];
const engagements = ["Technical consultation", "Institutional technology assessment", "Proof of concept", "Pilot project", "Research collaboration", "Capacity building", "Not sure yet"];

export function InquiryForm() {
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
      setStatus("error");
    }
  }

  if (status === "sent")
    return (
      <div role="status" className="border border-slate-300 bg-white p-8 text-navy">
        <CheckCircle2 className="text-emerald-strong" aria-hidden />
        <h3 className="mt-3 text-2xl">Your inquiry was sent</h3>
        <p className="mt-2 text-slate-600">Thank you. We will reply to the professional email you gave.</p>
        <button type="button" className="btn btn-outline mt-6" onClick={() => setStatus("idle")}>Send another inquiry</button>
      </div>
    );

  return (
    <form name="institutional-inquiry" method="POST" action="/__forms.html" onSubmit={submit} className="grid gap-5 border border-slate-300 bg-white p-6 text-navy sm:grid-cols-2 sm:p-8">
      <input type="hidden" name="form-name" value="institutional-inquiry" />
      <p hidden><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <label className="field">Inquiry pathway
        <select name="pathway" required defaultValue="">
          <option value="" disabled>Choose a pathway</option>
          <option>Government or public institution</option>
          <option>Enterprise or private organisation</option>
          <option>University or research body</option>
        </select>
      </label>
      <label className="field">Institution or organisation<input name="institution" required autoComplete="organization" maxLength={160} /></label>
      <label className="field">Contact person<input name="contact_person" required autoComplete="name" maxLength={100} /></label>
      <label className="field">Professional email<input name="email" type="email" required autoComplete="email" maxLength={160} /></label>
      <label className="field">Area of interest
        <select name="interest" required defaultValue="">
          <option value="" disabled>Choose an area</option>
          {interests.map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label className="field">Preferred engagement type
        <select name="engagement" required defaultValue="">
          <option value="" disabled>Choose a type</option>
          {engagements.map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label className="field sm:col-span-2">Challenge description<textarea name="challenge" required rows={5} maxLength={3000} /></label>
      <p className="rounded-md bg-mist p-4 text-sm text-slate-700 sm:col-span-2">Please describe the challenge in general terms. Do not include confidential or classified information, system addresses, credentials, vulnerability details or personal data of citizens. We will arrange a secure channel if sensitive detail is needed.</p>
      <label className="check sm:col-span-2">
        <input type="checkbox" name="consent" value="yes" required />
        <span>I agree that Soluva Technologies may use these details to reply to my inquiry, as described in the <Link className="link" href="/privacy">privacy notice</Link>.</span>
      </label>
      {status === "error" && (
        <p role="alert" className="rounded-md bg-red-50 p-4 text-sm text-red-800 sm:col-span-2">
          Your inquiry was not sent. Check your connection and try again. Your text is still in the form.
          {contact.linkedin && <> You can also message us on <a className="link" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>.</>}
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className="btn btn-primary justify-self-start disabled:opacity-60">{status === "sending" ? "Sending inquiry…" : "Send inquiry"}</button>
    </form>
  );
}
