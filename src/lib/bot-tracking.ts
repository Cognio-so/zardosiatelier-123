// DataFast bot traffic: reports search and AI crawler page requests.
// Human visits are ignored here; the browser script in __root.tsx counts those.
import { trackAICrawlerResponse } from "@datafast/ai-crawl";

const SITE_ORIGIN = "https://www.zardosiatelier.com";

// Lets the report finish after the page has been sent.
function vercelWaitUntil(): ((promise: Promise<unknown>) => void) | undefined {
  const store = (globalThis as Record<symbol, unknown>)[Symbol.for("@vercel/request-context")] as
    { get?: () => { waitUntil?: (promise: Promise<unknown>) => void } | undefined } | undefined;
  return store?.get?.()?.waitUntil;
}

export function trackCrawler(request: Request, response: Response) {
  if (process.env.VERCEL_ENV !== "production") return;
  try {
    // Query parameters are dropped so nothing personal is sent.
    const url = new URL(request.url);
    const clean = new Request(SITE_ORIGIN + url.pathname, {
      method: request.method,
      headers: request.headers,
    });
    void trackAICrawlerResponse(
      clean,
      response,
      { waitUntil: vercelWaitUntil() },
      {
        websiteId: "dfid_kVan9YgmuFk5zRDAHR9bE",
        authToken: process.env.DATAFAST_BOT_TOKEN,
      },
    );
  } catch (error) {
    console.warn("Bot tracking skipped:", error instanceof Error ? error.name : "error");
  }
}
