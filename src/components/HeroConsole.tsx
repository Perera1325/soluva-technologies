"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Robot } from "./Robot";

// Each pair uses identical path commands so one can morph smoothly into the other.
const threads = [
  { color: "#22C3C8", messy: "M10 30 C 190 30, 20 170, 150 130 C 260 90, 120 20, 330 130", clear: "M10 30 C 60 30, 100 30, 150 30 C 210 30, 270 30, 330 30" },
  { color: "#F4F7F2", messy: "M10 80 C 90 190, 210 -20, 180 80 C 140 190, 300 170, 330 30", clear: "M10 80 C 60 80, 100 80, 150 80 C 210 80, 270 80, 330 80" },
  { color: "#FF7A59", messy: "M10 130 C 220 100, 40 0, 210 40 C 330 70, 170 180, 330 80", clear: "M10 130 C 60 130, 100 130, 150 130 C 210 130, 270 130, 330 130" },
];
const rows = ["Claims", "Orders", "Reports"];

export function HeroConsole() {
  const [clear, setClear] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setClear(true), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-xl pt-4 pb-28 sm:pb-32">
      <div className="rounded-lg border border-white/15 bg-white/[0.04] p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-sm font-medium" aria-live="polite">{clear ? "Clear, connected work" : "Tangled work"}</p>
          <div className="flex rounded-md bg-navy p-1 text-xs" role="group" aria-label="Compare before and after">
            {[false, true].map((v) => (
              <button key={String(v)} type="button" aria-pressed={clear === v} onClick={() => setClear(v)} className={`min-h-8 rounded px-3 transition-colors ${clear === v ? "bg-aqua-strong text-white" : "text-slate-300 hover:text-white"}`}>
                {v ? "After" : "Before"}
              </button>
            ))}
          </div>
        </div>
        <svg viewBox="0 0 340 165" className="w-full" role="img" aria-label={clear ? "Three work streams running in straight, separate lanes" : "Three work streams tangled together"}>
          {threads.map((t, i) => (
            <motion.path key={t.color} fill="none" stroke={t.color} strokeWidth="3.5" strokeLinecap="round" initial={{ d: t.messy }} animate={{ d: clear ? t.clear : t.messy }} transition={{ duration: 1.2, delay: i * 0.12, ease: [0.65, 0, 0.35, 1] }} />
          ))}
          {rows.map((r, i) => (
            <motion.text key={r} x="12" y={52 + i * 50} fill="#CBD5E1" fontSize="11" initial={{ opacity: 0 }} animate={{ opacity: clear ? 1 : 0 }} transition={{ delay: clear ? 1 : 0 }}>{r}</motion.text>
          ))}
        </svg>
      </div>
      <Robot name="solu" priority className="absolute -bottom-2 right-0 w-36 sm:w-44" />
    </div>
  );
}
