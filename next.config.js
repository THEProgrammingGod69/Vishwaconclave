/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",          // static export
  reactStrictMode: true,     // recommended
  images: {
    unoptimized: true,       // required for next/image with export
  },

  // OPTIONAL (temporary during migration)
  typescript: {
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
