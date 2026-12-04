import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { profile } from "../config/profile";

export const GET: APIRoute = async (context) => {
  const posts = (await getCollection("insights", ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  return rss({
    title: `${profile.shortName} — Technical Insights`,
    description: "Perspectives on telecom architecture, BSS, charging and transformation.",
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/insights/${post.id}/`
    })),
    customData: "<language>en-us</language>"
  });
};
