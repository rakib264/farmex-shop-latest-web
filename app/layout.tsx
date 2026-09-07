import type { Metadata } from "next";
import {
  Barlow_Condensed,
  DM_Sans,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import "./globals.css";

/**
 * Font sources are exposed as `--ff-*` and consumed by the `--font-*` design
 * tokens in globals.css, so typography stays part of the theme layer.
 */
const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--ff-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--ff-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--ff-mono",
  display: "swap",
});

const stat = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--ff-stat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Farmex Shop | Navigating The Future Of Urban Farming",
  description:
    "Farmex Shop transforms idle Dhaka rooftops into a decentralized network of AI-powered, chemical-free sky farms.",
  metadataBase: new URL("https://www.farmexshop.com"),
  openGraph: {
    title: "Farmex Shop",
    description: "Bangladesh's first hyper-local, data-driven urban agriculture platform.",
    url: "https://www.farmexshop.com",
    siteName: "Farmex Shop",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} ${stat.variable} scroll-smooth`}
    >
      <body className="bg-background font-sans text-foreground antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
