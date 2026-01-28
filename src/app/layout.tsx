import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Resort Review | 편안한 휴식에 최적화된 리조트",
  description: "가성비 좋고 편안한 휴식에 최적화된 리조트 리뷰",
  keywords: ["리조트 리뷰", "가성비 리조트", "휴식", "여행"],
  authors: [{ name: "Resort Review" }],
  openGraph: {
    title: "Resort Review",
    description: "가성비 좋고 편안한 휴식에 최적화된 리조트",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
