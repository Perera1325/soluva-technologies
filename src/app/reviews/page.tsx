import { PageHero } from "@/components/Blocks";
import { ReviewForm } from "@/components/ReviewForm";
import { reviews } from "@/lib/reviews";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Client Reviews", "Feedback from Soluva Technologies clients, and a form to share your own.", "/reviews", "reviews");

export default function Reviews() {
  return (
    <>
      <PageHero title="Client reviews" intro="Feedback from people we have worked with. We publish only real reviews, with the client's permission." />
      <section className="py-16">
        <div className="wrap">
          {reviews.length === 0 ? (
            <p className="max-w-2xl border-l-4 border-leaf pl-5 text-lg text-slate-600">No reviews have been published yet. If you have worked with us, yours can be the first.</p>
          ) : (
            <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((r) => (
                <li key={r.name + r.text} className="card p-7">
                  <p className="text-leaf-strong" role="img" aria-label={`${r.rating} out of 5`}>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</p>
                  <blockquote className="mt-3">{r.text}</blockquote>
                  <p className="mt-5 font-semibold">{r.name}</p>
                  <p className="text-sm text-slate-600">{[r.role, r.company, r.country].filter(Boolean).join(", ")}</p>
                  <p className="text-sm text-slate-600">{r.service}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <section className="bg-mist py-16">
        <div className="wrap max-w-3xl">
          <h2 className="mb-8 text-3xl">Share your feedback</h2>
          <ReviewForm />
        </div>
      </section>
    </>
  );
}
