"use client";
import { motion } from "framer-motion";

// Re-mounts on every navigation, which gives a gentle page transition.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div data-reveal initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
      {children}
    </motion.div>
  );
}
