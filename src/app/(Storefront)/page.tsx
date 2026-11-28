import type { Metadata } from "next";
import HomeView from "@/features/home/components/HomeView";

export const metadata: Metadata = {
  title: "DARKNESS COLLECTION — Haute Leather Atelier",
  description:
    "Kadını tamamlayan silüetler. Kusursuz bir karanlık ve cüretkâr heykelsi zarafet.",
};

export default function HomePage() {
  return <HomeView />;
}
