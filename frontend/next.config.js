/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hides the development cache deep inside node_modules so OneDrive ignores it completely
  distDir: process.env.NODE_ENV === 'development' ? 'node_modules/.next-dev-cache' : '.next',
  reactStrictMode: true,
};

export default nextConfig;