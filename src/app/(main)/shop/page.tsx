import React, { Suspense } from "react";
import HeroSection from "./_components/Hero";
import SecondSection from "./_components/SecondSection";
import { frontendApi } from "@/src/api/api";
import { TShop } from "@/src/api/type";
import { Metadata } from "next";
import { metaTagsApi } from "@/src/api/meta-tags";

export const revalidate = 60;

const getShopPageApi = async (): Promise<TShop[] | null> =>
  await frontendApi.getShopPage();

export async function generateMetadata(): Promise<Metadata> {
  const metaTagDTO = await metaTagsApi.getShopTags();

  const seo = metaTagDTO;

  return {
    title: seo?.meta_title || "Shop Authentic Masalas and Spices | Shree Kakaji Masale",
    description:
      seo?.meta_description ||
      "Shop authentic, naturally ground masalas, spice blends and more from Shree Kakaji Masale, delivered across India.",
    alternates: {
      canonical: `/shop`,
    },
    keywords: seo?.meta_keywords,
  };
}

const page = async () => {
  const collections = await getShopPageApi();
  return (
    <div className="~pt-[1rem]/[1.5rem] ">
      <HeroSection />
      <Suspense
        fallback={
          <div className="~px-[0.75rem]/[1.5rem] ~pt-[1.5rem]/[3rem]">
            <div className="~h-[16rem]/[28rem] animate-pulse rounded-[1rem] bg-[#F8F5EE]" />
          </div>
        }
      >
        <SecondSection menuitems={collections ?? []} />
      </Suspense>
    </div>
  );
};

export default page;
