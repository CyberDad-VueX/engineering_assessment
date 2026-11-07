/** @type {import('next').NextConfig} */
const nextConfig = {
  // PGlite loads its WebAssembly runtime from its own package directory; keep it out of the bundle.
  serverExternalPackages: ['@electric-sql/pglite'],
  reactStrictMode: true,
};
export default nextConfig;
