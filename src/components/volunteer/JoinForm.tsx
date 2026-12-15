"use client";
import Link from "next/link";
import { useState } from "react";
import { availability, interests } from "@/lib/volunteer";
import { submitNetlifyForm } from "@/lib/submit";

export function JoinForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (new FormData(form).getAll("interests").length === 0) return setError("Choose at least one area of interest.");
    setError("");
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
      <div role="status" className="rounded-2xl bg-white p-8 text-night">
        <h2 className="text-2xl">Thank you for offering your time</h2>
        <p className="mt-3">We have received your application. Our team reviews every application before approval, and we will email you.</p>
      </div>
    );

  return (
    <form name="volunteer-application" method="POST" action="/__forms.html" onSubmit={submit} className="grid gap-5 rounded-2xl bg-white p-6 text-night shadow-2xl shadow-black/20 sm:grid-cols-2 sm:p-8">
      <input type="hidden" name="form-name" value="volunteer-application" />
      <input type="hidden" name="status" value="pending review" />
      <p hidden><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <label className="field">Full name<input name="name" required autoComplete="name" maxLength={100} /></label>
      <label className="field">Email<input name="email" type="email" required autoComplete="email" maxLength={160} /></label>
      <label className="field">Country<input name="country" required autoComplete="country-name" maxLength={80} /></label>
      <label className="field">Availability
        <select name="availability" required defaultValue=""><option value="" disabled>Choose</option>{availability.map((a) => <option key={a}>{a}</option>)}</select>
      </label>
      <label className="field sm:col-span-2">Your skills<input name="skills" required maxLength={200} placeholder="For example: teaching, design, software, cooking" /></label>
      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-semibold">Areas of interest</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {interests.map((i) => <label key={i} className="check rounded-lg border border-slate-300 p-3"><input type="checkbox" name="interests" value={i} />{i}</label>)}
        </div>
      </fieldset>
      <label className="field sm:col-span-2">A message (optional)<textarea name="message" rows={4} maxLength={1500} /></label>
      <label className="check sm:col-span-2"><input type="checkbox" name="consent" value="yes" required />I agree that Soluva may store these details to review my application and contact me. See the <Link className="link" href="/privacy">privacy notice</Link>.</label>
      {error && <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-800 sm:col-span-2">{error}</p>}
      {status === "error" && <p role="alert" className="rounded-md bg-red-50 p-4 text-sm text-red-800 sm:col-span-2">Your application was not sent. Check your connection and try again. Your details are still in the form.</p>}
      <button type="submit" disabled={status === "sending"} className="btn btn-forest justify-self-start disabled:opacity-60">{status === "sending" ? "Sending…" : "Send my application"}</button>
    </form>
  );
}
