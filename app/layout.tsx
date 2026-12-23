import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./learning.css";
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
    "Explore 40 complexes in 3D, 54 bilingual lessons, six model experiments and 84 practice questions on organometallic bonding, spectroscopy, electron counting and catalysis.",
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
      "54 bilingual lessons link 40 structures to orbital symmetry, magnetic moments, spectra and catalysis. Explore six interactive models and 84 practice questions.",
    url: "https://felixjiashengfu.github.io/orbital-lab-organometallic/",
    siteName: "Orbital Lab",
    images: [{ url: "og-v22.png", width: 1440, height: 746 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Orbital Lab — Interactive Organometallic Chemistry",
    description:
      "Interactive bilingual 3D organometallic chemistry studio: complexes, mechanisms, catalytic cycles, orbitals & 18-electron counting.",
    images: ["og-v22.png"],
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
