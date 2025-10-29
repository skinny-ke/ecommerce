// frontend/next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Optional: Add images domains for external images if any
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos', // For placeholder images
      },
      // Add other image domains here
    ],
  },
};

module.exports = nextConfig;
