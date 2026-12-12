import type { NextConfig } from "next";

/**
 * Configuration compatible Vercel : aucun serveur externe, aucune dépendance locale.
 * Le site est prérendu statiquement ; seule la route /api/contact est dynamique.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Traitement de Tailwind CSS v4 (fourni par le gabarit create-next-app)
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
