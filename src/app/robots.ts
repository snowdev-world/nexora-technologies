import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    // Add your real domain after deployment.
    sitemap: "https://YOUR-DOMAIN.com/sitemap.xml",
  };
}