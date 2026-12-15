import { Suspense } from "react";
import { TributeWall } from "@/components/volunteer/Tributes";
import { VHero, VSection } from "@/components/volunteer/Parts";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("A Place to Remember", "Tributes shared with permission by people who remember someone through the Soluva volunteer programs.", "/volunteer/tributes", "volunteer");

export default function Tributes() {
  return (
    <>
      <VHero title="A place to remember" intro="Every contribution carries a story. Every act of kindness keeps a memory alive." />
      <VSection tone="night">
        <Suspense fallback={null}><TributeWall /></Suspense>
      </VSection>
    </>
  );
}
