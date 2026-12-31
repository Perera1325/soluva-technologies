/**
 * Sends a website form to our own API (/api/forms), which saves it in the database and emails the inbox.
 * Throws if the message was not accepted. Bots that fill the hidden "bot-field" are ignored silently.
 * Files are not sent: only the text fields.
 */
export async function submitNetlifyForm(form: HTMLFormElement) {
  const data = new FormData(form);
  if (String(data.get("bot-field") ?? "").trim() !== "") return; // spam bot: pretend success

  const fields: Record<string, string> = {};
  for (const [key, value] of data.entries()) {
    if (typeof value !== "string" || key === "bot-field") continue;
    fields[key] = value.slice(0, 4000);
  }
  const formName = fields["form-name"] ?? "website-form";
  delete fields["form-name"];

  const res = await fetch("/api/forms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ form: formName, fields }),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok || !body?.ok) throw new Error(String(body?.error ?? res.status));
}
