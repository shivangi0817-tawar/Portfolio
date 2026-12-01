import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import SmoothScroll from "@/components/ScrollProvider";
import { SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-site-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-site-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Shivangi Tawar | Cybersecurity Engineer & AI/IoT Researcher",
  description:
    "Portfolio of Shivangi Tawar — Cybersecurity B.E. student at Chitkara University, Indian patent co-inventor, AI/IoT researcher from Punjab, India.",
  keywords: [
    "Shivangi Tawar",
    "cybersecurity portfolio",
    "AI IoT researcher India",
    "UlcerSense",
    "SustainaSphere",
    "Chitkara University",
    "Indian patent",
    "machine learning security",
    "SOC analyst intern India",
  ],
  authors: [{ name: SITE.fullName }],
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Shivangi Tawar | Cybersecurity Engineer & AI/IoT Researcher",
    description:
      "Building security-first systems at the intersection of cybersecurity, AI and IoT. A filed Indian patent, two accepted conference papers with one under review, multiple competition wins, CGPA 9.34.",
    type: "website",
    locale: "en_IN",
    siteName: SITE.fullName,
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivangi Tawar | Cybersecurity Engineer & AI/IoT Researcher",
    description:
      "Building security-first systems at the intersection of cybersecurity, AI and IoT.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${cormorant.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}