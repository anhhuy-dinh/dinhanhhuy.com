import type { NextConfig } from "next";

// The site is a single page: old page URLs jump to the matching section.
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/cv.pdf", destination: "/Huy_CV.pdf", permanent: false },
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/publications", destination: "/#publications", permanent: false },
      { source: "/awards", destination: "/#awards", permanent: false },
      { source: "/projects", destination: "/", permanent: false },
    ];
  },
};
export default nextConfig;
