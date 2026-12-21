import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-User",
          "PerplexityBot",
          "Googlebot",
          "*",
        ],
        allow: "/",
      },
    ],
    sitemap: "https://haidangtrih.me/sitemap.xml",
  };
}
