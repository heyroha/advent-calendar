import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Poor_Story } from "next/font/google";

// Poor Story: 둥글고 귀여운 손글씨체. 한글 글리프는 unicode-range 로 필요한 만큼 내려받는다
const poorStory = Poor_Story({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "🎂 Birthday Gift Box",
  description: "상자를 하나씩 열면 생일 선물이 나와요",
};

export const viewport: Viewport = {
  themeColor: "#FFE066",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={poorStory.className}>{children}</body>
    </html>
  );
}
