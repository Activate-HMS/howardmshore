import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { legacyRedirects } from "./lib/redirects";

export default function nextConfig(phase: string): NextConfig {
  return {
    // `next dev` gets its own folder. Sharing .next with `next build` lets a build
    // wipe files the running dev server needs (ENOENT _buildManifest.js.tmp errors).
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    trailingSlash: true,
    images: {
      unoptimized: true,
    },
    // Lets admins upload blog images (the browser shrinks large photos first).
    experimental: { serverActions: { bodySizeLimit: "5mb" } },
    // Pages rebuilt after a post is published still need the imported articles.
    outputFileTracingIncludes: { "/**": ["./content/**/*"] },
    // Old WordPress addresses keep their search ranking by pointing to their new home.
    redirects: async () => legacyRedirects(),
    // Staging copies (e.g. *.vercel.app) must stay out of search results. This switches
    // itself off when the site is served from howardmshore.com.
    headers: async () => [
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "same-origin" },
        ],
      },
      {
        source: "/:path*",
        missing: [{ type: "host", value: "(www\\.)?howardmshore\\.com" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ],
  };
}
