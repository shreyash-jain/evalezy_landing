import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell, pageMetadata } from "@/components/PageShell";
import { POSTS, postPath } from "@/content/posts";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { feedDay, feedReadMins, getFeedPosts } from "@/lib/blogFeed";

const PATH = "/blog/";
export const metadata = pageMetadata(PATH);

export default function Page() {
  // The site's own posts and the ones published from the dashboard, in one list, newest first.
  const posts = [
    ...POSTS.map((p) => ({ ...p, updated: p.updated ?? p.published })),
    ...getFeedPosts().map((f) => {
      const published = feedDay(f.published_at) ?? "";
      return {
        slug: f.slug,
        title: f.title,
        category: f.category ?? "Blog",
        description: f.excerpt ?? f.seo_description ?? "",
        published,
        updated: feedDay(f.updated_at) ?? published,
        readMins: feedReadMins(f),
      };
    }),
  ].sort((a, b) => (b.published > a.published ? 1 : -1));
  return (
    <PageShell
      path={PATH}
      eyebrow="Blog"
      h1="Guides for faster, fairer checking"
      lede="Practical writing for teachers, exam heads and edtech builders on checking answer sheets, marking schemes, scanning and using AI without losing control."
      secondary={null}
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${SITE}${PATH}#blog`,
          name: "The Evalezy Blog",
          url: `${SITE}${PATH}`,
          publisher: { "@id": `${SITE}/#org` },
          blogPost: posts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: `${SITE}${postPath(p.slug)}`,
            datePublished: p.published || undefined,
            dateModified: p.updated || undefined,
          })),
        }}
      />
      <section className="wrap py-16 md:py-20">
        {posts.length === 0 ? (
          <p className="text-slate-600">First posts coming soon.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <Link key={p.slug} href={postPath(p.slug)} className="card card-hover group flex flex-col p-7">
                <p className="eyebrow">{p.category}</p>
                <h2 className="h-card mt-3 text-xl leading-snug text-ink">{p.title}</h2>
                <p className="mt-3 flex-1 leading-relaxed text-slate-600">{p.description}</p>
                <p className="mt-5 flex items-center justify-between text-sm text-slate-500">
                  <span>{p.published ? `${new Date(`${p.published}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} · ` : ""}{p.readMins} min read</span>
                  <ArrowRight className="h-4 w-4 text-pen transition group-hover:translate-x-0.5" />
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}
