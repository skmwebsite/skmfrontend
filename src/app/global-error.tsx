"use client";

import "./globals.css";
import { useEffect } from "react";

const GlobalError = ({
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
    <html lang="en">
      <body className="font-sans antialiased">
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F5EE] px-[1rem] text-center">
          <h1 className="font-medium tracking-[-0.05em] text-[2rem] text-black">
            Something went wrong
          </h1>
          <p className="pb-[1.5rem] pt-[0.5rem] text-[#1A1A1ABF]">
            Please try again.
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-full bg-main text-white px-[1.5rem] py-[0.625rem] font-medium"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
};

export default GlobalError;
