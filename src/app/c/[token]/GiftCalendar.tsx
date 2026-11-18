"use client";

import { useCallback, useState } from "react";
import type { Tile } from "@/lib/calendar-data";
import {
  emojiKey,
  introKey,
  openedKey,
  parseEmojis,
  parseOpened,
  setLocalValue,
  useLocalValue,
} from "@/lib/local-store";
import Balloons from "./Balloons";
import Confetti from "./Confetti";
import GiftModal from "./GiftModal";

const BOX_COLORS = ["#FFE066", "#FFF3B0", "#FFD43B", "#FFFFFF", "#FFEC99"];
const RIBBON_COLORS = ["#FF8FAB", "#74C0FC", "#FF922B", "#63E6BE", "#B197FC"];
const FLAG_COLORS = ["#FF8FAB", "#FFD43B", "#74C0FC", "#63E6BE", "#FF922B", "#B197FC", "#FF8FAB", "#FFD43B", "#74C0FC"];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function GiftCalendar({
  token,
  title,
  recipientName,
  count,
  serverOpened,
}: {
  token: string;
  title: string;
  recipientName: string | null;
  count: number;
  serverOpened: number[];
}) {
  // 열림 기록 = 서버(DB 모드) ∪ 이 브라우저(localStorage)
  const localOpened = parseOpened(useLocalValue(openedKey(token)));
  const opened = new Set([...serverOpened, ...localOpened]);
  // 연 상자 위로 빼꼼 보일 선물 아이콘 (열 때 기억해 둔다)
  const emojiMap = parseEmojis(useLocalValue(emojiKey(token)));

  const [busyIdx, setBusyIdx] = useState<number | null>(null);
  const [gift, setGift] = useState<Tile | null>(null);
  const [confettiSeed, setConfettiSeed] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const openBox = async (idx: number) => {
    if (busyIdx !== null) return;
    const firstTime = !opened.has(idx);
    setBusyIdx(idx);
    setError(null);
    try {
      const started = Date.now();
      if (firstTime) {
        const r = await fetch("/api/open", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token, idx }),
        });
        if (!r.ok) throw new Error("open failed");
      }
      const res = await fetch(`/api/tile?token=${encodeURIComponent(token)}&idx=${idx}`, { cache: "no-store" });
      if (!res.ok) throw new Error("tile failed");
      const data = (await res.json()) as Tile;

      // 상자가 덜덜 흔들리는 시간을 조금 보여 준 뒤 연다
      const wait = (firstTime ? 900 : 350) - (Date.now() - started);
      if (wait > 0) await sleep(wait);

      setLocalValue(emojiKey(token), JSON.stringify({ ...emojiMap, [idx]: data.emoji }));
      if (firstTime) {
        setLocalValue(openedKey(token), JSON.stringify([...new Set([...localOpened, idx])].sort((a, b) => a - b)));
        setConfettiSeed((s) => s + 1);
      }
      setGift(data);
    } catch {
      setError("상자가 안 열려요 😢 잠시 후 다시 눌러 주세요");
    } finally {
      setBusyIdx(null);
    }
  };

  const closeGift = useCallback(() => setGift(null), []);
  const openedCount = Array.from(opened).filter((n) => n >= 1 && n <= count).length;
  const allOpened = openedCount >= count;

  return (
    <main className="party-bg min-h-dvh relative overflow-x-hidden">
      <Balloons />

      <div className="relative z-10 mx-auto w-full max-w-[440px] px-4 pb-10">
        {/* 가랜드 */}
        <div className="garland" aria-hidden>
          {FLAG_COLORS.map((c, i) => (
            <span key={i} style={{ "--c": c } as React.CSSProperties} />
          ))}
        </div>

        <header className="text-center mt-6 mb-5">
          <span className="tag">{recipientName ? `For. ${recipientName}` : "For you"} 🎀</span>
          <h1 className="text-[40px] leading-tight mt-3 tracking-wide">{title}</h1>
          <p className="text-lg text-[var(--ink-soft)] mt-1">상자를 눌러서 선물을 하나씩 열어봐!</p>
        </header>

        {/* 진행도 */}
        <section className="gift-card !py-3 !px-4 mb-6">
          <div className="flex justify-between items-baseline mb-1.5">
            <span className="text-lg">🎁 열어 본 선물</span>
            <span className="text-xl">
              {openedCount} <span className="text-[var(--ink-soft)] text-base">/ {count}</span>
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${(openedCount / count) * 100}%` }} />
          </div>
        </section>

        {allOpened && (
          <section className="gift-card text-center mb-6 !bg-[var(--lemon)]">
            <div className="text-4xl bob">🎉</div>
            <p className="text-xl mt-1">
              선물을 모두 열었어!
              <br />
              생일 축하해{recipientName ? `, ${recipientName}` : ""}!
            </p>
          </section>
        )}

        {error && (
          <p role="alert" className="text-center mb-4 text-[var(--coral)]">
            {error}
          </p>
        )}

        {/* 선물 상자 그리드 */}
        <section className="grid grid-cols-3 gap-x-4 gap-y-6">
          {Array.from({ length: count }, (_, i) => {
            const idx = i + 1;
            const isOpen = opened.has(idx);
            const state = busyIdx === idx ? "shaking" : isOpen ? "opened" : "closed";
            return (
              <button
                key={idx}
                type="button"
                onClick={() => openBox(idx)}
                aria-label={`${idx}번 상자${isOpen ? " (열었음)" : ""}`}
                className={`box-btn ${state}`}
                style={
                  {
                    "--box": BOX_COLORS[i % BOX_COLORS.length],
                    "--ribbon": RIBBON_COLORS[(i * 2) % RIBBON_COLORS.length],
                    "--delay": `${(i % 5) * 0.6}s`,
                  } as React.CSSProperties
                }
              >
                <span className="box-inner">
                  {isOpen && <span className="box-peek">{emojiMap[idx] ?? "🎉"}</span>}
                  <span className="box-lid">{!isOpen && <span className="box-bow" />}</span>
                  <span className="box-body">
                    <span className="box-num">{idx}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </section>

        <p className="text-center text-base text-[var(--ink-soft)] mt-8">
          {allOpened ? "열었던 상자를 다시 눌러도 선물을 볼 수 있어요" : "Tip. 열었던 상자도 다시 눌러 볼 수 있어요"}
        </p>
        <button
          type="button"
          onClick={() => setLocalValue(introKey(token), null)}
          className="btn btn-white mt-4 !text-base !py-2"
        >
          🎬 처음 인사 다시 보기
        </button>
      </div>

      {confettiSeed > 0 && <Confetti key={confettiSeed} seed={confettiSeed} />}
      {gift && <GiftModal gift={gift} remaining={count - openedCount} onClose={closeGift} />}
    </main>
  );
}
