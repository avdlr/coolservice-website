import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Cool Service",
  description: "Learn about Cool Service and our team.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
