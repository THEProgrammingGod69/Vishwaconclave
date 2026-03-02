/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },

  // OPTIONAL (temporary during migration)
  typescript: {
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
