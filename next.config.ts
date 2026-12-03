import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    API_URL: process.env.API_URL,
    // ADMIN_API_KEY is deliberately NOT re-exported here any more. Everything
    // in this block is inlined into the client bundle, and `app/lib/api.ts` —
    // imported by "use client" pages — put the key in every visitor's browser,
    // handing them write and delete on the exercise catalogue. Admin calls now
    // go through `app/api/admin/[...path]/route.ts`, which reads the key from
    // the real server-side environment.
    //
    // ADMIN_USERNAME/ADMIN_PASSWORD are gone from this block too. They were
    // inlined for the same reason and were the whole of the admin login —
    // `app/lib/auth.tsx` compared them in the browser. The check now runs in
    // `app/api/admin/session/route.ts` against the server environment.
    FIREBASE_API_KEY: process.env.FIREBASE_API_KEY,
    FIREBASE_AUTH_DOMAIN: process.env.FIREBASE_AUTH_DOMAIN,
    FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID,
    FIREBASE_APP_ID: process.env.FIREBASE_APP_ID,
    // Safe to inline, unlike the admin credentials above: a PostHog project key
    // only grants event ingestion, and it has to reach the browser to do its
    // job. Unset means posthog-js is never loaded at all.
    POSTHOG_KEY: process.env.POSTHOG_KEY,
    POSTHOG_HOST: process.env.POSTHOG_HOST,
    // App Store Connect provider token for install attribution. Public by
    // design: it appears in every campaign link Apple generates.
    APP_STORE_PT: process.env.APP_STORE_PT,
  },
  async redirects() {
    return [
      // Hubs renamed to the words people search ("abs workout", "glute
      // exercises") instead of the catalogue's anatomy terms.
      { source: "/exercises/muscle/waist", destination: "/exercises/muscle/abs", permanent: true },
      { source: "/exercises/muscle/hips", destination: "/exercises/muscle/glutes", permanent: true },
      // Torqo (Engine Simulator) lists dietly.life/torqo as its developer website so
      // AdMob can read /app-ads.txt from a real root domain (vercel.app can't).
      { source: "/torqo", destination: "https://clefy-frontend.vercel.app/torqo/", permanent: false },
      { source: "/torqo/:path*", destination: "https://clefy-frontend.vercel.app/torqo/:path*", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        // Everything except the embeddable calculators refuses to be framed.
        source: "/((?!embed/).*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          // No sitewide "index, follow" X-Robots-Tag any more. It was sent on
          // /admin and on every noindex exercise page too, contradicting the
          // page's own robots meta. The root layout's `robots` metadata already
          // carries max-image-preview / max-snippet for indexable pages.
        ],
      },
      {
        // The embed route exists to be framed by other sites.
        source: "/embed/:tool*",
        headers: [{ key: "Content-Security-Policy", value: "frame-ancestors *" }],
      },
      {
        // Not the exercise clip/poster proxies under /api: those are media the
        // exercise pages' VideoObject markup points crawlers at.
        source: "/:dir(admin|influencer|invite|f)/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/api/:route((?!exercise-clip|exercise-poster).*)",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // The app-association file, served the way Apple insists on reading it.
        //
        // Apple fetches this with its own client, does **not** follow
        // redirects, and wants JSON. Two things were wrong: it was being
        // served as application/octet-stream, and `dietly.life` 307s to
        // `www.dietly.life`, so a device asking the apex host got a redirect
        // and gave up. The app declares both hosts for that reason; this makes
        // sure whichever one it asks answers with the file itself.
        source: "/.well-known/apple-app-site-association",
        headers: [
          { key: "Content-Type", value: "application/json" },
          { key: "Cache-Control", value: "public, max-age=3600" },
        ],
      },
      {
        // Allow AI crawlers to read the llms files freely. Both are generated
        // from `app/lib/llms.ts` now rather than sitting in public/, so the
        // Content-Type below is redundant with what the route sets — it is kept
        // because the caching is not.
        source: "/llms:variant(|-full).txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=86400" },
        ],
      },
    ];
  },
};

export default nextConfig;
