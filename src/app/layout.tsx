import type { Metadata } from "next";
// import { Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";
import Navbar from "./Components/Navbar";
import Marquee from "./Components/Marquee";
import Footer from "./Components/Footer";
import { Providers } from "./Components/Providers";
import {
  ScrollProgressBar,
  StickyHeaderWrapper,
} from "./Components/MotionPrimitives";

import { Noto_Sans_Bengali } from "next/font/google";

const notoSansBengali = Noto_Sans_Bengali({
  variable: "--font-noto-sans-bengali",
  subsets: ["latin", "bengali"],
});

export const metadata: Metadata = {
  title: "Bangla News 24 | সর্বশেষ বাংলা সংবাদ",
  description: "সর্বশেষ দেশ-বিদেশের সংবাদ, রাজনীতি, খেলাধুলা ও বিনোদন",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn" data-theme="light"
      className={`${notoSansBengali.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          <ScrollProgressBar />
          {/* Sticky header: Navbar + Marquee ticker move together */}
          <StickyHeaderWrapper>
            <Navbar/>
            <Marquee/>
          </StickyHeaderWrapper>
          <main className="flex-1">
            {children}
          </main>
          <Footer/>
        </Providers>
      </body>
    </html>
  );
}