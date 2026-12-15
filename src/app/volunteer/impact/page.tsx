import { ImpactBoard } from "@/components/volunteer/Impact";
import { VHero, VSection } from "@/components/volunteer/Parts";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("See the Difference We Make", "Verified results from the Soluva volunteer programs. Every figure comes from a verified record.", "/volunteer/impact", "volunteer");

export default function Impact() {
  return (
    <>
      <VHero title="See the difference we make" intro="Trees planted, meals provided and children supported, counted only when the work has happened and been verified." />
      <VSection tone="night"><ImpactBoard /></VSection>
    </>
  );
}
