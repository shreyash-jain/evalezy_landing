"use client";
// Counts a reader of a post, for the Blog engine page in the Vacademy dashboard (once per browser a day).
// No cookies and nothing personal: a random id kept in this browser, and whether the reader came
// from a search engine. Sent as a beacon, so it never slows the page.
import { useEffect } from "react";

const VIEW_URL = "https://backend-stage.vacademy.io/admin-core-service/public/catalogue-blog/v1/post/view";

export function ViewCounter({ postId }: { postId: string }) {
  useEffect(() => {
    try {
      let visitor = localStorage.getItem("blog-visitor");
      if (!visitor) {
        visitor = typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `v${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
        localStorage.setItem("blog-visitor", visitor);
      }
      const from = document.referrer ? new URL(document.referrer).hostname : "";
      const body = JSON.stringify({
        post_id: postId,
        visitor_key: visitor,
        from_search: /(^|\.)(google|bing|duckduckgo|yahoo|yandex|baidu)\.[a-z.]+$/i.test(from),
      });
      // text/plain: a JSON content type would need a CORS check that beacons cannot pass
      navigator.sendBeacon?.(VIEW_URL, new Blob([body], { type: "text/plain" }));
    } catch {
      // counting a reader never breaks the page
    }
  }, [postId]);
  return null;
}
