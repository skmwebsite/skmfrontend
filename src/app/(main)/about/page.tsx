import React from "react";
import HeroSection from "./_components/Hero";
import SecondSection from "./_components/SecondSection";
import { metaTagsApi } from "@/src/api/meta-tags";
import { Metadata } from "next";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const metaTagDTO = await metaTagsApi.getAboutUsTags();

  const seo = metaTagDTO;

  return {
    title: seo?.meta_title || "About Us | Shree Kakaji Masale",
    description:
      seo?.meta_description ||
      "Learn the story of Shree Kakaji Masale, a Nashik-based brand crafting authentic, naturally ground Indian spices and masalas.",
    alternates: {
      canonical: `/about`,
    },
    keywords: seo?.meta_keywords,
  };
}
const page = () => {
  return (
    <div className="~pt-[1rem]/[1.5rem] ~px-[0.75rem]/[1.5rem]  2xl:~px-[-10.75rem]/[15rem]">
      <HeroSection />
      <SecondSection />
    </div>
  );
};

export default page;
