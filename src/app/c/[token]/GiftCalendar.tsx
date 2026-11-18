"use client";

import { useCallback, useState } from "react";
import Illust from "@/components/Illust";
import type { Tile } from "@/lib/calendar-data";
import {
  giftInfoKey,
  introKey,
  openedKey,
  parseGiftInfo,
  parseOpened,
  setLocalValue,
  useLocalValue,
} from "@/lib/local-store";
import Confetti from "./Confetti";
import Door from "./Door";
import Floaties from "./Floaties";
import GiftModal from "./GiftModal";

const FLAG_COLORS = ["#ffb7c8", "#ffd45c", "#bcdcf5", "#bfe3c0", "#ffd3a8", "#dccdf5", "#ffb7c8", "#ffd45c", "#bcdcf5"];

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
  // 연 문 안에 보여 줄 일러스트 · 문 뒷면 제목
  const info = parseGiftInfo(useLocalValue(giftInfoKey(token)));

  const [busyIdx, setBusyIdx] = useState<number | null>(null);
  const [justIdx, setJustIdx] = useState<number | null>(null);
  const [gift, setGift] = useState<Tile | null>(null);
  const [confettiSeed, setConfettiSeed] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const openDoor = async (idx: number) => {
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

      setLocalValue(giftInfoKey(token), JSON.stringify({ ...info, [idx]: { icon: data.icon, title: data.title } }));

      if (firstTime) {
        // 문이 덜컹거리는 걸 잠깐 보여 준 뒤 → 문이 열리고 → 안의 선물이 튀어나온 다음 카드를 띄운다
        const wait = 700 - (Date.now() - started);
        if (wait > 0) await sleep(wait);
        setJustIdx(idx);
        setBusyIdx(null);
        setLocalValue(openedKey(token), JSON.stringify([...new Set([...localOpened, idx])].sort((a, b) => a - b)));
        await sleep(1100);
        setConfettiSeed((s) => s + 1);
      }
      setGift(data);
    } catch {
      setError("문이 안 열려요. 잠시 후 다시 눌러 주세요");
    } finally {
      setBusyIdx(null);
    }
  };

  const closeGift = useCallback(() => {
    setGift(null);
    setJustIdx(null);
  }, []);
  const openedCount = Array.from(opened).filter((n) => n >= 1 && n <= count).length;
  const allOpened = openedCount >= count;
  const pct = (openedCount / count) * 100;

  return (
    <main className="min-h-dvh relative overflow-x-hidden">
      <Floaties />

      <div className="relative z-10 mx-auto w-full max-w-[440px] px-4 pb-10">
        <div className="garland" aria-hidden>
          {FLAG_COLORS.map((c, i) => (
            <span key={i} style={{ "--c": c } as React.CSSProperties} />
          ))}
        </div>

        <header className="text-center mt-4 mb-4">
          <Illust name="cat-cake" size={96} className="mx-auto floaty" />
          <span className="tag mt-1">
            {recipientName ? `For. ${recipientName}` : "For you"} <Illust name="hearts" size={18} />
          </span>
          <h1 className="text-[40px] leading-tight mt-2 tracking-wide">{title}</h1>
          <p className="text-lg text-[var(--ink-soft)]">문을 하나씩 열어서 선물을 찾아봐!</p>
        </header>

        {/* 진행도 */}
        <section className="sketch shadow py-3 px-4 mb-7">
          <div className="flex justify-between items-baseline mb-3">
            <span className="text-lg flex items-center gap-1">
              <Illust name="gift" size={24} /> 열어 본 선물
            </span>
            <span className="text-xl">
              {openedCount} <span className="text-[var(--ink-soft)] text-base">/ {count}</span>
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
            <span className="progress-walker" style={{ left: `clamp(14px, ${pct}%, calc(100% - 14px))` }}>
              <Illust name="cat-orange" size={30} />
            </span>
          </div>
        </section>

        {allOpened && (
          <section className="sketch shadow text-center mb-7 py-4 px-4" style={{ background: "var(--butter)" }}>
            <Illust name="cat-laugh" size={70} className="mx-auto floaty" />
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

        {/* 문 달력 */}
        <section className="door-grid">
          {Array.from({ length: count }, (_, i) => {
            const idx = i + 1;
            const isOpen = opened.has(idx);
            const cls = [
              "door-cell",
              busyIdx === idx ? "shaking" : isOpen ? "opened" : "closed",
              justIdx === idx ? "just" : "",
            ].join(" ");
            return (
              <button
                key={idx}
                type="button"
                onClick={() => openDoor(idx)}
                aria-label={`${idx}번 문${isOpen ? " (열었음)" : ""}`}
                className={cls}
              >
                <Door idx={idx} opened={isOpen} icon={info[idx]?.icon ?? null} title={info[idx]?.title ?? null} />
              </button>
            );
          })}
        </section>

        <p className="text-center text-base text-[var(--ink-soft)] mt-8">
          {allOpened ? "열었던 문을 다시 눌러도 선물을 볼 수 있어요" : "Tip. 열었던 문도 다시 눌러 볼 수 있어요"}
        </p>
        <button
          type="button"
          onClick={() => setLocalValue(introKey(token), null)}
          className="btn btn-white mt-4 !text-base !py-2"
        >
          <Illust name="cat-wave" size={26} /> 처음 인사 다시 보기
        </button>
      </div>

      {confettiSeed > 0 && <Confetti key={confettiSeed} seed={confettiSeed} />}
      {gift && <GiftModal gift={gift} remaining={count - openedCount} onClose={closeGift} />}
    </main>
  );
}
