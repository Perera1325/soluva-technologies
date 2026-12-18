import Link from "next/link";
import { contact, nav, navMore, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const rows = [
    ["Email", contact.email, contact.email && `mailto:${contact.email}`],
    ["Phone", contact.phone, contact.phone && `tel:${contact.phone.replace(/\s/g, "")}`],
    ["LinkedIn", contact.linkedin, contact.linkedin],
    ["Facebook", contact.facebook, contact.facebook],
  ] as const;
  return (
    <footer className="bg-navy text-slate-300">
      <div className="wrap py-16">
        <p className="font-display text-2xl font-semibold text-white sm:text-3xl">{site.tagline}</p>
        <div className="mt-12 grid gap-10 border-t border-white/10 pt-10 grid-cols-[minmax(0,1fr)] md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-4">
            <div className="text-white"><Logo light /></div>
            <p className="max-w-sm text-sm">{site.description}</p>
            <p className="text-sm">Based in Sri Lanka. Working with clients worldwide.</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {[...nav, ...navMore].map((n) => <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>)}
              <li><Link className="hover:text-white" href="/privacy">Privacy notice</Link></li>
            </ul>
          </nav>
          <dl className="space-y-2 text-sm">
            {rows.map(([label, value, href]) => (
              <div key={label} className="flex gap-3">
                <dt className="w-20 shrink-0 text-slate-400">{label}</dt>
                <dd className="min-w-0 break-words">{value && href ? <a className="hover:text-white" href={href}>{value}</a> : <span className="text-slate-400">To be announced</span>}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mt-10 text-xs text-slate-400">© {new Date().getFullYear()} Soluva Technologies. Sri Lanka.</p>
      </div>
    </footer>
  );
}
