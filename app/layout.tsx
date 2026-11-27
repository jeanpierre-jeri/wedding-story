import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { wedding } from "@/content/wedding";
import "./globals.css";

const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant.woff2", style: "normal", weight: "400 600" },
    { path: "./fonts/cormorant-italic.woff2", style: "italic", weight: "400 600" },
  ],
  variable: "--type-cormorant",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const manrope = localFont({
  src: "./fonts/manrope.woff2",
  weight: "400 700",
  variable: "--type-manrope",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  title: wedding.title,
  description: wedding.description,
  applicationName: "Ever After",
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ever After",
    title: wedding.title,
    description: wedding.description,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: wedding.title,
    description: wedding.description,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
