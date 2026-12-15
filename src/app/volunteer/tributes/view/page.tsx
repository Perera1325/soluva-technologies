import type { Metadata } from "next";
import { Suspense } from "react";
import { TributeView } from "@/components/volunteer/Tributes";
import { VHero, VSection } from "@/components/volunteer/Parts";

export const metadata: Metadata = { title: "Tribute", robots: { index: false, follow: true } };

export default function Tribute() {
  return (
    <>
      <VHero title="In memory" intro="Shared with permission, after review." />
      <VSection tone="night">
        <Suspense fallback={null}><TributeView /></Suspense>
      </VSection>
    </>
  );
}
