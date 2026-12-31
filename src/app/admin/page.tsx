import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/prisma";
import { ADMIN_COOKIE, isAdmin, passwordOk, sessionToken } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

async function login(formData: FormData) {
  "use server";
  if (!passwordOk(String(formData.get("password") ?? ""))) redirect("/admin?error=1");
  (await cookies()).set(ADMIN_COOKIE, sessionToken(), { httpOnly: true, secure: true, sameSite: "strict", path: "/admin", maxAge: 60 * 60 * 8 });
  redirect("/admin");
}

async function logout() {
  "use server";
  (await cookies()).delete({ name: ADMIN_COOKIE, path: "/admin" });
  redirect("/admin");
}

async function setStatus(formData: FormData) {
  "use server";
  if (!(await isAdmin())) redirect("/admin");
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !["NEW", "CONTACTED", "DONE"].includes(status)) return;
  await db().submission.update({ where: { id }, data: { status } });
  redirect("/admin" + (formData.get("filter") ? `?form=${formData.get("filter")}` : ""));
}

const LABELS: Record<string, string> = {
  "demo-request": "Demo requests",
  "business-inquiry": "Enquiries",
  "flow-early-access": "FLOW early access",
  "contribution-intent": "Contributions",
  "volunteer-application": "Volunteers",
  "memorial-submission": "Tributes",
};

export default async function Admin({ searchParams }: { searchParams: Promise<{ form?: string; error?: string }> }) {
  const { form, error } = await searchParams;

  if (!process.env.ADMIN_PASSWORD) {
    return <div className="wrap max-w-xl py-24"><h1 className="text-3xl">Admin is not set up</h1><p className="mt-3 text-slate-600">Add an ADMIN_PASSWORD environment variable in Vercel, then redeploy.</p></div>;
  }

  if (!(await isAdmin())) {
    return (
      <div className="wrap max-w-md py-24">
        <h1 className="text-3xl">Soluva admin</h1>
        <form action={login} className="card mt-6 grid gap-4 p-6">
          <label className="field">Password<input name="password" type="password" required autoComplete="current-password" /></label>
          {error && <p role="alert" className="text-sm text-red-800">Wrong password.</p>}
          <button className="btn btn-primary justify-self-start" type="submit">Sign in</button>
        </form>
      </div>
    );
  }

  const where = form && form in LABELS ? { form } : {};
  let rows: Awaited<ReturnType<ReturnType<typeof db>["submission"]["findMany"]>> = [];
  let dbError = "";
  try {
    rows = await db().submission.findMany({ where, orderBy: { createdAt: "desc" }, take: 200 });
  } catch {
    dbError = "The database is not connected yet. Check DATABASE_URL in Vercel.";
  }

  return (
    <div className="wrap py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl">Website submissions</h1>
        <form action={logout}><button className="btn" type="submit">Sign out</button></form>
      </div>
      <nav className="mt-6 flex flex-wrap gap-2 text-sm">
        <a className="link" href="/admin">All</a>
        {Object.entries(LABELS).map(([k, v]) => <a key={k} className="link" href={`/admin?form=${k}`}>{v}</a>)}
      </nav>
      {dbError && <p role="alert" className="mt-6 rounded-md bg-red-50 p-4 text-sm text-red-800">{dbError}</p>}
      {!dbError && rows.length === 0 && <p className="mt-8 text-slate-600">No submissions yet.</p>}
      <div className="mt-8 grid gap-4">
        {rows.map((r) => (
          <article key={r.id} className="card p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{r.name ?? "(no name)"} <span className="font-normal text-slate-600">· {LABELS[r.form] ?? r.form}</span></p>
                <p className="text-sm text-slate-600">{r.createdAt.toLocaleString("en-GB", { timeZone: "Asia/Colombo" })} (Sri Lanka time)</p>
              </div>
              <form action={setStatus} className="flex items-center gap-2">
                <input type="hidden" name="id" value={r.id} />
                <input type="hidden" name="filter" value={form ?? ""} />
                <select name="status" defaultValue={r.status} aria-label="Status">
                  <option>NEW</option><option>CONTACTED</option><option>DONE</option>
                </select>
                <button className="btn" type="submit">Save</button>
              </form>
            </div>
            <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
              {r.email && <div><dt className="inline font-semibold">Email: </dt><dd className="inline"><a className="link" href={`mailto:${r.email}`}>{r.email}</a></dd></div>}
              {r.company && <div><dt className="inline font-semibold">Company: </dt><dd className="inline">{r.company}</dd></div>}
              {r.country && <div><dt className="inline font-semibold">Country: </dt><dd className="inline">{r.country}</dd></div>}
              {r.topic && <div><dt className="inline font-semibold">Topic: </dt><dd className="inline">{r.topic}</dd></div>}
              {r.preferredDate && <div><dt className="inline font-semibold">Preferred date: </dt><dd className="inline">{r.preferredDate} {r.preferredTime ?? ""}</dd></div>}
            </dl>
            {r.message && <p className="mt-3 whitespace-pre-wrap text-sm">{r.message}</p>}
          </article>
        ))}
      </div>
    </div>
  );
}
