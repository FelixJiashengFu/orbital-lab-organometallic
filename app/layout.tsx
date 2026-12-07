import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { NativeLinkBridge, ServiceWorkerRegister } from "./components/ServiceWorkerRegister";

// Geist (SIL OFL 1.1) is vendored in app/fonts so builds work fully offline
// (GitHub Pages, Tauri desktop, Android) with no Google Fonts fetch.
const sans = localFont({
  src: "./fonts/Geist-Variable.woff2",
  variable: "--sans",
  weight: "100 900",
  display: "swap",
});
const mono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  variable: "--mono",
  weight: "100 900",
  display: "swap",
});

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
    "Explore 20 landmark organometallic complexes in true 3D, animate elementary mechanisms and catalytic cycles, simulate Dewar–Chatt–Duncanson backbonding & IR spectroscopy, and master 18-electron counting in an interactive bilingual lab.",
  manifest: `${basePath}/manifest.webmanifest`,
  applicationName: "Orbital Lab",
  appleWebApp: {
    capable: true,
    title: "Orbital Lab",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      { url: `${basePath}/favicon.svg`, type: "image/svg+xml" },
      { url: `${basePath}/icon-192.png`, sizes: "192x192", type: "image/png" },
    ],
    shortcut: `${basePath}/favicon.svg`,
    apple: `${basePath}/apple-touch-icon.png`,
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
      <body className={`${sans.variable} ${mono.variable}`}>
        {children}
        <ServiceWorkerRegister />
        <NativeLinkBridge />
      </body>
    </html>
  );
}
