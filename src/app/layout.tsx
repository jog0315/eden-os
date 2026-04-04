import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "𝕏 Post Generator - AIでバズる投稿を自動生成",
  description:
    "X（旧Twitter）でフォロワーを増やしたい方向けのAI投稿生成・予約ツール",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
