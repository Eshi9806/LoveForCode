import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Pixelify_Sans,
  Plus_Jakarta_Sans,
  Press_Start_2P,
  Titan_One,
} from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { SmoothScroll } from "@/components/SmoothScroll";
import { PageLoader } from "@/components/PageLoader";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const titan = Titan_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-titan",
  display: "swap",
});

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-pixel-body",
  display: "swap",
});

const pressStart = Press_Start_2P({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pixel",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Love For Code 2.0 // Zero Hour",
  description:
    "Love For Code 2.0 — Zero Hour. The second edition of the flagship hackathon by Web & Coding Club, NIT Patna. 36 hours, 6 tracks, ₹17,000 prize pool. 12–14 February 2027.",
  keywords: [
    "Love For Code",
    "Zero Hour",
    "hackathon",
    "NIT Patna",
    "Web and Coding Club",
    "2027",
  ],
  openGraph: {
    title: "Love For Code 2.0 // Zero Hour",
    description:
      "Think. Build. Innovate. 36 hours, 6 tracks and a ₹17,000 prize pool at NIT Patna. 12–14 February 2027.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0305",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${jakarta.variable} ${titan.variable} ${pixelify.variable} ${pressStart.variable}`}
    >
      <body>
        <PageLoader />
        <SmoothScroll />
        <Nav />
        {children}
        <div className="grain-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
