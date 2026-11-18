"use client";

import { useEffect, useState } from "react";
import { introKey, setLocalValue, useLocalValue } from "@/lib/local-store";
import Balloons from "./Balloons";

/** 처음 들어왔을 때 한 번만 보여 주는 생일 인트로 */
export default function IntroGate({
  token,
  recipientName,
  children,
}: {
  token: string;
  recipientName: string | null;
  children: React.ReactNode;
}) {
  const seen = useLocalValue(introKey(token));

  // 서버 렌더링 중에는 아직 본 적 있는지 모르므로 배경만 그린다
  if (seen === undefined) return <main className="party-bg min-h-dvh" />;
  if (seen === "1") return <>{children}</>;
  return <IntroScreen recipientName={recipientName} onDone={() => setLocalValue(introKey(token), "1")} />;
}

function IntroScreen({ recipientName, onDone }: { recipientName: string | null; onDone: () => void }) {
  const lines = [
    "오늘은",
    "바로...",
    recipientName ? `우리 ${recipientName}의 생일이야! 🎂` : "너의 생일이야! 🎂",
    "작은 선물 상자들을 준비했어",
  ];
  const [step, setStep] = useState(0);
  const isLast = step >= lines.length;

  useEffect(() => {
    if (isLast) return;
    const t = window.setTimeout(() => setStep((s) => s + 1), 2400);
    return () => window.clearTimeout(t);
  }, [step, isLast]);

  return (
    <main className="party-bg min-h-dvh relative overflow-hidden flex flex-col items-center justify-center px-6">
      <Balloons rising />

      <button
        type="button"
        onClick={onDone}
        className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full border-2 border-[var(--ink)] bg-white/80 text-base"
      >
        건너뛰기 ›
      </button>

      <div className="relative z-10 text-center min-h-[200px] flex flex-col items-center justify-center">
        {isLast ? (
          <div className="intro-line last flex flex-col items-center gap-6">
            <div className="text-7xl bob">🎁</div>
            <p className="text-4xl leading-snug">
              하나씩 열어볼까?
            </p>
            <button type="button" onClick={onDone} className="btn btn-yellow w-60 text-2xl">
              선물 열러 가기 💛
            </button>
          </div>
        ) : (
          <p key={step} className="intro-line text-4xl sm:text-5xl leading-snug">
            {lines[step]}
          </p>
        )}
      </div>

      {/* 진행 점 */}
      <div className="absolute bottom-10 z-10 flex gap-2">
        {Array.from({ length: lines.length + 1 }, (_, i) => (
          <span
            key={i}
            className="w-2.5 h-2.5 rounded-full border-2 border-[var(--ink)]"
            style={{ background: i <= step ? "var(--honey)" : "#fff" }}
          />
        ))}
      </div>
    </main>
  );
}
