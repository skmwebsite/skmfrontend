import React, { Suspense } from "react";
import HeroSection from "../_components/HeroSection";
import PopularSection from "../_components/PopularSection";
import CollectionSection from "../_components/CollectionSection";
import DiscoverSection from "../_components/DiscoverSection";
import Testimonials from "../_components/Testimonials";
import ReelsSection from "../_components/ReelsSection";
import { frontendApi } from "@/src/api/api";
import { THome } from "@/src/api/type";
import { Metadata } from "next";
import JsonLd from "@/src/components/JsonLd";
import { absoluteBaseUrl } from "@/src/utils/BaseUrl";
import { facebookUrl, instagramProfileUrl } from "@/src/utils/socialLinks";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export const revalidate = 60;

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Shree Kakaji Masale",
  url: absoluteBaseUrl,
  logo: `${absoluteBaseUrl}images/shree-kakaji-logo.png`,
  sameAs: [instagramProfileUrl, facebookUrl],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: "shreekakajimasalensk@gmail.com",
    telephone: "+91-9096551111",
    areaServed: "IN",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Shree Kakaji Masale",
  url: absoluteBaseUrl,
};

const getHomePageApi = async (): Promise<THome | null> =>
  await frontendApi.getHomePage();

const page = async () => {
  const homePage = await getHomePageApi();
  const popularProduct = homePage?.popular_products ?? [];
  const categories = homePage?.categories ?? [];
  return (
    <div className="~pt-[1rem]/[1.5rem] ~px-[0.75rem]/[1.5rem]  2xl:~px-[-10.75rem]/[15rem]">
      <JsonLd data={organizationJsonLd} />
      <JsonLd data={websiteJsonLd} />
      <HeroSection />
      <PopularSection popularProduct={popularProduct} />
      <CollectionSection categories={categories} />

      <DiscoverSection />
      <Testimonials />
      <Suspense
        fallback={
          <div className="~pt-[1.5625rem]/[5rem]">
            <div className="~h-[16rem]/[28rem] animate-pulse rounded-[1rem] bg-[#F8F5EE]" />
          </div>
        }
      >
        <ReelsSection />
      </Suspense>
    </div>
  );
};

export default page;
