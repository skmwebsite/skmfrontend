"use client";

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
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F5EE] px-[1rem] text-center">
      <h1 className="font-medium tracking-[-0.05em] ~text-[1.5rem]/[3rem] text-black">
        Something went wrong
      </h1>
      <p className="~text-[0.875rem]/[1.125rem] pb-[1.5rem] pt-[0.5rem] tracking-[-0.05em] text-[#1A1A1ABF]">
        Please try again.
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-full bg-main text-white px-[1.5rem] py-[0.625rem] ~text-[0.75rem]/[1rem] font-medium"
      >
        Try again
      </button>
    </div>
  );
};

export default Error;
