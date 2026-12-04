import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { caseStudies } from "../data/caseStudies";

export const GET: APIRoute = async ({ site }) => {
  const posts = await getCollection("insights", ({ data }) => !data.draft);
  const staticPaths = ["/", "/career/", "/expertise/", "/case-studies/", "/insights/", "/contact/"];
  const urls = [
    ...staticPaths.map((path) => new URL(path, site).toString()),
    ...caseStudies.map((item) => new URL(`/case-studies/${item.id}/`, site).toString()),
    ...posts.map((post) => new URL(`/insights/${post.id}/`, site).toString())
  ];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `<url><loc>${url}</loc></url>`).join("\n")}\n</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } }
  );
};
