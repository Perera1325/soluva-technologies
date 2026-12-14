import { CTA, PageHero } from "@/components/Blocks";
import { Workflow } from "@/components/Workflow";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Our Approach", "How Soluva Technologies works: Discover, Analyze, Engineer and Transform.", "/approach", "approach");

export default function Approach() {
  return (
    <>
      <PageHero title="From a tangled problem to a working solution" intro="Four stages, with a clear result at the end of each so you can decide whether to continue." />
      <Workflow />
      <CTA />
    </>
  );
}
