"use client";

import { useEffect, useMemo, useRef, useState } from "react";


export default function IntroGate({
  token,
  recipientName,
  children,
}: {
  token: string;
  recipientName: string | null;
  children: React.ReactNode;
}) {
  // 받는 사람 이름은 DB(calendars.recipient_name)에서 가져온다
  const lines = useMemo(
    () => [
      "오늘은",
      "바로..",
      recipientName ? `우리 ${recipientName}의 생일이야!` : "너의 생일이야!",
      "소소하지만 선물 꾸러미들을 준비해봤어><",
      "그럼 이제 선물들을 열어보러 가보실까요~?",
    ],
    [recipientName]
  );

  const storageKey = `intro_seen_${token}`;

  // ✅ 초기 상태는 여기서만 계산 (ESLint OK)
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return localStorage.getItem(storageKey) !== "1";
    } catch {
      return true;
    }
  });

  const [step, setStep] = useState(0);

  const timerRef = useRef<number | null>(null);
  const textRef = useRef<HTMLDivElement>(null); 

  // 🔁 모든 문장에서 애니메이션 시작 (첫 문장 포함)
  useEffect(() => {
    if (!showIntro) return;

    // 👉 항상 애니메이션을 "effect에서만" 시작
    if (textRef.current) {
      textRef.current.classList.remove("fade");
      void textRef.current.offsetWidth; // reflow
      textRef.current.classList.add("fade");
    }

    if (timerRef.current) clearTimeout(timerRef.current);

    const duration = step === lines.length - 1 ? 3200 : 2600;

    timerRef.current = window.setTimeout(() => {
      if (step >= lines.length - 1) {
        try {
          localStorage.setItem(storageKey, "1");
        } catch {}
        setShowIntro(false);
      } else {
        setStep((s) => s + 1);
      }
    }, duration);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [showIntro, step, lines.length, storageKey]);

  if (!showIntro) return <>{children}</>;

  
  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-pink-50 via-white to-blue-50 px-6">
      {/* 종이 질감 */}
      <div className="absolute inset-0 paper-texture pointer-events-none" />
      <div className="absolute inset-0 vignette pointer-events-none" />

      {/* ❗ 처음에는 fade 클래스 없음 */}
      <div
        ref={textRef}
        className="relative z-10 text-center text-3xl sm:text-4xl font-bold leading-snug tracking-tight text-black/90"
      >
        {lines[step]}
      </div>

      <style jsx global>{`
        .fade {
          animation: fadeInOut 1.6s ease-in-out;
        }

        @keyframes fadeInOut {
          0% {
            opacity: 0;
            transform: translateY(12px);
          }
          35% {
            opacity: 1;
            transform: translateY(0);
          }
          65% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(-6px);
          }
        }

        .paper-texture {
          opacity: 200.0;
          background-image:
            radial-gradient(circle at 20% 30%, rgba(0, 0, 0, 0.06) 0.5px, transparent 0.6px),
            repeating-linear-gradient(
              90deg,
              rgba(0, 0, 0, 0.02),
              rgba(0, 0, 0, 0.02) 1px,
              transparent 1px,
              transparent 6px
            );
        }

        .vignette {
          background: radial-gradient(circle at center, transparent 0%, transparent 55%, rgba(0, 0, 0, 0.06) 100%);
        }
      `}</style>
    </main>
  );
}
