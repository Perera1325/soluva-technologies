import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Robot } from "./Robot";

const features = [
  { bot: "solu", label: "For your office", title: "AI for office work", text: "Pick the tasks that eat your team's day and learn to do them with AI, safely.", href: "/services#ai-for-offices" },
  { bot: "data", label: "For your operations", title: "Automation and data", text: "Routine steps run on their own, and your numbers sit in one place you can trust.", href: "/solutions" },
  { bot: "support", label: "For your business", title: "Software and websites", text: "Platforms and company websites shaped around the way you work.", href: "/work" },
] as const;

export function Features() {
  return (
    <ul>
      {features.map((f, i) => (
        <li key={f.title} className="border-t border-slate-200">
          <div className="wrap grid md:grid-cols-2">
            <div className={`grid place-items-center py-10 ${i % 2 ? "md:order-2 md:border-l md:border-slate-200" : "md:border-r md:border-slate-200"}`}>
              <Robot name={f.bot} className="w-40 sm:w-56" />
            </div>
            <div className={`self-center pb-12 md:py-16 ${i % 2 ? "md:pr-12" : "md:pl-12"}`}>
              <p className="flex items-center gap-3 text-sm font-semibold"><span aria-hidden className="h-0.5 w-8 bg-leaf" />{f.label}</p>
              <h3 className="mt-4 text-3xl sm:text-4xl">{f.title}</h3>
              <p className="mt-4 max-w-md text-lg text-slate-600">{f.text}</p>
              <Link href={f.href} className="btn btn-primary mt-7" aria-label={`Learn more about ${f.title}`}>Learn more <ArrowRight size={18} aria-hidden /></Link>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
