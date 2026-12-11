import type { NextConfig } from "next";

// GitHub Pages solo sirve archivos: allí la web se exporta como HTML estático
// bajo /<repositorio> y las fotos se optimizan al compilar (scripts/optimizar-fotos.mjs).
const isStatic = process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    deviceSizes: [480, 750, 1080, 1440, 1920, 2560],
    imageSizes: [96, 240, 360],
    ...(isStatic && { loader: "custom" as const, loaderFile: "./src/lib/static-image-loader.ts" }),
  },
  ...(isStatic && {
    output: "export" as const,
    trailingSlash: true,
    basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  }),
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
