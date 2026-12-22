// Downloads the posts published from the dashboard, before every build, into blog-feed.json
// (at the root of the project). src/lib/blogFeed.ts reads that file.
//
// FEED_URL is this website's feed: only posts already published, nothing secret, so it lives here
// and needs no setting in the hosting. (To use another feed, set BLOG_FEED_URL.)
// If the feed cannot be read, the build STOPS, so the hosting keeps the last good version live
// instead of publishing the site with posts missing.
import { writeFileSync } from "node:fs";

const FEED_URL = "https://backend-stage.vacademy.io/admin-core-service/public/catalogue-blog/v1/feed/8b412054-0527-4127-a578-a579a4fd9967";

const OUT = new URL("../blog-feed.json", import.meta.url);
const url = (process.env.BLOG_FEED_URL || process.env.VACADEMY_BLOG_FEED_URL || FEED_URL).trim();

let feed;
for (let attempt = 1; attempt <= 3; attempt++) {
  try {
    const res = await fetch(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(30_000) });
    if (!res.ok) throw new Error(`answered ${res.status}`);
    feed = await res.json();
    break;
  } catch (err) {
    console.error(`blog feed: attempt ${attempt} failed: ${err.message}`);
    if (attempt === 3) {
      console.error("blog feed: could not read the feed, stopping the build so the live site stays as it is");
      process.exit(1);
    }
    await new Promise((r) => setTimeout(r, 3000 * attempt));
  }
}

if (!feed || !Array.isArray(feed.posts)) {
  console.error("blog feed: unexpected answer (no posts list), stopping the build");
  process.exit(1);
}

const keep = [
  "id", "slug", "url", "title", "excerpt", "content_html", "cover_image_url", "author_name", "category", "tags",
  "published_at", "updated_at", "seo_title", "seo_description", "reading_minutes",
];
const posts = feed.posts
  .filter((p) => p && typeof p.slug === "string" && /^[a-z0-9][a-z0-9-]*$/.test(p.slug) && p.title)
  .map((p) => Object.fromEntries(keep.map((k) => [k, p[k] ?? null])));

writeFileSync(OUT, JSON.stringify(posts, null, 2) + "\n");
console.log(`blog feed: ${posts.length} post(s) from the dashboard`);
