import { PageHero } from "@/components/Blocks";
import { DemoForm } from "@/components/DemoForm";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Book a Demo", "Ask for a walk-through of how Soluva Technologies can help your team use AI, automation and software.", "/demo", "contact");

export default function Demo() {
  return (
    <>
      <PageHero title="Book a demo" intro="Tell us what you want to see and when suits you. We will email you to confirm the time." />
      <div className="wrap max-w-3xl py-16">
        <DemoForm />
      </div>
    </>
  );
}
