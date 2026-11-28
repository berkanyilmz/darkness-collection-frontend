import type { Metadata } from "next";
import Box from "@mui/material/Box";

export const metadata: Metadata = {
  title: "DARKNESS COLLECTION — Haute Leather Atelier",
  description:
    "Kadını tamamlayan silüetler. Kusursuz bir karanlık ve cüretkâr heykelsi zarafet.",
};

export default function HomePage() {
  return <Box sx={{ minHeight: "calc(100vh - 112px)" }} />;
}
