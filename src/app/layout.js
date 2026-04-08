import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceWorkerRegistrar from "@/components/ServiceWorkerRegistrar";

// ── Optimized Font Loading ─────────────────────────────────────
// Next.js automatically self-hosts Google Fonts - no external requests!
// Using `display: 'swap'` prevents FOIT (Flash of Invisible Text)
// The `variable` option enables using the font via CSS custom property
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
});

// ── SEO Metadata ───────────────────────────────────────────────
export const metadata = {
  metadataBase: new URL("https://nexaflow.dev"),
  title: {
    default: "NexaFlow | Digital Agency – Web Design & Development",
    template: "%s | NexaFlow",
  },
  description:
    "NexaFlow is a performance-first digital agency specializing in blazing-fast web design, development, and optimization. Built with Next.js for maximum speed.",
  keywords: [
    "web design",
    "digital agency",
    "performance optimization",
    "Next.js",
    "web development",
  ],
  authors: [{ name: "NexaFlow Agency" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "NexaFlow",
    title: "NexaFlow | Digital Agency",
    description: "Performance-first digital agency",
  },
  twitter: {
    card: "summary_large_image",
    title: "NexaFlow | Digital Agency",
    description: "Performance-first digital agency",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// ── Viewport Configuration ─────────────────────────────────────
export const viewport = {
  themeColor: "#6366f1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Preconnect to origins we know we'll need */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* DNS prefetch for analytics / CDNs */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        {/* Web App Manifest for PWA */}
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="font-[family-name:var(--font-inter)] min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        {/* Register Service Worker for caching */}
        <ServiceWorkerRegistrar />
      </body>
    </html>
  );
}
