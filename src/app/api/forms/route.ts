import { db } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FORMS: Record<string, string> = {
  "demo-request": "New demo request (Soluva website)",
  "business-inquiry": "New business enquiry (Soluva website)",
  "flow-early-access": "SOLUVA FLOW early access request",
  "contribution-intent": "Make a Better World: contribution intent",
  "volunteer-application": "Make a Better World: volunteer application",
  "memorial-submission": "Make a Better World: tribute submitted for review",
};

const s = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);

/** Optional email copy through Web3Forms. Only runs when WEB3FORMS_KEY is set. Never blocks the save. */
async function notify(form: string, fields: Record<string, string>) {
  const key = process.env.WEB3FORMS_KEY;
  if (!key) return;
  try {
    await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: key, subject: FORMS[form], from_name: "Soluva Technologies website", ...fields }),
    });
  } catch {
    /* the database copy is the record */
  }
}

export async function POST(req: Request) {
  let body: { form?: unknown; fields?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "bad request" }, { status: 400 });
  }
  const form = typeof body.form === "string" ? body.form : "";
  if (!(form in FORMS) || typeof body.fields !== "object" || body.fields === null) {
    return Response.json({ ok: false, error: "unknown form" }, { status: 400 });
  }

  const raw = body.fields as Record<string, unknown>;
  const fields: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw).slice(0, 40)) {
    if (typeof v === "string") fields[k.slice(0, 60)] = v.slice(0, 4000);
  }
  const email = s(fields.email, 160);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ ok: false, error: "invalid email" }, { status: 400 });
  }

  try {
    const prisma = db();
    // Ignore an accidental double click: same form and email within one minute.
    if (email) {
      const recent = await prisma.submission.findFirst({
        where: { form, email, createdAt: { gte: new Date(Date.now() - 60_000) } },
        select: { id: true },
      });
      if (recent) return Response.json({ ok: true });
    }
    await prisma.submission.create({
      data: {
        form,
        name: s(fields.name, 120),
        email,
        company: s(fields.company, 160),
        country: s(fields.country, 80),
        topic: s(fields.topic, 200),
        preferredDate: s(fields.date, 20),
        preferredTime: s(fields.time, 40),
        message: s(fields.message, 4000),
        payload: fields,
      },
    });
  } catch (e) {
    console.error("form save failed", e);
    return Response.json({ ok: false, error: "could not save" }, { status: 500 });
  }
  await notify(form, fields);
  return Response.json({ ok: true });
}
