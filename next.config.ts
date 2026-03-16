/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Tells Next.js to produce static files
  basePath: '/turbo-couscous', // Matches your repository name
  images: {
    unoptimized: true, // Required because GitHub Pages doesn't support the Next.js Image Optimization API
  },
};

export default nextConfig;

