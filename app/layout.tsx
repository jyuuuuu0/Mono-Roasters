import type { Metadata, Viewport } from "next";
import Providers from "@/components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "모노 로스터스 — 성수 스페셜티 커피",
  description: "성수동의 스페셜티 커피 바, 모노 로스터스. 주 2회 소량 로스팅한 원두와 매일 아침 굽는 빵.",
  openGraph: {
    title: "모노 로스터스 MONO ROASTERS",
    description: "덜어낼수록, 맛은 선명해집니다",
    images: ["https://images.pexels.com/photos/14866314/pexels-photo-14866314.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f4f2",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Noto+Serif+KR:wght@300;400;500&family=Noto+Sans+KR:wght@300;400;500&display=swap"
        />
        <link rel="preconnect" href="https://images.pexels.com" />
      </head>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
