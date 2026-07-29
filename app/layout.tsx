import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://justhamade.github.io/ai-ready-sdlc-assessment";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "AI-Ready SDLC Maturity Assessment",
  description:
    "Assess the engineering capabilities that determine how much AI agent autonomy your organization can safely support.",
  icons: {
    icon: `${siteUrl}/favicon.png`,
    shortcut: `${siteUrl}/favicon.png`,
  },
  openGraph: {
    title: "How much AI autonomy has your engineering system earned?",
    description:
      "A practical 20-question assessment for technology leaders. Score your AI-ready SDLC maturity and find the capability constraining safe agent autonomy.",
    type: "website",
    url: siteUrl,
    images: [`${siteUrl}/og.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI-Ready SDLC Maturity Assessment",
    description:
      "Score your engineering maturity and find the capability constraining safe AI autonomy.",
    images: [`${siteUrl}/og.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
