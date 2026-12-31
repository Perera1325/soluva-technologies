import Link from "next/link";
import { ArrowRight, Copy, Download, FileSearch, FileUp, GitCompareArrows, Lock, SearchX, ShieldCheck, Shuffle, Table2 } from "lucide-react";
import { Reveal } from "@/components/Motion";
import { EarlyAccessForm } from "@/components/flow/EarlyAccessForm";
import { ReconcileVisual } from "@/components/flow/ReconcileVisual";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "SOLUVA FLOW: Business Data Reconciliation Platform",
  "SOLUVA FLOW compares data from two business systems and shows what matches, what is missing, what is duplicated and what does not agree. A product by Soluva Technologies. Coming soon.",
  "/products/soluva-flow",
  "soluva-flow",
);

const outcomes = [
  { icon: GitCompareArrows, name: "Matched", text: "Records that agree in both sources, so you can set them aside." },
  { icon: SearchX, name: "Missing", text: "Records that exist in one source but cannot be found in the other." },
  { icon: Copy, name: "Duplicate", text: "Identifiers that appear more than once, such as an order entered twice." },
  { icon: Shuffle, name: "Mismatched", text: "Records found in both sources where quantity, amount or currency differ." },
];

const steps = [
  { icon: FileUp, name: "Upload", text: "Add two CSV exports, for example a sales export and an ERP export. Each file is checked for type, size, headers, encoding and structure." },
  { icon: GitCompareArrows, name: "Compare", text: "Records are matched on the order identifier, plus the product code when both files have one. The matching is rule-based, so the same files always give the same result." },
  { icon: Table2, name: "Review", text: "See a summary of what matched and what did not, then a list of exceptions with a short note on what to check for each one." },
  { icon: Download, name: "Export", text: "Download the exceptions as a CSV report to share with your team and fix the records at the source." },
];

const capabilities = [
  { name: "Two-file comparison", text: "Compare a pair of CSV exports from any two systems that can produce them." },
  { name: "Missing record detection", text: "Find records present in one source and absent from the other, in either direction." },
  { name: "Duplicate detection", text: "Flag identifiers that appear more than once inside a file." },
  { name: "Mismatch detection", text: "Spot differences in quantity, amount or currency, with tolerance rules for small rounding differences." },
  { name: "Plain-language guidance", text: "Each exception comes with a short note on what to check first." },
  { name: "Summary and CSV export", text: "A results summary on screen, and the full list of exceptions as a CSV file." },
];

const useCases = [
  { name: "Sales and ERP orders", text: "Check that every order in the sales system reached the ERP, and that the quantities and amounts agree." },
  { name: "E-commerce and accounting orders", text: "Compare an online store's orders with what was recorded in the accounting system." },
  { name: "Month-end order checks", text: "Before closing a period, compare two exports to find orders that were never recorded or billed on one side." },
  { name: "After a system change", text: "Compare order exports before and after a migration or a new integration, to see whether anything was lost or entered twice." },
];

const segments = ["Wholesale distributors", "Retail businesses", "FMCG distribution", "Manufacturing", "E-commerce", "Logistics and supply chain", "Finance and accounting teams", "ERP consultants and implementation partners"];

const notYet = ["Direct connections to ERP, sales or accounting systems", "Scheduled or real-time checks", "User accounts and roles", "Custom column mapping screen", "Public availability"];

const shots = [
  { src: "/flow/app-report.jpg", alt: "Soluva Flow results screen showing 150 records in Source A, 148 in Source B, 144 matched, 3 missing, 2 duplicate rows and 2 mismatched, with a list of exceptions", title: "Review results", text: "Summary counts, guidance and the list of exceptions.", w: 1600, h: 950 },
  { src: "/flow/app-upload.jpg", alt: "Soluva Flow new reconciliation screen with two CSV files selected", title: "Upload two files", text: "Choose the two exports and press Reconcile.", w: 1600, h: 963 },
  { src: "/flow/app-dashboard.jpg", alt: "Soluva Flow dashboard listing recent reconciliation runs", title: "Run history", text: "A dashboard of recent runs.", w: 1600, h: 538 },
];

export default function SoluvaFlowPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(34,195,200,0.18),transparent_55%)]" />
        <div className="wrap relative grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-foam">
              <span>SOLUVA FLOW</span><span aria-hidden className="h-4 w-px bg-white/30" /><span className="font-normal text-slate-300">A Product by Soluva Technologies</span>
            </p>
            <h1 className="mt-6 max-w-2xl text-4xl leading-[1.05] sm:text-6xl">Bring clarity to your business data.</h1>
            <p className="mt-6 max-w-xl text-lg text-slate-300">SOLUVA FLOW is a business data reconciliation platform. Compare data from two systems and see what matches, what is missing, what is duplicated and what does not agree.</p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#early-access" className="btn bg-aqua text-navy hover:bg-foam">Apply for the free pilot</a>
              <a href="#how-it-works" className="btn btn-outline text-white">See how it works <ArrowRight aria-hidden size={18} /></a>
            </div>
            <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm text-slate-200">
              <span aria-hidden className="size-2 rounded-full bg-aqua" /> Coming soon. Early-stage MVP.
            </p>
          </div>
          <ReconcileVisual />
        </div>
      </section>

      {/* 2. Problem */}
      <section className="bg-white py-20 md:py-28" aria-labelledby="problem-title">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <h2 id="problem-title" className="accent-line text-3xl sm:text-5xl">When two systems disagree, someone has to find out why.</h2>
            <p className="mt-6 max-w-xl text-lg text-slate-600">Businesses keep the same records in several places: ERP software, sales platforms, inventory tools, online stores, accounting software and spreadsheets. Sometimes those records do not match.</p>
            <p className="mt-4 max-w-xl text-lg text-slate-600">Finding the difference usually means opening several spreadsheets, searching for order numbers, comparing quantities and amounts, and writing up what was found. It takes time, and it gets harder as the number of records grows.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card p-7 sm:p-9">
              <p className="text-sm font-semibold text-aqua-strong">An example</p>
              <div className="mt-4 grid grid-cols-2 gap-4 text-center">
                <div className="rounded-lg bg-mist p-5"><p className="font-display text-4xl font-semibold">150</p><p className="mt-1 text-sm text-slate-600">orders in the sales system</p></div>
                <div className="rounded-lg bg-mist p-5"><p className="font-display text-4xl font-semibold">148</p><p className="mt-1 text-sm text-slate-600">orders in the ERP export</p></div>
              </div>
              <p className="mt-5 text-slate-600">Which two are missing? Are any entered twice? Do the amounts agree on the rest? Without a systematic comparison, the team has to look row by row.</p>
              <p className="mt-4 text-xs text-slate-500">Illustrative example, not a customer record.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Solution overview */}
      <section className="bg-mist py-20 md:py-28" aria-labelledby="solution-title">
        <div className="wrap">
          <Reveal className="max-w-3xl">
            <h2 id="solution-title" className="accent-line text-3xl sm:text-5xl">A structured comparison, in one place.</h2>
            <p className="mt-6 text-lg text-slate-600">SOLUVA FLOW takes two sets of business data and sorts every record into a clear category, so your team can go straight to the exceptions.</p>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {outcomes.map((o, i) => (
              <Reveal key={o.name} delay={i * 0.06}>
                <div className="card h-full list-none p-6">
                  <o.icon aria-hidden className="text-aqua-strong" />
                  <h3 className="mt-4 text-xl">{o.name}</h3>
                  <p className="mt-2 text-slate-600">{o.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="mt-8 flex items-start gap-4 rounded-lg border border-aqua-strong/25 bg-white p-6">
              <Lock aria-hidden className="mt-1 shrink-0 text-aqua-strong" />
              <p className="text-slate-700"><span className="font-semibold">An independent, read-only layer.</span> SOLUVA FLOW does not replace your ERP, accounting or sales software. It compares the files you give it, and it never changes records in your source systems.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. How it works */}
      <section id="how-it-works" className="scroll-mt-24 bg-navy py-20 text-white md:py-28" aria-labelledby="how-title">
        <div className="wrap">
          <Reveal className="max-w-3xl">
            <h2 id="how-title" className="accent-line text-3xl sm:text-5xl">How it works</h2>
            <p className="mt-6 text-lg text-slate-300">Four steps, from two files to a list of exceptions.</p>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.07}>
                <div className="relative h-full list-none rounded-lg border border-white/15 bg-white/5 p-6">
                  <div className="flex items-center justify-between">
                    <s.icon aria-hidden className="text-aqua" />
                    <span aria-hidden className="font-display text-sm font-semibold text-slate-400">{i + 1} of 4</span>
                  </div>
                  <h3 className="mt-5 text-2xl">{s.name}</h3>
                  <p className="mt-3 text-slate-300">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Capabilities */}
      <section className="bg-white py-20 md:py-28" aria-labelledby="cap-title">
        <div className="wrap">
          <Reveal className="max-w-3xl">
            <h2 id="cap-title" className="accent-line text-3xl sm:text-5xl">Key capabilities</h2>
            <p className="mt-6 text-lg text-slate-600">What the current MVP does today.</p>
          </Reveal>
          <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c, i) => (
              <Reveal key={c.name} delay={(i % 3) * 0.06}>
                <div className="list-none border-t-2 border-aqua pt-5">
                  <h3 className="text-xl">{c.name}</h3>
                  <p className="mt-2 text-slate-600">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="mt-14 grid gap-6 rounded-lg bg-mist p-6 sm:p-8 md:grid-cols-2">
              <div>
                <h3 className="flex items-center gap-2 text-lg"><ShieldCheck aria-hidden className="text-aqua-strong" size={20} /> Current MVP scope</h3>
                <p className="mt-3 text-slate-700">CSV files, up to 5 MB and 50,000 rows each. Matching on the order identifier, plus product code when both files have one.</p>
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-lg"><FileSearch aria-hidden className="text-aqua-strong" size={20} /> Not built yet</h3>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700">{notYet.map((n) => <li key={n}>{n}</li>)}</ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Use cases */}
      <section className="bg-mist py-20 md:py-28" aria-labelledby="use-title">
        <div className="wrap">
          <Reveal className="max-w-3xl">
            <h2 id="use-title" className="accent-line text-3xl sm:text-5xl">Where it is meant to help</h2>
            <p className="mt-6 text-lg text-slate-600">SOLUVA FLOW is designed for teams that regularly export data from two systems and compare it by hand. These are the situations we are building for. In this MVP each file needs an order identifier column.</p>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {useCases.map((u, i) => (
              <Reveal key={u.name} delay={(i % 2) * 0.07}>
                <div className="card h-full list-none p-6 sm:p-8">
                  <h3 className="text-xl">{u.name}</h3>
                  <p className="mt-2 text-slate-600">{u.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <h3 className="mt-12 text-lg">Businesses we expect to benefit</h3>
            <ul className="mt-4 flex flex-wrap gap-2">{segments.map((s) => <li key={s} className="rounded-md border border-slate-300 bg-white px-4 py-1.5 text-sm">{s}</li>)}</ul>
            <p className="mt-4 text-sm text-slate-600">These are the groups we are researching. We have not yet validated the need with customers, and we have no customers to report.</p>
          </Reveal>
        </div>
      </section>

      {/* 7. Product preview */}
      <section className="bg-white py-20 md:py-28" aria-labelledby="preview-title">
        <div className="wrap">
          <Reveal className="max-w-3xl">
            <h2 id="preview-title" className="accent-line text-3xl sm:text-5xl">See the current MVP</h2>
            <p className="mt-6 text-lg text-slate-600">These are screens from the working MVP. The records in them are synthetic sample data created for testing.</p>
          </Reveal>
          <Reveal delay={0.05}>
            <figure className="mt-12">
              <div className="overflow-hidden rounded-xl border border-slate-300 bg-slate-100 shadow-xl shadow-navy/10">
                <div className="flex items-center gap-1.5 border-b border-slate-300 bg-white px-4 py-3" aria-hidden>
                  <span className="size-2.5 rounded-full bg-slate-300" /><span className="size-2.5 rounded-full bg-slate-300" /><span className="size-2.5 rounded-full bg-slate-300" />
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shots[0].src} alt={shots[0].alt} width={shots[0].w} height={shots[0].h} loading="lazy" className="block h-auto w-full" />
              </div>
              <figcaption className="mt-4"><span className="font-semibold">{shots[0].title}.</span> <span className="text-slate-600">{shots[0].text}</span></figcaption>
            </figure>
          </Reveal>
          <div className="mt-10 grid items-start gap-8 md:grid-cols-2">
            {shots.slice(1).map((s, i) => (
              <Reveal key={s.src} delay={i * 0.08}>
                <figure>
                  <div className="overflow-hidden rounded-xl border border-slate-300 bg-slate-100 shadow-lg shadow-navy/10">
                    <div className="flex items-center gap-1.5 border-b border-slate-300 bg-white px-4 py-2.5" aria-hidden>
                      <span className="size-2 rounded-full bg-slate-300" /><span className="size-2 rounded-full bg-slate-300" /><span className="size-2 rounded-full bg-slate-300" />
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" className="block h-auto w-full" />
                  </div>
                  <figcaption className="mt-4"><span className="font-semibold">{s.title}.</span> <span className="text-slate-600">{s.text}</span></figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-sm text-slate-600">The interface is an early version and will change before launch.</p>
        </div>
      </section>

      {/* 8. Coming soon */}
      <section className="relative overflow-hidden bg-deep py-20 text-white md:py-28" aria-labelledby="soon-title">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(34,195,200,0.14),transparent_55%)]" />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <p className="inline-block rounded-md bg-aqua px-3 py-1 text-sm font-semibold text-navy">Coming soon</p>
            <h2 id="soon-title" className="mt-5 text-3xl sm:text-5xl">SOLUVA FLOW is on its way.</h2>
            <p className="mt-6 max-w-xl text-lg text-slate-300">The first version works. Next we are testing it further, learning from teams who reconcile data by hand, and hardening security before we accept real business files.</p>
            <p className="mt-4 max-w-xl text-slate-300">It is not commercially launched yet. Until we say it is ready, please do not upload real business data to any Soluva Flow demo.</p>
            <a href="#early-access" className="btn mt-8 bg-aqua text-navy hover:bg-foam">Apply for the free pilot</a>
          </Reveal>
          <Reveal delay={0.1}>
            <figure>
              <video className="aspect-video w-full rounded-xl border border-white/15 bg-black" controls playsInline preload="metadata" poster="/videos/soluva-flow-teaser-poster.jpg" aria-label="SOLUVA FLOW teaser video, 30 seconds, with music and no speech">
                <source src="/videos/soluva-flow-teaser.mp4" type="video/mp4" />
                Your browser cannot play this video. <a className="link text-foam" href="/videos/soluva-flow-teaser.mp4">Download the teaser</a>.
              </video>
              <figcaption className="mt-3 text-xs text-slate-400">30-second teaser with music, no speech. Records shown are illustrative sample data.</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 9. Early access */}
      <section id="early-access" className="scroll-mt-24 bg-navy py-20 text-white md:py-28" aria-labelledby="access-title">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <h2 id="access-title" className="accent-line text-3xl sm:text-5xl">Free 3-month pilot for a small number of businesses.</h2>
            <p className="mt-6 max-w-xl text-lg text-slate-300">If your team compares exports from two systems by hand, we would like to work with you. We are offering a small number of businesses a free 3-month pilot of SOLUVA FLOW, in return for honest feedback.</p>
            <ul className="mt-8 space-y-3 text-slate-200">
              <li className="flex gap-3"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-aqua" />The pilot starts with sample or anonymised data. We will not ask for real business records until security checks are complete.</li>
              <li className="flex gap-3"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-aqua" />Afterwards we discuss whether to continue on a paid plan. There is no automatic charge.</li>
              <li className="flex gap-3"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-aqua" /><span>Prefer to talk first? <Link href="/contact" className="link text-foam">Contact us</Link>.</span></li>
            </ul>
          </Reveal>
          <Reveal delay={0.1}><EarlyAccessForm /></Reveal>
        </div>
      </section>

      {/* 10. Brand close (global footer follows) */}
      <section className="bg-white py-14" aria-label="About Soluva Technologies">
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="max-w-2xl text-lg text-slate-700"><span className="font-semibold">SOLUVA FLOW</span> is a software product developed and owned by Soluva Technologies. We are building practical business software, starting with Soluva Flow.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/about" className="btn btn-outline">About Soluva Technologies</Link>
            <Link href="/products" className="btn btn-outline">All products</Link>
          </div>
        </div>
      </section>
    </>
  );
}
