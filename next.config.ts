import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  return {
    // `next dev` gets its own folder. Sharing .next with `next build` lets a build
    // wipe files the running dev server needs (ENOENT _buildManifest.js.tmp errors).
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    trailingSlash: true,
    images: {
      unoptimized: true,
    },
  };
}
