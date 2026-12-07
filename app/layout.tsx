import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const sans = Geist({ variable: "--sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--mono", subsets: ["latin"] });

const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? "/orbital-lab-organometallic" : "";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10231e",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://felixjiashengfu.github.io/orbital-lab-organometallic/",
  ),
  title: "Orbital Lab — Interactive Organometallic Chemistry",
  description:
    "Explore 16 landmark organometallic complexes in true 3D, animate elementary mechanisms and catalytic cycles, simulate Dewar–Chatt–Duncanson backbonding & IR spectroscopy, and master 18-electron counting in an interactive bilingual lab.",
  icons: {
    icon: `${basePath}/favicon.svg`,
    shortcut: `${basePath}/favicon.svg`,
  },
  openGraph: {
    title: "Orbital Lab — Interactive Organometallic Chemistry",
    description:
      "See the bonds. Understand the change. True 3D organometallic complexes, reaction animations, catalytic cycles, IR backbonding simulator & 18e⁻ sandbox.",
    url: "https://felixjiashengfu.github.io/orbital-lab-organometallic/",
    siteName: "Orbital Lab",
    images: [{ url: "og-v2.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Orbital Lab — Interactive Organometallic Chemistry",
    description:
      "Interactive bilingual 3D organometallic chemistry studio: complexes, mechanisms, catalytic cycles, orbitals & 18-electron counting.",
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
      <body className={`${sans.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
