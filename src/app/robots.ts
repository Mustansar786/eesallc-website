import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const agents = [
  "*",
  "Googlebot",
  "Bingbot",
  "Applebot",
  "OAI-SearchBot",
  "GPTBot",
  "PerplexityBot",
  "ClaudeBot",
  "ChatGPT-User",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: agents.map((userAgent) => ({
      userAgent,
      allow: "/",
    })),
    sitemap: "https://eesallc.com/sitemap.xml",
    host: "https://eesallc.com",
  };
}
