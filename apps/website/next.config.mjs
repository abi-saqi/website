/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pure static export, hosted on Namecheap (Apache). Trailing slashes emit
  // `route/index.html`, which Apache serves without rewrite rules.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
