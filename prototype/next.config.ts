import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: path.resolve(__dirname, "..") },
  poweredByHeader: false,
  reactStrictMode: true,
  // Repo already ships docs/AGENTS.md; do not let next dev write prototype/AGENTS.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
  async redirects() {
    return [
      {
        source: "/ai-skills",
        destination: "/agent-skills",
        permanent: true,
      },
    ];
  },
  async headers() {
    const noIndex = {
      key: "X-Robots-Tag",
      value: "noindex, nofollow",
    };
    const blockAiInput = {
      key: "Content-Signal",
      value: "ai-train=no, search=no, ai-input=no",
    };
    // No form here sends anything, so the browser refuses every form post, also an
    // injected one, and other sites cannot frame a page to trick a reader.
    const security = [
      {
        key: "Content-Security-Policy",
        value: "form-action 'none'; frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
      },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ];
    return [
      {
        source: "/(.*)",
        headers: [noIndex, blockAiInput, ...security],
      },
    ];
  },
  images: {
    formats: ["image/webp"],
    deviceSizes: [390, 640, 768, 1024, 1280, 1440],
    imageSizes: [32, 64, 96, 128, 256, 360],
  },
};

export default nextConfig;
