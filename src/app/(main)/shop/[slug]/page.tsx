import React, { cache } from "react";
import Hero from "./_components/Hero";
import { frontendApi } from "@/src/api/api";
import SecondSection from "./_components/SecondSection";
import { TProduct, TShopInner } from "@/src/api/type";
import { Metadata } from "next";
import { metaTagsApi } from "@/src/api/meta-tags";
import { notFound } from "next/navigation";
import JsonLd from "@/src/components/JsonLd";
import { absoluteBaseUrl } from "@/src/utils/BaseUrl";

export const revalidate = 60;

export const generateStaticParams = async () => [];

const brandName = "Shree Kakaji Masale";

const getShopInnerPageApi = cache(
  async (slug: string): Promise<TShopInner | null> =>
    frontendApi.getShopInnerPage(slug),
);

const toPlainText = (html?: string) =>
  (html ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const getProductImages = (product: TProduct) => {
  const images = [product.thumbnail_image, ...(product.images ?? [])].filter(
    Boolean,
  );
  return [...new Set(images.map((url) => new URL(url, absoluteBaseUrl).href))];
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const slug = (await params).slug;
  const [seo, response] = await Promise.all([
    metaTagsApi.getShopInnerPageTags(slug),
    getShopInnerPageApi(slug),
  ]);
  const product = response?.product_details;

  const title = seo?.meta_title || product?.name;
  const description =
    seo?.meta_description || toPlainText(product?.description).slice(0, 200);
  if (!title) return {};

  const images = product ? getProductImages(product).slice(0, 1) : [];

  return {
    title,
    description,
    alternates: {
      canonical: `/shop/${slug}`,
    },
    keywords: seo?.meta_keywords,
    openGraph: {
      type: "website",
      siteName: brandName,
      title,
      description,
      url: `/shop/${slug}`,
      images: images.map((url) => ({ url, alt: product?.name })),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const slug = (await params).slug;
  const response = await getShopInnerPageApi(slug);
  const product_details = response?.product_details;
  const popular_products = response?.popular_products;

  if (!product_details) notFound();

  const productUrl = `${absoluteBaseUrl}shop/${encodeURIComponent(slug)}`;
  const prices = product_details.variants
    .map((variant) => variant.price)
    .filter((price) => typeof price === "number" && price > 0);
  const lowPrice = prices.length ? Math.min(...prices) : undefined;
  const highPrice = prices.length ? Math.max(...prices) : undefined;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product_details.name,
    image: getProductImages(product_details),
    description: toPlainText(product_details.description) || undefined,
    category: product_details.category_name,
    brand: { "@type": "Brand", name: brandName },
    url: productUrl,
    offers:
      lowPrice === undefined
        ? undefined
        : {
            "@type": "AggregateOffer",
            priceCurrency: "INR",
            lowPrice,
            highPrice,
            offerCount: prices.length,
            availability: "https://schema.org/InStock",
            url: productUrl,
          },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: "Home", url: absoluteBaseUrl },
      { name: "Shop", url: `${absoluteBaseUrl}shop` },
      { name: product_details.name, url: productUrl },
    ].map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };

  return (
    <div className="~pt-[4rem]/[8rem] ">
      <JsonLd data={productJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <Hero product_details={product_details} />{" "}
      <SecondSection popular_products={popular_products ?? []} />
    </div>
  );
};

export default page;
