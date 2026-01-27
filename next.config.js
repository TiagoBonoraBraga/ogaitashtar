/** @type {import('next').NextConfig} */
const withVideos = require('next-videos')

const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
}

module.exports = withVideos(nextConfig)