"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { contribution, programs, type ProgramId } from "@/lib/volunteer";
import { submitNetlifyForm } from "@/lib/submit";

export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const PHOTO_MAX = 4 * 1024 * 1024;

type Status = "idle" | "sending" | "sent" | "error";
const today = () => new Date().toISOString().slice(0, 10);

export function RememberForm() {
  const q = useSearchParams().get("program");
  const [program, setProgram] = useState<ProgramId>(programs.some((p) => p.id === q) ? (q as ProgramId) : "tree");
  const [visibility, setVisibility] = useState("Public tribute");
  const [donorDisplay, setDonorDisplay] = useState("Show my name");
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoError, setPhotoError] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");

  const isPublic = visibility === "Public tribute";

  function onPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0] ?? null;
    setPhotoError("");
    if (f && !PHOTO_TYPES.includes(f.type)) {
      setPhotoError("Choose a JPG, PNG or WebP image.");
      e.target.value = "";
      return setPhoto(null);
    }
    if (f && f.size > PHOTO_MAX) {
      setPhotoError("The photograph is larger than 4 MB. Choose a smaller image.");
      e.target.value = "";
      return setPhoto(null);
    }
    setPhoto(f);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const problems: string[] = [];
    const amount = Number(d.get("amount"));
    if (!(amount >= 1 && amount <= contribution.max)) problems.push(`Enter an amount from 1 to ${contribution.max.toLocaleString("en")}.`);
    const born = String(d.get("born") || "");
    const passed = String(d.get("passed") || "");
    if (born && born > today()) problems.push("The date of birth cannot be in the future.");
    if (passed && passed > today()) problems.push("The date of passing cannot be in the future.");
    if (born && passed && passed < born) problems.push("The date of passing cannot be before the date of birth.");
    if (isPublic && !d.get("consent-text")) problems.push("To publish a public tribute, please tick the consent to display the name and message.");
    if (photo && !d.get("consent-rights")) problems.push("Please confirm you have the right to share this photograph.");
    if (photo && isPublic && !d.get("consent-photo")) problems.push("To show the photograph publicly, please tick the photograph consent, or remove the photograph.");
    if (photoError) problems.push(photoError);
    setErrors(problems);
    if (problems.length) return;
    setStatus("sending");
    try {
      await submitNetlifyForm(form);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent")
    return (
      <div role="status" className="rounded-2xl bg-white p-8 text-navy">
        <h2 className="text-2xl">Your tribute is waiting for review</h2>
        <p className="mt-3">Thank you. We have received it. Nothing is published until our team has reviewed and approved it, and no payment has been taken.</p>
        <p className="mt-3">A tribute is never shown as a planted tree or a delivered meal until that has really happened and been verified.</p>
      </div>
    );

  return (
    <form name="memorial-submission" method="POST" action="/__forms.html" encType="multipart/form-data" onSubmit={submit} className="grid gap-8 rounded-2xl bg-white p-6 text-navy shadow-2xl shadow-black/20 sm:p-8">
      <input type="hidden" name="form-name" value="memorial-submission" />
      <input type="hidden" name="status" value="pending review" />
      <p hidden><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <p role="note" className="rounded-lg border border-aqua bg-mist p-4 text-sm"><strong>Online donations are not open yet.</strong> This form records your tribute and your intended contribution. No payment is taken, and nothing is published until we review it.</p>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-2 text-lg font-semibold">About you</legend>
        <label className="field">Full name<input name="donor-name" required autoComplete="name" maxLength={100} /></label>
        <label className="field">Email address<input name="email" type="email" required autoComplete="email" maxLength={160} /></label>
        <label className="field">Country<input name="country" required autoComplete="country-name" maxLength={80} /></label>
        <label className="field">Other contact details (optional)<input name="contact" maxLength={120} /></label>
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-2 text-lg font-semibold">The person you remember</legend>
        <label className="field">Their name<input name="memorial-name" required maxLength={120} /></label>
        <label className="field">Your relationship to them<input name="relationship" required maxLength={80} placeholder="For example: mother, friend" /></label>
        <label className="field">Date of birth (optional)<input name="born" type="date" max={today()} /></label>
        <label className="field">Date of passing (optional)<input name="passed" type="date" max={today()} /></label>
        <label className="field sm:col-span-2">A short memory or dedication
          <textarea name="dedication" required rows={4} maxLength={500} />
          <span className="text-xs font-normal text-slate-600">Up to 500 characters.</span>
        </label>
        <label className="field sm:col-span-2">Photograph (optional)
          <input name="photo" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" onChange={onPhoto} className="!min-h-0 file:mr-4 file:rounded-full file:border-0 file:bg-mist file:px-4 file:py-2 file:font-semibold" />
          <span className="text-xs font-normal text-slate-600">JPG, PNG or WebP, up to 4 MB. Only share a photograph you have the right to share.</span>
          {photoError && <span role="alert" className="text-sm text-red-800">{photoError}</span>}
        </label>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-lg font-semibold">Program</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {programs.map((p) => (
            <label key={p.id} className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm ${program === p.id ? "border-aqua-strong bg-mist font-semibold" : "border-slate-300"}`}>
              <input type="radio" name="program" value={p.title} checked={program === p.id} onChange={() => setProgram(p.id)} className="size-4 accent-aqua-strong" />{p.title}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-3">
        <legend className="mb-2 text-lg font-semibold">Intended contribution</legend>
        <label className="field">Amount<input name="amount" type="number" inputMode="decimal" min={1} max={contribution.max} step="any" required /></label>
        <label className="field">Currency<select name="currency" defaultValue="USD">{contribution.currencies.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label className="field">How often<select name="frequency" defaultValue="One-time"><option>One-time</option><option>Monthly recurring</option></select></label>
        <p className="text-xs text-slate-600 sm:col-span-3">We do not convert currencies. The amount is recorded exactly as you enter it.</p>
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-2 text-lg font-semibold">Privacy</legend>
        <div>
          <p className="text-sm font-semibold">Tribute</p>
          {["Public tribute", "Private tribute"].map((v) => (
            <label key={v} className="check mt-2"><input type="radio" name="visibility" value={v} checked={visibility === v} onChange={() => setVisibility(v)} />{v}{v === "Private tribute" && " (never shown on the website)"}</label>
          ))}
        </div>
        <div>
          <p className="text-sm font-semibold">Your name</p>
          {["Show my name", "Anonymous donor"].map((v) => (
            <label key={v} className="check mt-2"><input type="radio" name="donor-display" value={v} checked={donorDisplay === v} onChange={() => setDonorDisplay(v)} />{v}</label>
          ))}
        </div>
        <p className="text-sm text-slate-600 sm:col-span-2">Donation amounts are never shown publicly.</p>
      </fieldset>

      <fieldset className="grid gap-3">
        <legend className="mb-2 text-lg font-semibold">Consent</legend>
        <label className="check"><input type="checkbox" name="consent-text" value="yes" />I agree that the name and dedication message may be shown publicly after review (needed for a public tribute).</label>
        {photo && <label className="check"><input type="checkbox" name="consent-photo" value="yes" />I agree that the photograph may be shown publicly after review.</label>}
        {photo && <label className="check"><input type="checkbox" name="consent-rights" value="yes" />I confirm I have the right to share this photograph, and the permission of the family where needed.</label>}
        <label className="check"><input type="checkbox" name="consent-privacy" value="yes" required />I agree that Soluva may store these details to review my tribute and contact me. See the <Link className="link" href="/privacy">privacy notice</Link>.</label>
      </fieldset>

      {errors.length > 0 && (
        <div role="alert" className="rounded-md bg-red-50 p-4 text-sm text-red-800">
          <p className="font-semibold">Please fix the following:</p>
          <ul className="mt-1 list-disc pl-5">{errors.map((er) => <li key={er}>{er}</li>)}</ul>
        </div>
      )}
      {status === "error" && <p role="alert" className="rounded-md bg-red-50 p-4 text-sm text-red-800">Your tribute was not sent. Check your connection and try again. Your details are still in the form.</p>}
      <button type="submit" disabled={status === "sending"} className="btn btn-primary justify-self-start disabled:opacity-60">{status === "sending" ? "Sending…" : "Send my tribute for review"}</button>
    </form>
  );
}
