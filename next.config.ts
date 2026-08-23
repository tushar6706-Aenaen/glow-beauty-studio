import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder imagery is locally generated, trusted SVG — safe to
    // optimize with the standard Next.js SVG hardening in place. Swap for
    // real photography (jpg/png) later; this stays safe either way.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
