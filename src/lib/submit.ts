/**
 * Sends a website form to the Soluva inbox by email through FormSubmit (a form-to-email service).
 * The site is hosted on Vercel, where Netlify Forms do not exist, so every form uses this one function.
 * Throws if the message was not accepted. Bots that fill the hidden "bot-field" are ignored silently.
 *
 * One-time setup: the first submission after deploying makes FormSubmit email an activation link
 * to the inbox below. Click it once, then every later submission arrives as a normal email.
 */
const INBOX = "bamunuge2002@gmail.com";
const ENDPOINT = `https://formsubmit.co/ajax/${INBOX}`;

const SUBJECTS: Record<string, string> = {
  "demo-request": "New demo request (Soluva website)",
  "business-inquiry": "New business enquiry (Soluva website)",
  "flow-early-access": "SOLUVA FLOW early access request",
  "contribution-intent": "Make a Better World: contribution intent",
  "volunteer-application": "Make a Better World: volunteer application",
  "memorial-submission": "Make a Better World: tribute submitted for review",
};

export async function submitNetlifyForm(form: HTMLFormElement) {
  const data = new FormData(form);
  if (String(data.get("bot-field") ?? "").trim() !== "") return; // spam bot: pretend success

  const formName = String(data.get("form-name") ?? "website-form");
  data.delete("bot-field");
  data.delete("form-name");
  data.set("_subject", SUBJECTS[formName] ?? `New Soluva website submission: ${formName}`);
  data.set("_template", "table");
  data.set("_captcha", "false");
  const email = String(data.get("email") ?? "").trim();
  if (email) data.set("_replyto", email);

  const res = await fetch(ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: data });
  const body = await res.json().catch(() => null);
  if (!res.ok || (body && (body.success === false || body.success === "false"))) {
    throw new Error(String(body?.message ?? res.status));
  }
}
