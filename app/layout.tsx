import type { Metadata } from "next";
import "./globals.css";
import { Background } from "@/components/elements/Backgournd";
import { zenKurenaido } from "@/lib/fonts";
import Script from "next/script";

export const metadata: Metadata = {
  title: "産技祭2025",
  description: "東京都立産業技術高等専門学校品川キャンパスの産技祭のウェブサイトです。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className=" overscroll-none">
      <body
        className={`${zenKurenaido.className} w-screen overflow-x-hidden antialiased bg-black`}
      >
        <Background/>
        {children}
      </body>
      <Script src="https://scripts.simpleanalyticscdn.com/latest.js"  />
      <script async src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
    </html>
  );
}
