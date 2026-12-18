import Link from "next/link";
import { GovHero, btnEmerald } from "@/components/Gov";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Careers", "Careers at Soluva Technologies: no open roles at the moment. Learn how we work and how to introduce yourself.", "/careers", "about");

const interests = ["Cloud, DevOps and platform engineering", "Cybersecurity and secure development", "AI and machine learning engineering", "Network and systems engineering", "Product and UX design", "Project and delivery management", "Research and writing"];

export default function Careers() {
  return (
    <>
      <GovHero title="Careers" intro="We are a small, growing company. We have no open roles right now, and we would rather say so than advertise jobs that do not exist.">
        <Link href="/contact" className={btnEmerald}>Introduce yourself</Link>
      </GovHero>
      <section className="py-16 sm:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl">How we like to work</h2>
            <ul className="mt-6 space-y-3 text-slate-700">
              <li>We say what is a proposal and what is delivered.</li>
              <li>We build for people who use the service, not for demos.</li>
              <li>We treat security and privacy as part of the job.</li>
              <li>We write things down and share what we learn.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-3xl">Areas we may need help with</h2>
            <ul className="mt-6 flex flex-wrap gap-2">{interests.map((i) => <li key={i} className="border border-slate-300 px-4 py-2 text-sm">{i}</li>)}</ul>
            <p className="mt-6 text-slate-600">If you would like to be considered when we do hire, send a short note about your work through the <Link className="link" href="/contact">contact page</Link>. Please do not send identity documents or other sensitive personal details.</p>
          </div>
        </div>
      </section>
    </>
  );
}
