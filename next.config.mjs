/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for GitHub Pages (the Pages workflow uploads ./out).
  // Only for production builds: Next 14's dev server wrongly 500s dynamic
  // routes under output: 'export'.
  output: process.env.NODE_ENV === 'production' ? 'export' : undefined,
  images: { unoptimized: true },
};

export default nextConfig;
