import "./globals.css";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieNotice } from "@/components/CookieNotice";
import { JsonLd } from "@/components/JsonLd";
import { canonicalSiteUrl, lodgingJsonLd } from "@/data/site";
import { AnalyticsGate } from "@/components/AnalyticsGate";

const bodyFont = localFont({
  src: [
    { path: "./fonts/barlow-400-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/barlow-500-latin.woff2", weight: "500", style: "normal" },
    { path: "./fonts/barlow-600-latin.woff2", weight: "600", style: "normal" },
    { path: "./fonts/barlow-700-latin.woff2", weight: "700", style: "normal" },
    { path: "./fonts/barlow-800-latin.woff2", weight: "800", style: "normal" },
    { path: "./fonts/barlow-900-latin.woff2", weight: "900", style: "normal" }
  ],
  variable: "--font-body",
  display: "swap"
});

const displayFont = localFont({
  src: "./fonts/newsreader-variable-latin.woff2",
  weight: "200 800",
  variable: "--font-display",
  display: "swap"
});

export const metadata = {
  metadataBase: new URL(canonicalSiteUrl()),
  title: {
    default: "Alpine Lodge | Davis WV Basecamp Lodging",
    template: "%s | Alpine Lodge"
  },
  description:
    "Davis, WV rooms from $99 on select dates near Blackwater Falls, Canaan Valley, Timberline Mountain, White Grass, Thomas, hiking, skiing, food, and music.",
  openGraph: {
    title: "Alpine Lodge | Davis, WV Basecamp Lodging",
    description:
      "Book the Davis room, then spend the trip outside near waterfalls, trails, skiing, food, and music.",
    url: canonicalSiteUrl(),
    siteName: "Alpine Lodge",
    images: [
      {
        url: "/images/alpine-lodge-property.jpeg",
        width: 1440,
        height: 1080,
        alt: "Mountain landscape near Alpine Lodge in Davis, West Virginia"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Alpine Lodge | Davis, WV Basecamp Lodging",
    description:
      "Rooms from $99 on select dates near Blackwater Falls, Canaan Valley, Timberline Mountain, White Grass, and Thomas.",
    images: ["/images/alpine-lodge-property.jpeg"]
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <JsonLd data={lodgingJsonLd()} />
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <CookieNotice />
        <AnalyticsGate />
      </body>
    </html>
  );
}
