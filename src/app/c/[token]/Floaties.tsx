import Illust, { type IllustName } from "@/components/Illust";

// 배경에 떠다니는 일러스트 장식. rising 이면 아래에서 위로 떠오른다
const RISING: { name: IllustName; left: string; s: number; d: number; delay: number }[] = [
  { name: "balloon", left: "4%", s: 64, d: 11, delay: 0 },
  { name: "sakura", left: "24%", s: 40, d: 9, delay: 3 },
  { name: "hearts", left: "46%", s: 48, d: 12, delay: 6 },
  { name: "balloon", left: "66%", s: 54, d: 10, delay: 1.5 },
  { name: "sparkles", left: "82%", s: 42, d: 11.5, delay: 4.5 },
  { name: "sakura", left: "88%", s: 34, d: 8.5, delay: 7.5 },
];

export default function Floaties({ rising = false }: { rising?: boolean }) {
  if (rising) {
    return (
      <div aria-hidden className="absolute inset-0 z-0 opacity-90 pointer-events-none">
        {RISING.map((b, i) => (
          <span
            key={i}
            className="rise"
            style={{ left: b.left, "--d": `${b.d}s`, "--delay": `-${b.delay}s` } as React.CSSProperties}
          >
            <Illust name={b.name} size={b.s} />
          </span>
        ))}
      </div>
    );
  }
  return (
    <div aria-hidden className="absolute inset-x-0 top-0 h-48 z-0 pointer-events-none">
      <span className="absolute floaty" style={{ left: "1%", top: 50 }}>
        <Illust name="balloon" size={56} />
      </span>
      <span className="absolute floaty" style={{ left: "13%", top: 100, animationDelay: "-1.5s" }}>
        <Illust name="sakura" size={30} />
      </span>
      <span className="absolute floaty" style={{ right: "2%", top: 46, animationDelay: "-2s" }}>
        <Illust name="balloon" size={50} />
      </span>
      <span className="absolute floaty" style={{ right: "14%", top: 104, animationDelay: "-3s" }}>
        <Illust name="sparkles" size={32} />
      </span>
    </div>
  );
}
