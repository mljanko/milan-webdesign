import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  if (process.env.MILAN_PREVIEW_BUILD === "true" || process.env.CONTEXT === "deploy-preview" || process.env.CONTEXT === "branch-deploy") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://milan-webdesign.ch/sitemap.xml",
  };
}
