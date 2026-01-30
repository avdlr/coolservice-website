import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Commercial Services | Cool Service",
  description: "Commercial services and solutions.",
};

export default function CommercialLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
