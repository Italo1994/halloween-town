import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',
  distDir: 'out',
  images: {
    unoptimized: true, // 🚀 Desativa o otimizador e permite export estático
  },
};

export default nextConfig;
