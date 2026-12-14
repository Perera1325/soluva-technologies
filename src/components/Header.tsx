"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const path = usePathname().replace(/(.)\/$/, "$1");
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/90 text-white backdrop-blur">
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <Link href="/" aria-label="Soluva Technologies home"><Logo /></Link>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1 text-sm">
            {nav.slice(1, -1).map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={active(n.href) ? "page" : undefined} className={`rounded-md px-3 py-2 transition-colors hover:bg-white/10 ${active(n.href) ? "bg-white/10 text-white" : "text-slate-300"}`}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/contact" className="btn btn-primary hidden !min-h-10 !px-5 text-sm sm:inline-flex">Contact us</Link>
          <button type="button" className="grid size-11 place-items-center rounded-full hover:bg-white/10 xl:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-navy xl:hidden">
            <ul className="wrap py-4">
              {nav.map((n) => (
                <li key={n.href} className="border-b border-white/10">
                  <Link href={n.href} onClick={() => setOpen(false)} aria-current={active(n.href) ? "page" : undefined} className={`block py-4 font-display text-xl ${active(n.href) ? "text-lav" : ""}`}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
