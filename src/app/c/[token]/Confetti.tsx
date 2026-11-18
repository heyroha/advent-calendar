"use client";

const COLORS = ["#FFD43B", "#FF8FAB", "#74C0FC", "#63E6BE", "#FF922B", "#B197FC", "#FFFFFF"];

/** seed 기반 의사난수로 색종이 조각 위치를 만든다 (같은 seed 면 같은 결과) */
function makePieces(seed: number) {
  let x = seed * 9301 + 49297;
  const rnd = () => {
    x = (x * 9301 + 49297) % 233280;
    return x / 233280;
  };
  return Array.from({ length: 42 }, (_, i) => {
    const angle = rnd() * Math.PI * 2;
    const dist = 120 + rnd() * 220;
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist - 80,
      r: (rnd() - 0.5) * 900,
      c: COLORS[i % COLORS.length],
      delay: rnd() * 0.12,
    };
  });
}

/** 상자를 열 때 터지는 색종이. seed 가 바뀔 때마다 새로 터진다 */
export default function Confetti({ seed }: { seed: number }) {
  return (
    <div aria-hidden className="confetti">
      {makePieces(seed).map((p, i) => (
        <i
          key={i}
          style={
            {
              "--x": `${p.x}px`,
              "--y": `${p.y}px`,
              "--r": `${p.r}deg`,
              "--c": p.c,
              animationDelay: `${p.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
