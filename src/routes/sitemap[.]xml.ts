import { createFileRoute } from "@tanstack/react-router";
import { expertise, productPages } from "@/lib/site-content";
import { getSitemapPostsInternal } from "@/lib/emdash-blog.server";

const SITE = "https://www.zardosiatelier.com";
const staticPaths = [
  "",
  "/expertise",
  ...expertise.map((item) => `/expertise/${item.slug}`),
  ...Object.values(productPages).map((page) => page.path),
  "/craftsmanship",
  "/zardozi",
  "/sequin",
  "/crystal-stone",
  "/resham-zari",
  "/pearl-work",
  "/services",
  "/portfolio",
  "/about",
  "/blog",
  "/contact",
  "/site-map",
];

function escapeXml(value: string) {
  return value.replace(
    /[<>&'"]/g,
    (character) =>
      ({
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        "'": "&apos;",
        '"': "&quot;",
      })[character]!,
  );
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const result = await getSitemapPostsInternal();
        // Without the blog CMS, still list the site's own pages.
        const blogDown = result.status === "unavailable" || result.status === "unconfigured";
        const posts = "posts" in result ? result.posts : [];
        const urls = [
          ...staticPaths.map((path) => ({ loc: `${SITE}${path}`, lastmod: undefined })),
          ...posts.map((post) => ({
            loc: `${SITE}/blog/${post.slug}`,
            lastmod: post.updatedAt || post.publishedAt || undefined,
          })),
        ];
        const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map(
            ({ loc, lastmod }) =>
              `  <url><loc>${escapeXml(loc)}</loc>${lastmod ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : ""}</url>`,
          )
          .join("\n")}\n</urlset>`;
        return new Response(body, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": blogDown
              ? "no-store"
              : "public, max-age=0, s-maxage=300, stale-while-revalidate=3600",
            "vercel-cache-tag": "cms:zardosiatelier",
          },
        });
      },
    },
  },
});
