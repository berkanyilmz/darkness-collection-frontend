import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/store/providers";
import { bodoni, manrope } from "@/utils/theme/Typography";

export const metadata: Metadata = {
  title: "DARKNESS COLLECTION — Haute Leather Atelier",
  description:
    "Kadını tamamlayan silüetler. Kusursuz bir karanlık ve cüretkâr heykelsi zarafet.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      dir="ltr"
      suppressHydrationWarning
      className={`${bodoni.variable} ${manrope.variable} h-full antialiased`}
    >
      <body dir="ltr" suppressHydrationWarning className="min-h-full flex flex-col">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
