"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Repeat, Workflow, Database, Clock3, Gauge, MessagesSquare } from "lucide-react";
import { Spotlight } from "./Spotlight";

const problems = [
  { icon: Repeat, title: "Repetitive manual work", answer: "Automate the predictable steps and keep people for judgement.", href: "automation" },
  { icon: Workflow, title: "Inefficient business processes", answer: "Map the process, remove waste and give every step an owner.", href: "workflow" },
  { icon: Database, title: "Fragmented business data", answer: "Connect sources into one model that everyone can trust.", href: "analytics" },
  { icon: Clock3, title: "Delayed reporting", answer: "Refresh dashboards automatically instead of compiling files.", href: "analytics" },
  { icon: Gauge, title: "Operational inefficiencies", answer: "Forecast demand and spot bottlenecks before they build up.", href: "predictive" },
  { icon: MessagesSquare, title: "Poor customer communication", answer: "Answer common questions quickly and hand over the rest.", href: "support" },
];

export function ProblemCards() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {problems.map(({ icon: Icon, title, answer, href }, i) => {
        const on = open === i;
        return (
          <li key={title}>
            <Spotlight className="h-full rounded-lg border border-slate-200 bg-white">
              <div className="flex h-full min-h-56 flex-col p-6" onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)} onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}>
                <Icon className="text-leaf-strong" aria-hidden />
                <h3 className="mt-4 text-xl">{title}</h3>
                <svg viewBox="0 0 200 30" className="my-3 h-8 w-full" aria-hidden>
                  <motion.path fill="none" stroke={on ? "#3D7A18" : "#8FCB63"} strokeWidth="2.5" strokeLinecap="round" initial={false} animate={{ d: on ? "M4 15 C 30 15, 50 15, 70 15 C 100 15, 130 15, 196 15" : "M4 15 C 90 -20, 10 50, 80 20 C 150 -25, 90 55, 196 15" }} transition={{ duration: 0.6 }} />
                </svg>
                <p id={`answer-${href}-${i}`} hidden={!on} className="text-slate-600">{answer} <a className="link" href={`/solutions#${href}`}>See the solution</a></p>
                <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)} className="mt-auto min-h-11 self-start pt-2 text-sm font-semibold text-leaf-strong">
                  {on ? "Hide our approach" : "Show our approach"}
                </button>
              </div>
            </Spotlight>
          </li>
        );
      })}
    </ul>
  );
}
