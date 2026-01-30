import type { Metadata } from "next";
import { HomeContent } from "./HomeContent";

export const metadata: Metadata = {
  title: "Cool Service | Professional Bilingual Service",
  description: "Professional bilingual service platform. Explore our services and get in touch.",
};

export default function HomePage() {
  return <HomeContent />;
}
