import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { ClickTracker } from "@/components/ClickTracker";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Salil Rajkarnikar | Websites for cafés, bars, shops and studios",
  description:
    "Web developer in Kathmandu building fast, easy-to-update websites for cafés, bars, shops and studios, for international clients.",
  openGraph: {
    title: "Salil Rajkarnikar | Websites with flavour",
    description: "Websites that look as good as your place feels. Fast, easy to find and simple to update yourself.",
    type: "website",
    url: siteUrl,
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  // Google Search Console ownership. Keep this, or verification can lapse.
  verification: { google: "HQ1N5gQR5vXwcN96kGXWU-P1W_cyNHIoc3Uq6Xq6cds" },
};

export const viewport: Viewport = { themeColor: "#FAF6F1", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        {children}
        <ClickTracker />
        {/* Umami Cloud analytics. Switched off with NEXT_PUBLIC_ANALYTICS=off (set in .env.local). */}
        {process.env.NEXT_PUBLIC_ANALYTICS !== "off" && (
          <Script
            src="https://cloud.umami.is/script.js"
            data-website-id="8711fc68-21b4-42bf-bd45-c9003205e81d"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
