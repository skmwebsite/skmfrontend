import { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Privacy Policy | Shree Kakaji Masale",
  description:
    "How Shree Kakaji Masale collects, uses and protects your personal data, in line with the Digital Personal Data Protection Act, 2023.",
  alternates: {
    canonical: "/privacy-and-policy",
  },
};

const PrivacyPolicyPage = () => {
  return (
    <div className="~pt-[1rem]/[1.5rem] ~px-[0.75rem]/[1.5rem]  2xl:~px-[-10.75rem]/[15rem]">
      <div className=" w-full  overflow-hidden rounded-[1rem] justify-center flex items-center bg-[#F8F5EE] ~h-[22.9375rem]/[25.0625rem] relative">
        <div className=" ~px-[0.84375rem]/[4rem] justify-center flex relative  flex-col items-center  z-50">
          <div className="~pt-[1.75rem]/[1rem]">
            <h1 className=" font-medium leading-[110%] text-center tracking-[-0.05em] bg-gradient-to-b bg-clip-text text-transparent  from-[#000000] to-[#66666697]  ~text-[1.5rem]/[4rem]">
              Privacy Policy
            </h1>

            <p className="~text-[0.875rem]/[1.125rem] ~pt-[0.5rem]/[2.3125rem] text-center md:font-medium tracking-[-0.05em] text-[#1A1A1ABF] leading-[110%]">
              (Digital Personal Data Protection Act, 2023 Compliant)
              <br />
              Last Updated: March 2026
            </p>
          </div>
        </div>
      </div>
      <div className="~py-[1.875rem]/[5rem] ~space-y-[1.5rem]/[2rem]">
        <section>
          <h2 className="~text-[1.25rem]/[1.75rem] font-medium tracking-[-0.03em] leading-[120%] text-black mb-4">
            1. Introduction
          </h2>
          <p className="~text-[0.875rem]/[1rem] tracking-[-0.03em] text-[#0000008F] leading-[160%]">
            This Privacy Policy describes how the Company collects, processes,
            stores and protects Personal Data in compliance with applicable
            Indian law.
          </p>
        </section>

        <section>
          <h2 className="~text-[1.25rem]/[1.75rem] font-medium tracking-[-0.03em] leading-[120%] text-black mb-4">
            2. Data Collected
          </h2>
          <p className="~text-[0.875rem]/[1rem] tracking-[-0.03em] text-[#0000008F] leading-[160%]">
            The Company may collect Personal Data including name, contact
            number, email address, billing and shipping address, order details,
            transaction references, IP address and device information necessary
            for order fulfilment and Website security.
          </p>
        </section>

        <section>
          <h2 className="~text-[1.25rem]/[1.75rem] font-medium tracking-[-0.03em] leading-[120%] text-black mb-4">
            3. Purpose of Processing
          </h2>
          <p className="~text-[0.875rem]/[1rem] tracking-[-0.03em] text-[#0000008F] leading-[160%]">
            Personal Data is processed for order fulfilment, customer support,
            fraud prevention, regulatory compliance and marketing communications
            (with consent).
          </p>
        </section>

        <section>
          <h2 className="~text-[1.25rem]/[1.75rem] font-medium tracking-[-0.03em] leading-[120%] text-black mb-4">
            4. Legal Basis
          </h2>
          <p className="~text-[0.875rem]/[1rem] tracking-[-0.03em] text-[#0000008F] leading-[160%]">
            Processing is undertaken based on consent, contractual necessity,
            and legal obligations.
          </p>
        </section>

        <section>
          <h2 className="~text-[1.25rem]/[1.75rem] font-medium tracking-[-0.03em] leading-[120%] text-black mb-4">
            5. Data Sharing
          </h2>
          <p className="~text-[0.875rem]/[1rem] tracking-[-0.03em] text-[#0000008F] leading-[160%] mb-2">
            Data may be shared with courier partners, payment gateways, IT
            service providers and authorities where legally required.
          </p>
          <p className="~text-[0.875rem]/[1rem] tracking-[-0.03em] text-[#0000008F] leading-[160%] font-medium">
            The Company does not sell Personal Data.
          </p>
        </section>

        <section>
          <h2 className="~text-[1.25rem]/[1.75rem] font-medium tracking-[-0.03em] leading-[120%] text-black mb-4">
            6. Data Retention
          </h2>
          <p className="~text-[0.875rem]/[1rem] tracking-[-0.03em] text-[#0000008F] leading-[160%]">
            Personal Data is retained only as long as necessary for legal
            compliance, taxation, dispute resolution and operational
            requirements.
          </p>
        </section>

        <section>
          <h2 className="~text-[1.25rem]/[1.75rem] font-medium tracking-[-0.03em] leading-[120%] text-black mb-4">
            7. Data Principal Rights
          </h2>
          <p className="~text-[0.875rem]/[1rem] tracking-[-0.03em] text-[#0000008F] leading-[160%]">
            Under applicable law, Users may request access, correction, erasure
            or withdrawal of consent by contacting the Company via email.
          </p>
        </section>

        <section>
          <h2 className="~text-[1.25rem]/[1.75rem] font-medium tracking-[-0.03em] leading-[120%] text-black mb-4">
            8. Security
          </h2>
          <p className="~text-[0.875rem]/[1rem] tracking-[-0.03em] text-[#0000008F] leading-[160%]">
            Reasonable technical safeguards are implemented; however, absolute
            security cannot be guaranteed.
          </p>
        </section>

        <section>
          <h2 className="~text-[1.25rem]/[1.75rem] font-medium tracking-[-0.03em] leading-[120%] text-black mb-4">
            9. Children
          </h2>
          <p className="~text-[0.875rem]/[1rem] tracking-[-0.03em] text-[#0000008F] leading-[160%]">
            Services are not intended for individuals under eighteen (18) years
            of age.
          </p>
        </section>

        <section>
          <h2 className="~text-[1.25rem]/[1.75rem] font-medium tracking-[-0.03em] leading-[120%] text-black mb-4">
            10. Grievance Redressal
          </h2>
          <div className="~text-[0.875rem]/[1rem] tracking-[-0.03em] text-[#0000008F] leading-[160%] mb-4 bg-[#F9FAFB] p-4 rounded-lg">
            <p className="mb-2">
              <span className="font-medium">Grievance Officer:</span> Rushab
              Babariya
            </p>
            <p className="mb-2">
              <span className="font-medium">Address:</span> Om Plaza, Shop No 2,
              Trimurti Chowk, Trimurti-Kamatwade Rd, Nashik, Maharashtra 422008
            </p>
            <p className="mb-2">
              <span className="font-medium">Phone:</span>{" "}
              <span className="">
                {" "}
                <Link
                  href={"tel:+917277331111"}
                  target="_blank"
                  className="text-main font-medium hover:underline"
                >
                  +91 7277331111
                </Link>
              </span>
            </p>

            <p className="mb-2">
              <span className="font-medium">Email:</span>{" "}
              <span className="">
                {" "}
                <Link
                  href={"mailto:shreekakajimasalensk@gmail.com"}
                  target="_blank"
                  className="text-main font-medium hover:underline"
                >
                  shreekakajimasalensk@gmail.com
                </Link>
              </span>
            </p>
            <p>
              Complaints will be acknowledged within forty-eight (48) hours and
              addressed within reasonable time in accordance with applicable
              law.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
