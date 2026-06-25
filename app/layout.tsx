import type { Metadata } from "next";
import { Barlow_Condensed, DM_Sans, Space_Grotesk } from "next/font/google";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
});

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
});

const stat = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-stat",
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
    <html lang="en" className={`${display.variable} ${body.variable} ${stat.variable} scroll-smooth`}>
      <body className="bg-soil font-sans text-mist antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
