/** @type {import('next').NextConfig} */
// Static export so the store can be hosted on GitHub Pages.
// NEXT_PUBLIC_BASE_PATH is set to "/Beetle_Threads" by the Pages workflow; empty locally.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
