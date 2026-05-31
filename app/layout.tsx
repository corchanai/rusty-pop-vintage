import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RUSTY POP VINTAGE - OLD CLOTHES, NEW STORY.",
  description: "アメカジ系の古着屋のポートフォリオ用サンプルサイトです。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  );
}