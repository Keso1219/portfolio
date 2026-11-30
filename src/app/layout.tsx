import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollDepthTracker } from "@/components/ScrollDepthTracker";
import { GlobalCursorSpotlight } from "@/components/motion/GlobalCursorSpotlight";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kevinsorani.se"),
  title: {
    default: "Kevin Sorani | Teaching humans what to actually do with AI",
    template: "%s | Kevin Sorani",
  },
  description:
    "Hands-on AI workshops, custom workflows, and background AI agents for small Swedish teams. Built inside or alongside the tools you already pay for.",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Kevin Sorani | Teaching humans what to actually do with AI",
    description:
      "Hands-on AI workshops and custom workflow builds for small Swedish teams. +20% brokerage revenue, 6 hrs/day saved in ops, 130,000 SEK/yr CRM replaced.",
    type: "website",
    url: "https://www.kevinsorani.se",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-serif antialiased bg-paper text-ink bg-workshop-grid min-h-screen flex flex-col selection:bg-[#161618] selection:text-[#F4F0EA]">
        <GlobalCursorSpotlight radius={420} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <ScrollDepthTracker />
        <Analytics />
      </body>
    </html>
  );
}
