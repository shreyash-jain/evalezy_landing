// A post published from the dashboard, at /blog/<slug>/, in the same look as the posts in
// src/content/posts.ts (BlogShell). Posts the site already has always win: see src/lib/blogFeed.ts.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock } from "lucide-react";
import { POSTS, postPath } from "@/content/posts";
import { Breadcrumbs, CtaBand } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { ViewCounter } from "@/components/ViewCounter";
import { SITE, SITE_NAME } from "@/lib/site";
import { FEED_EMPTY_SLUG, feedDay, feedReadMins, getFeedPost, getFeedPosts } from "@/lib/blogFeed";

// Only the posts in the feed have pages (needed for a static export).
export const dynamicParams = false;

// With no post at all, a static export refuses to build this route, which would also stop the
// rebuild that takes the last post down. So an empty feed builds one hidden "not found" page.
export function generateStaticParams() {
  const posts = getFeedPosts();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: FEED_EMPTY_SLUG }];
}

type Props = { params: Promise<{ slug: string }> };

const fmt = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getFeedPost((await params).slug);
  if (!p) return { robots: { index: false, follow: false } };
  const url = `${SITE}${postPath(p.slug)}`;
  const title = p.seo_title || p.title;
  const description = p.seo_description || p.excerpt || undefined;
  const image = p.cover_image_url ? { url: p.cover_image_url } : { url: "/og.png", width: 1200, height: 630 };
  return {
    title,
    description,
    keywords: p.tags ?? undefined,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      publishedTime: p.published_at ?? undefined,
      modifiedTime: p.updated_at ?? p.published_at ?? undefined,
      siteName: SITE_NAME,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function FeedPostPage({ params }: Props) {
  const p = getFeedPost((await params).slug);
  if (!p) notFound();

  const published = feedDay(p.published_at);
  const updated = feedDay(p.updated_at);
  const shownDay = updated && published && updated > published ? updated : published;
  const isUpdate = shownDay !== published;
  const author = p.author_name || "the Evalezy team";

  // Same-category dashboard posts first, then the site's newest posts: keeps internal links topical.
  const others = getFeedPosts().filter((x) => x.slug !== p.slug);
  const related = [
    ...others.filter((x) => p.category && x.category === p.category),
    ...others.filter((x) => !p.category || x.category !== p.category),
  ]
    .map((x) => ({ slug: x.slug, title: x.title, category: x.category ?? "Blog" }))
    .concat([...POSTS].sort((a, b) => (b.published > a.published ? 1 : -1)).map((x) => ({ slug: x.slug, title: x.title, category: x.category })))
    .slice(0, 3);

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          description: p.seo_description || p.excerpt || undefined,
          datePublished: published ?? undefined,
          dateModified: updated ?? published ?? undefined,
          mainEntityOfPage: `${SITE}${postPath(p.slug)}`,
          keywords: p.tags?.join(", ") || undefined,
          author: p.author_name
            ? { "@type": "Person", name: p.author_name }
            : { "@type": "Organization", name: "Evalezy", url: SITE },
          publisher: { "@type": "Organization", name: "Evalezy", url: SITE, logo: { "@type": "ImageObject", url: `${SITE}/logo.png` } },
          image: p.cover_image_url || `${SITE}/og.png`,
        }}
      />
      <header className="relative overflow-hidden border-b border-line">
        <div className="ruled-faint pointer-events-none absolute inset-0" />
        <div className="wrap relative py-10 md:py-14">
          <Breadcrumbs items={[{ label: "Blog", href: "/blog/" }, { label: p.title }]} />
          {p.category && <p className="eyebrow mt-8">{p.category}</p>}
          <h1 className={`h-display max-w-4xl text-4xl text-ink md:text-5xl ${p.category ? "mt-3" : "mt-8"}`}>{p.title}</h1>
          {p.excerpt && <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">{p.excerpt}</p>}
          <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
            <span>By {author}</span>
            {shownDay && (
              <>
                <span aria-hidden>·</span>
                <time dateTime={shownDay}>{isUpdate ? `Updated ${fmt(shownDay)}` : fmt(shownDay)}</time>
              </>
            )}
            <span aria-hidden>·</span>
            <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {feedReadMins(p)} min read</span>
          </p>
        </div>
      </header>

      <div className="wrap py-12 lg:py-16">
        <article className="mx-auto min-w-0 max-w-3xl">
          {p.cover_image_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.cover_image_url} alt="" className="mb-8 aspect-[16/9] w-full rounded-2xl border border-line object-cover" />
          )}
          <div
            className="prose-ez [&_blockquote]:my-6 [&_blockquote]:border-l-4 [&_blockquote]:border-pen-100 [&_blockquote]:pl-5 [&_blockquote]:text-slate-600 [&_figcaption]:mt-2 [&_figcaption]:text-center [&_figcaption]:text-sm [&_figcaption]:text-slate-500 [&_figure]:my-8 [&_hr]:my-10 [&_hr]:border-line [&_iframe]:aspect-video [&_iframe]:w-full [&_iframe]:rounded-2xl [&_img]:my-6 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-2xl [&_pre]:mt-4 [&_pre]:overflow-x-auto [&_pre]:rounded-2xl [&_pre]:bg-ink [&_pre]:p-5 [&_pre]:text-sm [&_pre]:text-slate-100 [&_table]:block [&_table]:overflow-x-auto"
            dangerouslySetInnerHTML={{ __html: p.content_html ?? "" }}
          />
          {p.tags && p.tags.length > 0 && (
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Tags">
              {p.tags.map((t) => (
                <li key={t} className="rounded-full border border-line bg-white px-3 py-1 text-sm text-slate-600">{t}</li>
              ))}
            </ul>
          )}
          <ViewCounter postId={p.id} />
        </article>
      </div>

      {related.length > 0 && (
        <section className="border-t border-line bg-white">
          <div className="wrap py-14">
            <h2 className="h-card text-2xl text-ink">Keep reading</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {related.map((r) => (
                <Link key={r.slug} href={postPath(r.slug)} className="card card-hover group p-6">
                  <p className="eyebrow">{r.category}</p>
                  <p className="mt-2 font-bold leading-snug text-ink group-hover:text-pen-700">{r.title}</p>
                  <p className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-pen-700">Read <ArrowRight className="h-3.5 w-3.5" /></p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </main>
  );
}
