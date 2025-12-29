import type { Metadata } from "next";
import "./globals.css";
import { Gaegu } from "next/font/google";

const gaegu = Gaegu({
  weight: ["400", "700"],
  subsets: ["latin"], // 한글 subset이 없어도 동작함. (렌더링 확인 후 필요시 변경)
  display: "swap",
});

export const metadata: Metadata = {
  title: "Birthday Calendar",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={gaegu.className}>{children}</body>
    </html>
  );
}

/* jua ver

import type { Metadata } from "next";
import "./globals.css";
import { Jua } from "next/font/google";

const jua = Jua({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Birthday Calendar",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={jua.className}>{children}</body>
    </html>
  );
}
 */