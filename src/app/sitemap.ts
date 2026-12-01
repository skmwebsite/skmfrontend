import type { MetadataRoute } from "next";
import { frontendApi } from "../api/api";
import { absoluteBaseUrl } from "../utils/BaseUrl";

export const revalidate = 3600;

const STATIC_PATHS = [
  "",
  "shop",
  "collections",
  "about",
  "contact-us",
  "privacy-and-policy",
  "terms-and-conditions",
  "return-and-refund-policy",
  "shipping-and-cancellation-policy",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const shop = await frontendApi.getShopPage();
  // A product can sit in several categories, so dedupe by slug.
  const productSlugs = new Set(
    (shop ?? []).flatMap((section) =>
      section.products.map((product) => product.slug),
    ),
  );

  return [
    ...STATIC_PATHS.map((path) => ({ url: `${absoluteBaseUrl}${path}` })),
    ...[...productSlugs].map((slug) => ({
      url: `${absoluteBaseUrl}shop/${encodeURIComponent(slug)}`,
    })),
  ];
}
