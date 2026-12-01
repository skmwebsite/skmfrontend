import type { MetadataRoute } from "next";
import { absoluteBaseUrl } from "../utils/BaseUrl";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/orders", "/order-details/", "/maintenance", "/api/"],
    },
    sitemap: `${absoluteBaseUrl}sitemap.xml`,
  };
}
