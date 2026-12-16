import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA } from "@/components/Blocks";
import { articles } from "@/lib/content";
import { Scene, articleScenes } from "@/components/Scene";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) return {};
  // Sample content stays out of search results until replaced with real articles.
  return { ...pageMeta(a.title, a.summary, `/insights/${a.slug}`, "insights"), robots: { index: false, follow: true } };
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <>
      <article className="mx-auto max-w-2xl px-5 py-16">
        <Scene name={articleScenes[a.slug]} className="mb-10 aspect-[16/9] w-full rounded-xl" />
        <p className="font-semibold text-aqua-strong">{a.category}</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">{a.title}</h1>
        <p className="mt-5 rounded-xl bg-foam/20 p-4 text-sm">This is a sample article with general guidance. It does not report news, statistics or client work.</p>
        <p className="mt-8 text-xl">{a.summary}</p>
        {a.body.map((p) => <p key={p} className="mt-5 text-lg text-slate-700">{p}</p>)}
        <Link href="/insights" className="link mt-10 inline-block">Back to all insights</Link>
      </article>
      <CTA />
    </>
  );
}
