import type { Metadata } from "next";
import "./globals.css";
import { AmbientSound } from "@/components/ambient-sound";
import { CustomCursor } from "@/components/custom-cursor";
import { Navigation } from "@/components/navigation";
import { PageTransition } from "@/components/page-transition";
import { Preloader } from "@/components/preloader";

export const metadata: Metadata = {
  title: "The Breaking Culture | Premium Video Editing Agency",
  description: "A futuristic video editing studio for creators, brands, startups, and agencies that turns content into culture.",
  keywords: ["video editing", "motion graphics", "AI video", "animated explainers", "social media strategy"],
  openGraph: {
    title: "The Breaking Culture",
    description: "We Don’t Edit Videos. We Break Culture.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-culture-black font-sans antialiased">
        <Preloader />
        <CustomCursor />
        <div className="noise" />
        <Navigation />
        <PageTransition>{children}</PageTransition>
        <AmbientSound />
      </body>
    </html>
  );
}
