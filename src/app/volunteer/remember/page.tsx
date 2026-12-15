import { Suspense } from "react";
import { RememberForm } from "@/components/volunteer/RememberForm";
import { VHero, VSection } from "@/components/volunteer/Parts";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Remember a Loved One", "Honour someone you loved with a tribute and a contribution to one of the Soluva volunteer programs.", "/volunteer/remember", "volunteer");

export default function Remember() {
  return (
    <>
      <VHero title="Remember a loved one" intro="Let someone's memory become someone else's hope. Tell us who you remember, choose a program, and we will review your tribute with care." />
      <VSection tone="night">
        <div className="mx-auto max-w-3xl">
          <Suspense fallback={<p className="text-slate-200">Loading the form…</p>}><RememberForm /></Suspense>
        </div>
      </VSection>
    </>
  );
}
