/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',           // static export
  reactStrictMode: true,      // recommended
  images: {
    unoptimized: true,        // required for next/image in static export
  },
  eslint: {
    ignoreDuringBuilds: true, // optional: ignore lint errors during build
  },
  typescript: {
    ignoreBuildErrors: true,  // optional: ignore TS errors during build
  },
};

module.exports = nextConfig;
