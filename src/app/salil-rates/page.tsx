import type { Metadata } from "next";
import { PricingSheet } from "@/components/PricingSheet";

// Hidden page: no links to it, kept out of search results, left out of the sitemap and robots.txt.
export const metadata: Metadata = {
  title: "Pricing | Salil Rajkarnikar",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: null },
  openGraph: { url: undefined },
};

export default function Page() {
  return <PricingSheet />;
}
