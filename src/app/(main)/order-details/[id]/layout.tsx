import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Details | Shree Kakaji Masale",
  robots: { index: false, follow: false },
};

export default function OrderDetailsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
