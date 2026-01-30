import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Cool Service",
  description: "Get in touch with Cool Service.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
