// 배경 풍선 장식. rising 이면 아래에서 위로 떠오르고, 아니면 제자리에서 살랑인다
const COLORS = ["#FF8FAB", "#FFD43B", "#74C0FC", "#63E6BE", "#FF922B", "#B197FC"];

const RISING = [
  { left: "6%", s: 44, d: 11, delay: 0 },
  { left: "24%", s: 36, d: 9, delay: 3 },
  { left: "44%", s: 50, d: 12, delay: 6 },
  { left: "64%", s: 38, d: 10, delay: 1.5 },
  { left: "82%", s: 46, d: 11.5, delay: 4.5 },
  { left: "90%", s: 32, d: 8.5, delay: 7.5 },
];

export default function Balloons({ rising = false }: { rising?: boolean }) {
  if (rising) {
    return (
      <div aria-hidden className="absolute inset-0 z-0 opacity-80 pointer-events-none">
        {RISING.map((b, i) => (
          <span
            key={i}
            className="balloon rise"
            style={
              {
                left: b.left,
                "--s": `${b.s}px`,
                "--d": `${b.d}s`,
                "--delay": `-${b.delay}s`,
                "--c": COLORS[i % COLORS.length],
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    );
  }
  return (
    <div aria-hidden className="absolute inset-x-0 top-0 h-48 z-0 pointer-events-none">
      <span className="balloon floaty" style={{ left: "4%", top: 56, "--s": "38px", "--c": COLORS[0] } as React.CSSProperties} />
      <span
        className="balloon floaty"
        style={{ left: "13%", top: 84, "--s": "28px", "--c": COLORS[2], animationDelay: "-1s" } as React.CSSProperties}
      />
      <span
        className="balloon floaty"
        style={{ right: "5%", top: 50, "--s": "40px", "--c": COLORS[3], animationDelay: "-2s" } as React.CSSProperties}
      />
      <span
        className="balloon floaty"
        style={{ right: "15%", top: 88, "--s": "26px", "--c": COLORS[4], animationDelay: "-3s" } as React.CSSProperties}
      />
    </div>
  );
}
