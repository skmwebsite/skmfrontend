"use client";

import Link from "next/link";
import { useEffect } from "react";

const Error = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="~pt-[1rem]/[1.5rem] ~px-[0.75rem]/[1.5rem] 2xl:~px-[-10.75rem]/[15rem]">
      <div className="min-h-[70svh] rounded-[1rem] flex flex-col items-center justify-center bg-[#F8F5EE] ~px-[1rem]/[2rem] text-center">
        <h1 className="font-medium leading-[110%] tracking-[-0.05em] ~text-[1.5rem]/[3rem] text-black">
          Something went wrong
        </h1>
        <p className="~text-[0.875rem]/[1.125rem] ~pb-[0.75rem]/[1.875rem] ~pt-[0.5rem]/[0.6875rem] tracking-[-0.05em] text-[#1A1A1ABF] leading-[110%]">
          We couldn&apos;t load this page. Please try again.
        </p>
        <div className="flex flex-wrap justify-center gap-[0.75rem]">
          <button
            type="button"
            onClick={reset}
            className="rounded-full bg-main text-white ~px-[1rem]/[1.5rem] py-[0.625rem] ~text-[0.75rem]/[1rem] font-medium"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-full bg-white text-black ~px-[1rem]/[1.5rem] py-[0.625rem] ~text-[0.75rem]/[1rem] font-medium"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Error;
