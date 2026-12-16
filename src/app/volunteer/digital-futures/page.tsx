import Link from "next/link";
import { Code, Compass, Network, ShieldCheck, Sparkles } from "lucide-react";
import { Planned, VHero, VSection } from "@/components/volunteer/Parts";
import { Reveal } from "@/components/Motion";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Digital Futures for Everyone",
  "Soluva's educational outreach initiative to introduce children and young people in Sri Lanka to the technologies shaping our future.",
  "/volunteer/digital-futures",
  "volunteer",
);

const areas = [
  { icon: Network, title: "Digital Infrastructure & Connectivity", text: "Understanding how the internet works, fiber-optic networks, cloud computing, data centers and Sri Lanka's evolving digital infrastructure." },
  { icon: Sparkles, title: "Artificial Intelligence & Emerging Technologies", text: "Exploring artificial intelligence, machine learning, generative AI and the responsible use of modern AI tools." },
  { icon: Code, title: "Coding & Software Development", text: "Introducing programming, web development, Python, robotics and practical software projects." },
  { icon: ShieldCheck, title: "Cybersecurity & Digital Awareness", text: "Building awareness of online safety, privacy, cybersecurity and responsible digital citizenship." },
  { icon: Compass, title: "Future Skills & Global Opportunities", text: "Helping young people discover technology careers, global learning resources, open-source communities and opportunities in the digital economy." },
];

export default function DigitalFutures() {
  return (
    <>
      <VHero title="Digital Futures for Everyone" intro="Empowering the Next Generation Through Technology." />

      <VSection tone="white">
        <Reveal className="max-w-3xl">
          <p className="font-display text-2xl leading-snug sm:text-3xl">We believe every child deserves the opportunity to understand, explore and participate in the digital world.</p>
          <p className="mt-6 text-lg text-slate-700">Through SOLUVA&rsquo;s educational outreach initiative, we aim to introduce children and young people in Sri Lanka to the technologies shaping our future.</p>
          <p className="mt-5"><Planned /></p>
        </Reveal>
      </VSection>

      <VSection title="Our learning programs will focus on" tone="paper">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {areas.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7">
                  <span className="grid size-12 place-items-center rounded-full bg-deep text-aqua"><Icon aria-hidden /></span>
                  <h3 className="mt-5 text-xl">{title}</h3>
                  <p className="mt-3 text-slate-700">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </VSection>

      <VSection title="Our commitment" tone="forest">
        <div className="grid gap-8 md:grid-cols-2">
          <p className="text-lg text-slate-200">We aim to organize accessible educational workshops, practical demonstrations, mentoring sessions and community learning initiatives.</p>
          <p className="text-lg text-slate-200">We also aim to share carefully reviewed educational resources and technology developments to help young people stay informed about an evolving digital world.</p>
        </div>
      </VSection>

      <VSection tone="night">
        <div className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="max-w-2xl font-display text-3xl leading-snug sm:text-4xl">Because the future should not belong only to those who have access to technology. It should belong to everyone who has the opportunity to learn it.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/volunteer/join" className="btn btn-spark">Become a volunteer</Link>
              <Link href="/volunteer" className="btn btn-outline">Back to the initiative</Link>
            </div>
          </div>
          <div className="rounded-2xl bg-deep p-8 text-center">
            <p className="text-sm font-semibold text-aqua">SOLUVA Technologies</p>
            <p className="mt-3 font-display text-2xl">Make a better world with software.</p>
          </div>
        </div>
      </VSection>
    </>
  );
}
