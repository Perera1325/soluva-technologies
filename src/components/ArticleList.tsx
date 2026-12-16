"use client";
import Link from "next/link";
import { useState } from "react";
import { articles } from "@/lib/content";
import { Spotlight } from "./Spotlight";
import { Scene, articleScenes } from "./Scene";

export function ArticleList() {
  const [filter, setFilter] = useState("All");
  const shown = articles.filter((a) => filter === "All" || a.category === filter);
  const wide = shown.length % 3 === 2 ? 2 : 0; // keep rows of the 6-column grid full
  return (
    <>
      <div role="group" aria-label="Filter by topic" className="mb-8 flex flex-wrap gap-2">
        {["All", ...articles.map((a) => a.category)].map((c) => (
          <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)} className={`min-h-11 rounded-md border px-4 text-sm font-medium ${filter === c ? "border-navy bg-navy text-white" : "border-slate-300 hover:bg-mist"}`}>{c}</button>
        ))}
      </div>
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {shown.map((a, i) => (
          <li key={a.slug} className={i < wide ? "lg:col-span-3" : "lg:col-span-2"}>
            <Spotlight className="card h-full">
              <Link href={`/insights/${a.slug}`} className="flex h-full flex-col">
                <Scene name={articleScenes[a.slug]} className={`block w-full ${i < wide ? "aspect-[2/1]" : "aspect-[8/5]"}`} />
                <span className="flex grow flex-col p-6">
                  <span className="text-sm font-semibold text-aqua-strong">{a.category}</span>
                  <span className="mt-2 font-display text-xl font-semibold leading-snug">{a.title}</span>
                  <span className="mt-3 text-slate-600">{a.summary}</span>
                  <span className="mt-auto pt-5 text-sm text-slate-500">Sample article</span>
                </span>
              </Link>
            </Spotlight>
          </li>
        ))}
      </ul>
    </>
  );
}
