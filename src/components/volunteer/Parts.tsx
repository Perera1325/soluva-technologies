import { Reveal } from "@/components/Motion";

export function VHero({ title, intro }: { title: string; intro: string }) {
  return (
    <section className="bg-gradient-to-b from-night to-forest text-white">
      <div className="wrap py-16 sm:py-24">
        <p className="text-sm font-semibold text-gold">Soluva · Make a Better World</p>
        <h1 className="mt-4 max-w-4xl text-4xl sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-200">{intro}</p>
      </div>
    </section>
  );
}

export function VSection({ id, tone = "paper", title, intro, children }: { id?: string; tone?: "paper" | "night" | "forest" | "white"; title?: string; intro?: string; children: React.ReactNode }) {
  const bg = { paper: "bg-paper text-night", white: "bg-white text-night", night: "bg-night text-white", forest: "bg-forest text-white" }[tone];
  return (
    <section id={id} className={`${bg} py-16 sm:py-24`}>
      <div className="wrap">
        {title && (
          <Reveal className="mb-10 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl">{title}</h2>
            {intro && <p className="mt-4 text-lg opacity-85">{intro}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

export function Planned() {
  return <span className="inline-block rounded-full border border-gold-deep/40 bg-gold/20 px-3 py-1 text-xs font-semibold text-gold-deep">Planned, not yet running</span>;
}
