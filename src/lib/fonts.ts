import { IBM_Plex_Sans_Arabic, Inter_Tight, JetBrains_Mono } from "next/font/google";

export const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const fontClassName = `${interTight.variable} ${jetbrains.variable} ${plexArabic.variable} h-full antialiased`;
