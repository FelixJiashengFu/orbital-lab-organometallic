import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
const sans = Geist({ variable: "--sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--mono", subsets: ["latin"] });
export const metadata: Metadata = {
  metadataBase: new URL(
    "https://uugyfgyb.github.io/orbital-lab-organometallic/",
  ),
  title: "Orbital Lab — Interactive Organometallic Chemistry",
  description:
    "Explore classic organometallic complexes, mechanisms and electron counting in an interactive bilingual 3D lab.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Orbital Lab",
    description: "See the bonds. Understand the change.",
    images: [{ url: "og-v2.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Orbital Lab",
    description: "Interactive Organometallic Chemistry",
    images: ["og-v2.png"],
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${sans.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
