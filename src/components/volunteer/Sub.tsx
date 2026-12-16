"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  ["/volunteer", "Overview"],
  ["/volunteer/programs", "Programs"],
  ["/volunteer/digital-futures", "Digital Futures"],
  ["/volunteer/remember", "Remember a loved one"],
  ["/volunteer/tributes", "Tributes"],
  ["/volunteer/impact", "Impact"],
  ["/volunteer/join", "Volunteer"],
] as const;

export function VolunteerNav() {
  const path = usePathname().replace(/(.)\/$/, "$1");
  return (
    <nav aria-label="Volunteer initiative" className="border-b border-white/10 bg-navy text-white">
      <ul className="wrap flex gap-1 overflow-x-auto py-2 text-sm">
        {items.map(([href, label]) => {
          const on = href === "/volunteer" ? path === href : path.startsWith(href);
          return (
            <li key={href} className="shrink-0">
              <Link href={href} aria-current={on ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-full px-4 transition-colors hover:bg-white/10 ${on ? "bg-white/15 font-semibold text-aqua" : "text-slate-200"}`}>{label}</Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
