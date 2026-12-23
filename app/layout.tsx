import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./learning.css";
import "./ai.css";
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
    "Study 40 organometallic complexes in 3D through 54 bilingual lessons, six chemistry experiments, nine AI labs and 138 practice questions. Train models locally with tmQM.",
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
      "Explore 40 complexes, 54 chemistry lessons and 138 questions. Train a neural network on tmQM in your browser, then test its predictions on a new metal.",
    url: "https://felixjiashengfu.github.io/orbital-lab-organometallic/",
    siteName: "Orbital Lab",
    images: [{ url: "og-v23.png", width: 1440, height: 746 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Orbital Lab — Interactive Organometallic Chemistry",
    description:
      "Explore organometallic chemistry in 3D and try nine AI labs. Train and test models in your browser.",
    images: ["og-v23.png"],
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
