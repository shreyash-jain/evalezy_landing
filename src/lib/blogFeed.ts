/**
 * Posts published from the dashboard: downloaded before each build by scripts/fetch-blog-feed.mjs
 * into blog-feed.json (not committed). They sit next to the posts in src/content/posts.ts on /blog/,
 * get a page at /blog/<slug>/ (src/app/blog/[slug]/page.tsx) and are listed in src/lib/routes.ts
 * (sitemap + llms-full.txt). Server-only: reads the file system.
 */
import fs from "node:fs";
import path from "node:path";
import { POSTS } from "@/content/posts";

export interface FeedPost {
  id: string;
  slug: string;
  /** The post's address as the dashboard knows it. */
  url: string | null;
  title: string;
  excerpt: string | null;
  /** The article body, as HTML. */
  content_html: string | null;
  cover_image_url: string | null;
  author_name: string | null;
  category: string | null;
  tags: string[] | null;
  published_at: string | null;
  updated_at: string | null;
  seo_title: string | null;
  seo_description: string | null;
  reading_minutes: number | null;
}

/** Placeholder page built when the feed is empty (a static export needs at least one param). */
export const FEED_EMPTY_SLUG = "_no-posts";

let cache: FeedPost[] | null = null;

/** A post the site already has (a folder in src/app/blog/ or a POSTS entry) always wins. */
function hasOwnPage(slug: string): boolean {
  if (POSTS.some((p) => p.slug === slug)) return true;
  return [path.join(process.cwd(), "src", "app", "blog", slug), path.join(process.cwd(), "app", "blog", slug)].some((d) =>
    fs.existsSync(d),
  );
}

/** Every published dashboard post, newest first. Empty before the first download (e.g. `pnpm dev`). */
export function getFeedPosts(): FeedPost[] {
  if (cache) return cache;
  try {
    const raw = fs.readFileSync(path.join(process.cwd(), "blog-feed.json"), "utf8");
    cache = (JSON.parse(raw) as FeedPost[])
      .filter((p) => p.slug !== FEED_EMPTY_SLUG && !hasOwnPage(p.slug))
      .sort((a, b) => (b.published_at ?? "").localeCompare(a.published_at ?? ""));
  } catch {
    cache = [];
  }
  return cache;
}

export const getFeedPost = (slug: string) => getFeedPosts().find((p) => p.slug === slug) ?? null;

/** YYYY-MM-DD of an ISO timestamp, or null. */
export function feedDay(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
}

/** Reading time when the dashboard did not send one (~200 words a minute). */
export function feedReadMins(p: FeedPost): number {
  if (p.reading_minutes && p.reading_minutes > 0) return p.reading_minutes;
  const words = (p.content_html ?? "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
