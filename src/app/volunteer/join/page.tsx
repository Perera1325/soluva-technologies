import { JoinForm } from "@/components/volunteer/JoinForm";
import { VHero, VSection } from "@/components/volunteer/Parts";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Become a Volunteer", "Offer your time and skills to the Soluva volunteer programs.", "/volunteer/join", "volunteer");

export default function Join() {
  return (
    <>
      <VHero title="Become a volunteer" intro="Tell us how you would like to help. We review every application before approval and will email you." />
      <VSection tone="night"><div className="mx-auto max-w-3xl"><JoinForm /></div></VSection>
    </>
  );
}
