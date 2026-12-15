"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Search, TreePine } from "lucide-react";
import { programs, programName } from "@/lib/volunteer";
import { tributes as approved, type Tribute } from "@/data/tributes";

const PAGE = 6;
const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Photo({ t, className }: { t: Tribute; className: string }) {
  return t.photo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={t.photo} alt={`Photograph of ${t.name}`} loading="lazy" className={className} />
  ) : (
    <div aria-hidden className={`grid place-items-center bg-deep text-aqua ${className}`}><TreePine size={40} /></div>
  );
}

export function TributeWall({ items = approved }: { items?: Tribute[] }) {
  const [q, setQ] = useState("");
  const [program, setProgram] = useState("all");
  const [page, setPage] = useState(1);

  const list = useMemo(() => {
    const n = q.trim().toLowerCase();
    return items.filter((t) => (program === "all" || t.program === program) && (!n || t.name.toLowerCase().includes(n)));
  }, [items, q, program]);
  const pages = Math.max(1, Math.ceil(list.length / PAGE));
  const current = Math.min(page, pages);
  const shown = list.slice((current - 1) * PAGE, current * PAGE);

  if (items.length === 0)
    return (
      <div className="rounded-2xl border border-white/15 bg-white/5 p-8 text-white">
        <p className="font-display text-2xl">Our journey is just beginning.</p>
        <p className="mt-3 max-w-xl text-slate-200">No tributes have been published yet. Each one appears here only after the donor agrees and we have reviewed and verified it. Yours could be the first.</p>
        <Link href="/volunteer/remember" className="btn btn-spark mt-6">Remember a loved one</Link>
      </div>
    );

  return (
    <div>
      <div className="grid gap-4 rounded-2xl bg-white p-5 text-navy sm:grid-cols-[1fr_16rem]">
        <label className="field">Search by name
          <span className="relative block"><Search aria-hidden size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" /><input type="search" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} className="!pl-11" placeholder="Name of the person remembered" /></span>
        </label>
        <label className="field">Program
          <select value={program} onChange={(e) => { setProgram(e.target.value); setPage(1); }}>
            <option value="all">All programs</option>
            {programs.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
          </select>
        </label>
      </div>
      <p className="mt-4 text-sm text-slate-300" role="status" aria-live="polite">{list.length} {list.length === 1 ? "tribute" : "tributes"}</p>
      {list.length === 0 ? (
        <p className="mt-6 rounded-xl border border-white/15 p-6 text-slate-200">No tribute matches your search. Try another name or program.</p>
      ) : (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((t) => (
            <li key={t.ref}>
              <Link href={`/volunteer/tributes/view?ref=${encodeURIComponent(t.ref)}`} className="group block overflow-hidden rounded-2xl bg-white text-navy transition-transform hover:-translate-y-1">
                <Photo t={t} className="aspect-[4/3] w-full object-cover" />
                <div className="p-6">
                  <p className="text-sm font-semibold text-aqua-strong">{programName(t.program)}</p>
                  <h3 className="mt-1 text-2xl group-hover:text-aqua-strong">{t.name}</h3>
                  <p className="mt-3 line-clamp-3 text-slate-700">{t.message}</p>
                  <p className="mt-4 text-sm text-slate-600">{t.donorName ? `Remembered by ${t.donorName}. ` : ""}Verified {fmt(t.verifiedOn)}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {pages > 1 && (
        <nav aria-label="Tribute pages" className="mt-8 flex items-center justify-center gap-4 text-white">
          <button type="button" className="btn btn-outline !min-h-11" disabled={current === 1} onClick={() => setPage(current - 1)}>Previous</button>
          <span aria-live="polite">Page {current} of {pages}</span>
          <button type="button" className="btn btn-outline !min-h-11" disabled={current === pages} onClick={() => setPage(current + 1)}>Next</button>
        </nav>
      )}
    </div>
  );
}

export function TributeView({ items = approved }: { items?: Tribute[] }) {
  const ref = useSearchParams().get("ref");
  const t = items.find((x) => x.ref === ref);
  if (!t)
    return (
      <div className="rounded-2xl border border-white/15 bg-white/5 p-8 text-white">
        <h2 className="text-2xl">We could not find that tribute</h2>
        <p className="mt-3 text-slate-200">It may not be published, or the link may be wrong.</p>
        <Link href="/volunteer/tributes" className="btn btn-spark mt-6">Back to all tributes</Link>
      </div>
    );
  return (
    <article className="overflow-hidden rounded-2xl bg-white text-navy md:grid md:grid-cols-[minmax(0,26rem)_1fr]">
      <Photo t={t} className="aspect-[4/3] w-full object-cover md:aspect-auto md:h-full" />
      <div className="p-8 sm:p-10">
        <p className="font-semibold text-aqua-strong">{programName(t.program)}</p>
        <h2 className="mt-2 text-4xl">{t.name}</h2>
        <blockquote className="mt-6 text-xl leading-relaxed text-slate-800">{t.message}</blockquote>
        <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-2">
          {t.donorName && <div className="border-l-4 border-aqua pl-4"><dt className="text-slate-600">Remembered by</dt><dd className="font-semibold">{t.donorName}</dd></div>}
          <div className="border-l-4 border-aqua pl-4"><dt className="text-slate-600">Contribution verified</dt><dd className="font-semibold">{fmt(t.verifiedOn)}</dd></div>
          <div className="border-l-4 border-aqua pl-4"><dt className="text-slate-600">Memorial reference</dt><dd className="font-semibold">{t.ref}</dd></div>
        </dl>
        <Link href="/volunteer/tributes" className="link mt-8 inline-block">All tributes</Link>
      </div>
    </article>
  );
}
