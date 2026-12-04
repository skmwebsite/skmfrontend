import React from "react";
import HeroSection from "./_components/Hero";
import { metaTagsApi } from "@/src/api/meta-tags";
import { Metadata } from "next";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const metaTagDTO = await metaTagsApi.getContactUsTags();

  const seo = metaTagDTO;

  return {
    title: seo?.meta_title || "Contact Us | Shree Kakaji Masale",
    description:
      seo?.meta_description ||
      "Get in touch with Shree Kakaji Masale for orders, bulk enquiries and support. We are happy to help with your questions.",
    alternates: {
      canonical: `/contact-us`,
    },
    keywords: seo?.meta_keywords,
  };
}
const page = () => {
  return (
    <div className="~pt-[1rem]/[1.5rem] ~px-[0.75rem]/[1.5rem]  2xl:~px-[-10.75rem]/[15rem]">
      <HeroSection />
    </div>
  );
};

export default page;
