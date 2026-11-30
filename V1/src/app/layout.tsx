import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Louis Georget — Financial Data Scientist & AI Builder",
  description:
    "Portfolio of Louis Georget — Master 1 CCA Apprentice, Financial Data Scientist & AI Builder at Natixis CIB.",
  other: {
    google: "notranslate",
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F6F2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      translate="no"
      className={`${newsreader.variable} ${geistSans.variable} ${geistMono.variable} scroll-smooth notranslate`}
    >
      <body className="min-h-screen bg-[#F7F6F2] text-[#111318] font-sans antialiased selection:bg-[#0F2544] selection:text-[#F7F6F2]">
        {children}
      </body>
    </html>
  );
}
