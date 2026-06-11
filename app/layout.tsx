import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bharat Smart PPE — Next-Gen Personnel Protective Equipment",
  description:
    "Indigenous AI/ML-driven Smart PPE system featuring Advanced Goggles, Smart Ballistic Helmet, Smart Ballistic Vest, Smart Advanced Boots & Wrist Display Unit. Under review at IDEX.",
  keywords: [
    "Bharat Smart PPE",
    "defence technology",
    "smart helmet",
    "ballistic vest",
    "IDEX",
    "Indian defence",
    "AI ML defence",
    "personnel protective equipment",
  ],
  openGraph: {
    title: "Bharat Smart PPE — Next-Gen Personnel Protective Equipment",
    description:
      "Indigenous AI/ML-driven Smart PPE system for modern warfare. Under review at IDEX.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
