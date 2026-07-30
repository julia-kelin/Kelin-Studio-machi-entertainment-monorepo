/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Front-end only: no API routes, no server data. Remote poster art is served
  // straight from Unsplash via plain <img>/background-image, so next/image
  // remote patterns are not required.
  images: { unoptimized: true },
};

export default nextConfig;
