import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Cool Service",
  description: "Our services for residential and commercial clients.",
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
