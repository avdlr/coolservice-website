import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Maintenance Plans | Cool Service",
  description: "Maintenance plans and ongoing support.",
};

export default function MaintenanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
