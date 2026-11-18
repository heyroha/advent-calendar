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
  title: "Birthday Gift Doors",
  description: "문을 하나씩 열면 생일 선물이 나와요",
};

export const viewport: Viewport = {
  themeColor: "#FFF3C4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={poorStory.className}>
        {/* 수채화 종이 배경 (iOS 에서도 고정되도록 fixed 레이어로 깐다) */}
        <div aria-hidden className="paper-layer" />
        {/* 손그림 필터: 선을 살짝 삐뚤빼뚤하게 만든다 */}
        <svg aria-hidden width="0" height="0" style={{ position: "absolute" }}>
          <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="7" />
            <feDisplacementMap in="SourceGraphic" scale="2.4" />
          </filter>
        </svg>
        {children}
      </body>
    </html>
  );
}
