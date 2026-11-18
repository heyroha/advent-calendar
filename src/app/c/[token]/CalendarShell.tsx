"use client";

import { useState } from "react";
import IntroGate from "./IntroGate";

export default function CalendarShell({
  token,
  recipientName,
  children,
}: {
  token: string;
  recipientName: string | null;
  children: React.ReactNode;
}) {
  // IntroGate를 강제로 다시 마운트하기 위한 nonce
  const [introNonce, setIntroNonce] = useState(0);

  const replayIntro = () => {
    try {
      localStorage.removeItem(`intro_seen_${token}`);
    } catch {
      // ignore
    }
    // ✅ key 변경 → IntroGate remount → localStorage 다시 확인 → 인트로 재생
    setIntroNonce((n) => n + 1);
  };

  return (
    <IntroGate key={introNonce} token={token} recipientName={recipientName}>
      {/* 캘린더 본문 */}
      {children}

      {/* 하단 투명 버튼 (tip 아래에 보이도록 "페이지 하단"에 배치) */}
      <div className="fixed left-0 right-0 bottom-4 flex justify-center px-4">
  <button
    type="button"
    onClick={replayIntro}
    className="w-full max-w-md px-5 py-3 rounded-2xl text-base font-bold
               border border-black/20 bg-white/35 backdrop-blur
               shadow-sm active:scale-[0.98] transition"
  >
    처음 페이지 다시보기
  </button>
</div>

    </IntroGate>
  );
}
