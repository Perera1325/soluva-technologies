"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { nav, navMore } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const path = usePathname().replace(/(.)\/$/, "$1");
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  useEffect(() => { setOpen(false); setMore(false); }, [path]);
  useEffect(() => {
    if (!more) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMore(false);
    const onClick = (e: MouseEvent) => { if (!(e.target as HTMLElement).closest("[data-more]")) setMore(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("click", onClick);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("click", onClick); };
  }, [more]);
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
    <header className="sticky top-0 z-50 border-b-2 border-aqua bg-white text-navy">
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <Link href="/" aria-label="Soluva Technologies home" className="shrink-0"><Logo /></Link>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-0 text-sm 2xl:gap-1">
            {nav.slice(1, -1).map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={active(n.href) ? "page" : undefined} className={`rounded-md px-2 py-2 transition-colors 2xl:px-3 hover:bg-mist ${active(n.href) ? "bg-mist font-semibold text-aqua-strong" : ""}`}>
                  {n.label}
                </Link>
              </li>
            ))}
            <li data-more className="relative">
              <button type="button" aria-expanded={more} aria-controls="more-menu" onClick={() => setMore(!more)} className={`inline-flex items-center gap-1 rounded-md px-2 py-2 hover:bg-mist 2xl:px-3 ${navMore.some((n) => active(n.href)) ? "font-semibold text-aqua-strong" : ""}`}>More <ChevronDown size={14} aria-hidden /></button>
              {more && (
                <ul id="more-menu" className="absolute right-0 top-full mt-2 w-48 border border-slate-200 bg-white py-2 shadow-xl">
                  {navMore.map((n) => (
                    <li key={n.href}><Link href={n.href} aria-current={active(n.href) ? "page" : undefined} className={`block px-4 py-2 hover:bg-mist ${active(n.href) ? "font-semibold text-aqua-strong" : ""}`}>{n.label}</Link></li>
                  ))}
                </ul>
              )}
            </li>
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/demo" className="btn btn-spark hidden !min-h-11 !px-6 shrink-0 whitespace-nowrap text-sm sm:inline-flex">Book a demo</Link>
          <button type="button" className="grid size-11 place-items-center rounded-full hover:bg-mist xl:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="absolute inset-x-0 top-full max-h-[calc(100dvh-7.5rem)] overflow-y-auto border-b border-slate-200 bg-white shadow-xl xl:hidden">
            <ul className="wrap py-4">
              {[...nav, ...navMore].map((n) => (
                <li key={n.href} className="border-b border-slate-200">
                  <Link href={n.href} onClick={() => setOpen(false)} aria-current={active(n.href) ? "page" : undefined} className={`block py-3 font-display text-lg ${active(n.href) ? "text-aqua-strong" : ""}`}>{n.label}</Link>
                </li>
              ))}
              <li><Link href="/demo" onClick={() => setOpen(false)} className="btn btn-spark mt-4 w-full">Book a demo</Link></li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
