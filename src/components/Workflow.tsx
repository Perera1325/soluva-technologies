"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { approachSteps } from "@/lib/content";
import { Robot, type RobotName } from "./Robot";

const bots: RobotName[] = ["support", "data", "logi", "solu"];

/** A line that fills as the reader moves through the four stages. */
export function Workflow() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.7"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <div className="wrap overflow-x-clip py-20">
      <ol ref={ref} className="relative space-y-10">
        <div aria-hidden className="absolute bottom-0 left-4 top-0 w-1 rounded bg-slate-200 md:left-8" />
        <motion.div aria-hidden style={{ scaleY }} className="absolute bottom-0 left-4 top-0 w-1 origin-top rounded bg-gradient-to-b from-leaf to-mint md:left-8" />
        {approachSteps.map((s, i) => (
          <motion.li data-reveal key={s.name} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} className="relative pl-12 md:pl-24">
            <div className="grid items-center gap-6 rounded-lg bg-mist p-7 sm:p-10 md:grid-cols-[1fr_auto]">
              <div>
                <h2 className="text-3xl">{String(i + 1).padStart(2, "0")} {s.name}</h2>
                <p className="mt-3 text-lg">{s.lead}</p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-slate-600">{s.activities.map((a) => <li key={a}>{a}</li>)}</ul>
              </div>
              <Robot name={bots[i]} className="hidden w-40 sm:block" />
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
