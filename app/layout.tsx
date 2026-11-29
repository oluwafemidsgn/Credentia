import type { Metadata } from "next";
import { Inter, Faculty_Glyphic } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import CookieConsent from "./components/CookieConsent";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const facultyGlyphic = Faculty_Glyphic({
  variable: "--font-faculty-glyphic",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Credentia: Every document for every step of life",
  description:
    "The document directory for Lagos. Find exactly which documents you need for any life milestone. Completely free.",
  metadataBase: new URL("https://credentia.site"),
  openGraph: {
    title: "Credentia: Every document for every step of life",
    description:
      "The document directory for Lagos. Find exactly which documents you need for any life milestone. Completely free.",
    url: "https://credentia.site",
    siteName: "Credentia",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Credentia: Every document for every step of life",
    description:
      "The document directory for Lagos. Find exactly which documents you need for any life milestone. Completely free.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${facultyGlyphic.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>
        {children}
        <Analytics />
        {/* Microsoft Clarity loads only after cookie consent (see CookieConsent). */}
        <CookieConsent />
      </body>
    </html>
  );
}
