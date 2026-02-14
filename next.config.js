const withMDX = require('@next/mdx')();

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['localhost'],
  },
  // Configure MDX to handle .mdx files
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
};

// Apply MDX configuration
module.exports = withMDX(nextConfig);