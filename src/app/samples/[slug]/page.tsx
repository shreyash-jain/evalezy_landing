import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { SampleCopy } from "@/components/Samples";
import { findSample, samplePath, SAMPLES } from "@/lib/samples";
import { OG_IMAGES, SITE } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => SAMPLES.map((s) => ({ slug: s.slug }));

type Props = { params: Promise<{ slug: string }> };

const describe = (slug: string) => {
  const s = findSample(slug);
  if (!s) notFound();
  return {
    s,
    title: `${s.title} Copy Checked by AI: ${s.awarded}/${s.total}`,
    description: `A handwritten ${s.title} answer copy (${s.language}) checked by Evalezy: marks per question, the reason for every cut, and comments inside or beside the copy.`,
  };
};

export async function generateMetadata({ params }: Props) {
  const { s, title, description } = describe((await params).slug);
  const url = `${SITE}${samplePath(s.slug)}`;
  return { title, description, alternates: { canonical: url }, openGraph: { url, title, description, images: OG_IMAGES } };
}

export default async function Page({ params }: Props) {
  const { s, title, description } = describe((await params).slug);
  // On a long paper the questions that lost marks come first; the rest sit behind one click.
  const split = s.questions.length > 12;
  const lost = split ? s.questions.filter((q) => q.awarded < q.max) : s.questions;
  const full = split ? s.questions.filter((q) => q.awarded >= q.max) : [];
  const card = (q: (typeof s.questions)[number]) => (
    <li key={q.label} className="card p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-bold text-ink">Question {q.label}</h3>
        <p className="font-bold text-pen-700">{q.awarded}/{q.max}</p>
      </div>
      {q.cuts.length > 0 && (
        <ul className="mt-3 space-y-1 text-sm text-slate-700">
          {q.cuts.map((c, i) => (
            <li key={i}><strong className="text-pen-700">-{c.lost}</strong> {c.reason}</li>
          ))}
        </ul>
      )}
      {q.feedback && <p className="mt-3 text-sm text-slate-600">{q.feedback}</p>}
    </li>
  );
  return (
    <PageShell
      path="/samples/"
      meta={{ path: samplePath(s.slug), title, description }}
      crumbs={[{ label: "Checked copies", href: "/samples/" }, { label: s.title }]}
      eyebrow={`${s.category} · ${s.language}`}
      h1={`${s.title}: ${s.awarded}/${s.total}`}
      lede={`The question paper and ${s.totalPages && s.totalPages > s.pages ? `${s.pages} of the ${s.totalPages} handwritten pages` : `${s.pages} handwritten pages`}, marked question by question. Switch between comments written inside the copy and comments in a panel beside it.`}
      secondary={{ href: "/samples/", label: "All checked copies", track: "view_sample" }}
    >
      <section className="wrap py-12 md:py-16">
        <SampleCopy slug={s.slug} title={s.title} pages={s.pages} paperPages={s.paperPages} totalPages={s.totalPages} pageNumbers={s.pageNumbers} paperPageNumbers={s.paperPageNumbers} />
        {s.credit && <p className="mt-6 text-sm text-slate-500">{s.credit}</p>}
      </section>
      <section className="border-t border-line bg-white">
        <div className="wrap py-14 md:py-20">
          <h2 className="h-section text-ink">Teacher&apos;s feedback and why these marks</h2>
          {lost.length > 0 && <ul className="mt-8 grid gap-4 lg:grid-cols-2">{lost.map(card)}</ul>}
          {lost.length === 0 && <p className="mt-6 text-slate-600">Every question earned full marks.</p>}
          {full.length > 0 && (
            <details className="mt-8">
              <summary className="cursor-pointer font-semibold text-ink">
                {lost.length > 0 ? `${full.length} more ${full.length === 1 ? "question" : "questions"} earned full marks` : "Comment on each question"}
              </summary>
              <ul className="mt-6 grid gap-4 lg:grid-cols-2">{full.map(card)}</ul>
            </details>
          )}
        </div>
      </section>
    </PageShell>
  );
}
