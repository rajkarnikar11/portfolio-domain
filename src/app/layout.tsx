import type { Metadata, Viewport } from "next";
import "./globals.css";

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
};

export const viewport: Viewport = { themeColor: "#FAF6F1", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
