import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Chosen for a site whose pages are static or fully dynamic: the read-only
// static-assets incremental cache needs no R2 bucket or Durable Object
// queue. If ISR/revalidate is used anywhere, switch to r2IncrementalCache
// + doQueue and add the corresponding wrangler bindings before deploying.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
