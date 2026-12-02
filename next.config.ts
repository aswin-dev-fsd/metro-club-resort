import type { NextConfig } from "next";

// No remote image hosts are allowed on purpose: every image must live in public/images.
// The old WordPress hotlinks (metroclubresort.in/wp-content/...) broke when the domain moved
// to this site, so loading an image from any outside URL should fail loudly at build time.
const nextConfig: NextConfig = {};

export default nextConfig;
