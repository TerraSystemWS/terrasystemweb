import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typedRoutes: true,
  // O assistente passou para a página de contacto.
  async redirects() {
    return [
      { source: "/pergunte", destination: "/contacto", permanent: true },
      { source: "/en/ask", destination: "/en/contact", permanent: true },
    ];
  },
};

export default nextConfig;
