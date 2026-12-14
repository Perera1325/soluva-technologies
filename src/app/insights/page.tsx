import Link from "next/link";
import { PageHero, CTA } from "@/components/Blocks";
import { ArticleList } from "@/components/ArticleList";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Insights", "Sample articles on enterprise AI, business automation, digital transformation, technology and software engineering.", "/insights", "insights");

export default function Insights() {
  return (
    <>
      <PageHero title="Plain thinking about business technology" intro="These are sample articles that show how this section will work. They contain general guidance, not news or research findings." />
      <div className="wrap py-16">
        <ArticleList />
        <p className="mt-10 text-slate-600">Want us to cover a topic? <Link className="link" href="/contact">Send a suggestion</Link>.</p>
      </div>
      <CTA />
    </>
  );
}
