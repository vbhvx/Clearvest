/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      // Signed-out visitors see the landing page at "/" without the URL changing.
      beforeFiles: [
        { source: "/", missing: [{ type: "cookie", key: "clearvest_session" }], destination: "/landing/index.html" },
      ],
    };
  },
};

export default nextConfig;
