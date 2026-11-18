"use client";

import Illust, { type IllustName } from "@/components/Illust";

const PIECES: IllustName[] = ["sakura", "hearts", "sparkles", "sakura", "star", "clover"];

/** seed 기반 의사난수로 꽃잎 위치를 만든다 (같은 seed 면 같은 결과) */
function makePieces(seed: number) {
  let x = seed * 9301 + 49297;
  const rnd = () => {
    x = (x * 9301 + 49297) % 233280;
    return x / 233280;
  };
  return Array.from({ length: 26 }, (_, i) => {
    const angle = rnd() * Math.PI * 2;
    const dist = 110 + rnd() * 200;
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist - 70,
      r: (rnd() - 0.5) * 540,
      size: 22 + rnd() * 16,
      name: PIECES[i % PIECES.length],
      delay: rnd() * 0.12,
    };
  });
}

/** 문을 열 때 흩날리는 꽃잎 · 하트. seed 가 바뀔 때마다 새로 터진다 */
export default function Confetti({ seed }: { seed: number }) {
  return (
    <div aria-hidden className="confetti">
      {makePieces(seed).map((p, i) => (
        <span
          key={i}
          style={
            {
              "--x": `${p.x}px`,
              "--y": `${p.y}px`,
              "--r": `${p.r}deg`,
              animationDelay: `${p.delay}s`,
            } as React.CSSProperties
          }
        >
          <Illust name={p.name} size={p.size} />
        </span>
      ))}
    </div>
  );
}
