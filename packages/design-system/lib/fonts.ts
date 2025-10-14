import { IBM_Plex_Mono, Inter, Manrope } from "next/font/google";

import { cn } from "./utils";

// UI / body font
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

// Headings / titles
const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
});

// Code / data / numbers
const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const fonts = cn(
  inter.variable,
  manrope.variable,
  ibmPlexMono.variable,
  "touch-manipulation font-sans antialiased"
);
