"use client";
import { motion } from "framer-motion";
import { processSteps } from "@/lib/content";

export function Process() {
  return (
    <div className="relative">
      <motion.div aria-hidden className="absolute left-5 top-5 bottom-5 w-0.5 origin-top bg-gradient-to-b from-aqua to-foam md:hidden" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.4 }} />
      <motion.div aria-hidden className="absolute left-5 right-[20%] top-5 hidden h-0.5 origin-left bg-gradient-to-r from-aqua to-foam md:block" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4 }} />
      <ol className="relative grid gap-8 md:grid-cols-4">
        {processSteps.map((s, i) => (
          <motion.li data-reveal key={s.name} className="flex gap-4 md:block" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 * i }}>
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-aqua-strong font-display font-semibold text-white">{i + 1}</span>
            <div>
              <h3 className="text-xl md:mt-5">{s.name}</h3>
              <p className="mt-2 opacity-80">{s.text}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
