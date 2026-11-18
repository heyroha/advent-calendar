"use client";

import { useEffect, useState } from "react";
import Illust, { type IllustName } from "@/components/Illust";
import { introKey, setLocalValue, useLocalValue } from "@/lib/local-store";
import Floaties from "./Floaties";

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
  if (seen === undefined) return <main className="min-h-dvh" />;
  if (seen === "1") return <>{children}</>;
  return <IntroScreen recipientName={recipientName} onDone={() => setLocalValue(introKey(token), "1")} />;
}

function IntroScreen({ recipientName, onDone }: { recipientName: string | null; onDone: () => void }) {
  const lines: { text: string; art: IllustName }[] = [
    { text: "오늘은", art: "sparkles" },
    { text: "바로...", art: "cat-calico" },
    { text: recipientName ? `우리 ${recipientName}의 생일이야!` : "너의 생일이야!", art: "cake" },
    { text: "작은 선물들을 문 뒤에 숨겨 놨어", art: "gift" },
  ];
  const [step, setStep] = useState(0);
  const isLast = step >= lines.length;

  useEffect(() => {
    if (isLast) return;
    const t = window.setTimeout(() => setStep((s) => s + 1), 2400);
    return () => window.clearTimeout(t);
  }, [step, isLast]);

  return (
    <main className="min-h-dvh relative overflow-hidden flex flex-col items-center justify-center px-6">
      <Floaties rising />

      <button type="button" onClick={onDone} className="tag absolute! top-4 right-4 z-20 text-base!">
        건너뛰기 ›
      </button>

      <div className="relative z-10 text-center min-h-[300px] flex flex-col items-center justify-center">
        {isLast ? (
          <div className="intro-line last flex flex-col items-center gap-5">
            <Illust name="cat-cake" size={150} className="floaty" />
            <p className="text-4xl leading-snug">하나씩 열어볼까?</p>
            <button type="button" onClick={onDone} className="btn btn-yellow w-60 text-2xl">
              문 열러 가기 <Illust name="hearts" size={26} />
            </button>
          </div>
        ) : (
          <div key={step} className="intro-line flex flex-col items-center gap-4">
            <Illust name={lines[step].art} size={120} />
            <p className="text-4xl sm:text-5xl leading-snug">{lines[step].text}</p>
          </div>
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
