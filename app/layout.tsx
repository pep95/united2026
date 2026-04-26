import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  metadataBase: new URL("https://united2026.net"),
  title: {
    default: "United 2026 — FIFA World Cup 2026 Guide",
    template: "%s | United 2026",
  },
  description:
    "Your complete guide to FIFA World Cup 2026. Groups, schedule, stadiums, and travel tips for USA, Canada & Mexico.",
  keywords: ["FIFA World Cup 2026", "World Cup schedule", "World Cup groups", "World Cup stadiums", "USA Canada Mexico 2026"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://united2026.net",
    siteName: "United 2026",
    title: "United 2026 — FIFA World Cup 2026 Guide",
    description: "Your complete guide to FIFA World Cup 2026. Groups, schedule, stadiums, and travel tips.",
  },
  twitter: {
    card: "summary_large_image",
    title: "United 2026 — FIFA World Cup 2026",
    description: "Your complete guide to FIFA World Cup 2026.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <head>
        {process.env.NEXT_PUBLIC_ADSENSE_ID && (
          <Script
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_ID}`}
            strategy="afterInteractive"
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="min-h-full flex flex-col bg-gray-50 font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
