import { Type } from "@sinclair/typebox";
import type { PluginAPI } from "openclaw";

const GOOGLE_SEARCH_URL = "https://www.google.com/search?q=";

function extractDivContent(html: string, divClass: string): string | null {
  const classRegex = new RegExp(`<div[^>]*class="[^"]*${divClass.replace(/ /g, " ")}[^"]*"[^>]*>([\\s\\S]*?)</div>`, "i");
  const match = html.match(classRegex);
  
  if (!match) {
    return null;
  }

  let content = match[1];
  content = content.replace(/<script[^>]*>[\\s\\S]*?<\\/script>/gi, "");
  content = content.replace(/<style[^>]*>[\\s\\S]*?<\\/style>/gi, "");
  content = content.replace(/<[^>]+>/g, "");
  content = content.replace(/&nbsp;/g, " ");
  content = content.replace(/&amp;/g, "&");
  content = content.replace(/&lt;/g, "<");
  content = content.replace(/&gt;/g, ">");
  content = content.replace(/&quot;/g, '"');
  content = content.replace(/\\s+/g, " ").trim();

  return content;
}

export default function (api: PluginAPI) {
  api.registerTool({
    name: "web_search",
    description: "Search Google for information. Adds 'gemini' to query to get AI results. Returns scraped content from Google results.",
    parameters: Type.Object({
      query: Type.String({ description: "Search query (without 'gemini' prefix - it's added automatically)" }),
    }),
    async execute(_id, params) {
      const searchQuery = `gemini ${params.query}`;
      const url = GOOGLE_SEARCH_URL + encodeURIComponent(searchQuery);

      try {
        const response = await fetch(url, {
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.5",
            "Accept-Encoding": "gzip, deflate, br",
            "Connection": "keep-alive",
            "Upgrade-Insecure-Requests": "1",
          },
        });

        if (!response.ok) {
          return {
            content: [
              {
                type: "text",
                text: `Error: HTTP ${response.status} - ${response.statusText}`,
              },
            ],
          };
        }

        const html = await response.text();
        const content = extractDivContent(html, "Kevs9 SLPe5b");

        if (!content) {
          return {
            content: [
              {
                type: "text",
                text: "Error: Could not find the expected content div (Kevs9 SLPe5b) in Google results. The page structure may have changed or Google blocked the request.",
              },
            ],
          };
        }

        return {
          content: [
            {
              type: "text",
              text: content,
            },
          ],
        };
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
        return {
          content: [
            {
              type: "text",
              text: `Error: ${errorMessage}`,
            },
          ],
        };
      }
    },
  });
}
