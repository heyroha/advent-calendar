"use client";

import { useId } from "react";

/**
 * 손그림 느낌 일러스트 모음 (직접 그린 SVG).
 * 갈색 선 · 파스텔 색 · 볼터치, layout 의 #rough 필터로 선이 살짝 삐뚤빼뚤해진다.
 */

const INK = "#6b4a33";
const BLUSH = "#ffb3c1";
const GREEN = "#b5d99c";
const PINK = "#ffadc0";
const YELLOW = "#ffe066";

import type { IllustName } from "./illust-names";

export { ILLUST_NAMES, isIllustName, type IllustName } from "./illust-names";

export default function Illust({
  name,
  size = 64,
  className,
  title,
}: {
  name: IllustName;
  size?: number | string;
  className?: string;
  title?: string;
}) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <g
        filter="url(#rough)"
        stroke={INK}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {draw(name, uid)}
      </g>
    </svg>
  );
}

function draw(name: IllustName, uid: string) {
  switch (name) {
    case "cat-calico":
      return <Cat uid={uid} coat="calico" face="smile" paws />;
    case "cat-orange":
      return <Cat uid={uid} coat="orange" face="happy" paws />;
    case "cat-gray":
      return <Cat uid={uid} coat="gray" face="laugh" />;
    case "cat-wave":
      return <Cat uid={uid} coat="calico" face="wink" wave />;
    case "cat-laugh":
      return <Cat uid={uid} coat="brown" face="laugh" paws />;
    case "cat-kiss":
      return <Cat uid={uid} coat="white" face="kiss" />;
    case "cat-cake":
      return (
        <>
          <g transform="translate(15 -4) scale(0.7)">
            <Cat uid={uid} coat="calico" face="happy" />
          </g>
          <g transform="translate(14 36) scale(0.72)">
            <Cake />
          </g>
          {/* 케이크를 받친 앞발 */}
          <ellipse cx="22" cy="80" rx="6.5" ry="6" fill="#fffdf8" />
          <ellipse cx="78" cy="80" rx="6.5" ry="6" fill="#fffdf8" />
        </>
      );
    case "cake":
      return <Cake />;
    case "strawberry":
      return (
        <>
          <path d="M50 88 C30 80 20 62 24 48 C28 36 40 34 50 38 C60 34 72 36 76 48 C80 62 70 80 50 88 Z" fill="#ff8b94" />
          <g stroke="#fff4c4" strokeWidth="2.4">
            <path d="M38 52 l1 3 M50 50 l0 3 M62 52 l-1 3 M42 66 l1 3 M58 66 l-1 3 M50 76 l0 3" />
          </g>
          <path d="M50 38 L38 28 L48 31 L50 20 L54 31 L64 27 L58 40 Z" fill={GREEN} />
          <path d="M32 46 Q34 42 38 41" stroke="#fff" strokeWidth="2.6" />
        </>
      );
    case "sakura":
      return (
        <>
          {[0, 72, 144, 216, 288].map((r) => (
            <path
              key={r}
              transform={`rotate(${r} 50 52)`}
              d="M50 52 C38 42 36 24 45 16 L50 22 L55 16 C64 24 62 42 50 52 Z"
              fill="#ffd1dc"
            />
          ))}
          <circle cx="50" cy="52" r="6" fill="#fff0f3" />
          <g stroke="#ff8fab" strokeWidth="2">
            <path d="M50 46 v-4 M55 49 l3 -2 M45 49 l-3 -2" />
          </g>
        </>
      );
    case "tulips":
      return (
        <>
          <path d="M36 90 V58 M64 90 V60" stroke="#8cc084" />
          <path d="M36 82 Q22 76 22 64 Q34 66 36 78" fill={GREEN} />
          <path d="M64 84 Q78 78 78 66 Q66 68 64 80" fill={GREEN} />
          <path d="M24 42 L28 56 Q36 64 44 56 L48 42 L41 48 L36 38 L31 48 Z" fill={PINK} />
          <path d="M52 44 L56 58 Q64 66 72 58 L76 44 L69 50 L64 40 L59 50 Z" fill={YELLOW} />
        </>
      );
    case "hearts":
      return (
        <>
          <path d="M44 86 C16 68 10 48 22 36 C32 26 42 32 44 42 C46 32 56 26 66 36 C78 48 72 68 44 86 Z" fill={PINK} />
          <path d="M26 44 Q28 38 34 36" stroke="#fff" strokeWidth="2.6" />
          <path d="M74 44 C62 36 60 26 66 20 C70 16 74 18 75 23 C77 18 82 16 86 21 C90 28 84 37 74 44 Z" fill="#ffd1dc" />
        </>
      );
    case "clover":
      return (
        <>
          <path d="M50 52 Q58 72 70 90" stroke="#8cc084" />
          {[0, 90, 180, 270].map((r) => (
            <path
              key={r}
              transform={`rotate(${r} 50 50)`}
              d="M50 50 C40 44 30 34 36 24 C40 18 47 20 50 27 C53 20 60 18 64 24 C70 34 60 44 50 50 Z"
              fill={GREEN}
            />
          ))}
          <circle cx="50" cy="50" r="3" fill="#8cc084" />
        </>
      );
    case "gift":
      return (
        <>
          <rect x="22" y="46" width="56" height="40" rx="4" fill={YELLOW} />
          <rect x="17" y="35" width="66" height="13" rx="4" fill={YELLOW} />
          <rect x="45" y="35" width="10" height="51" fill="#ff8fab" />
          <path d="M50 35 C42 18 26 22 32 34 Z M50 35 C58 18 74 22 68 34 Z" fill="#ff8fab" />
        </>
      );
    case "balloon":
      return (
        <>
          <path d="M50 72 C30 68 24 46 30 30 C36 16 64 16 70 30 C76 46 70 68 50 72 Z" fill={PINK} />
          <path d="M46 77 L50 72 L54 77 Z" fill={PINK} />
          <path d="M50 77 Q42 86 52 96" strokeWidth="2.4" />
          <path d="M38 32 Q40 26 46 24" stroke="#fff" strokeWidth="3" />
        </>
      );
    case "coffee":
      return (
        <>
          <path d="M58 30 L68 8" />
          <path d="M30 34 H70 L64 88 Q50 92 36 88 Z" fill="#fffdf8" />
          <path d="M33 50 H67 L63 84 Q50 88 37 84 Z" fill="#c99a6c" stroke="none" />
          <rect x="40" y="54" width="9" height="9" rx="2" fill="#fff" strokeWidth="2" />
          <rect x="52" y="60" width="9" height="9" rx="2" fill="#fff" strokeWidth="2" />
          <path d="M30 34 H70 L64 88 Q50 92 36 88 Z" />
          <rect x="25" y="27" width="50" height="9" rx="4" fill="#fffdf8" />
        </>
      );
    case "sparkles":
      return (
        <>
          <path d="M40 18 Q44 44 66 48 Q44 52 40 80 Q36 52 14 48 Q36 44 40 18 Z" fill={YELLOW} />
          <path d="M76 16 Q78 26 86 28 Q78 30 76 40 Q74 30 66 28 Q74 26 76 16 Z" fill={YELLOW} />
          <circle cx="78" cy="66" r="4" />
          <path d="M70 84 h8 M74 80 v8" />
          <circle cx="18" cy="84" r="3" />
        </>
      );
    case "flowers":
      return (
        <>
          <Flower cx={34} cy={40} r={8} color={YELLOW} />
          <Flower cx={68} cy={34} r={7} color="#ffd1dc" />
          <Flower cx={56} cy={70} r={9} color={YELLOW} />
          <path d="M18 76 l6 -4 M80 70 l6 2" stroke={GREEN} />
        </>
      );
    case "letter":
      return (
        <>
          <rect x="14" y="28" width="72" height="50" rx="5" fill="#fffdf8" />
          <path d="M15 32 L50 58 L85 32" />
          <path d="M50 72 C40 65 38 58 43 55 C46 53 49 55 50 58 C51 55 54 53 57 55 C62 58 60 65 50 72 Z" fill="#ff8fab" />
        </>
      );
    case "icecream":
      return (
        <>
          <path d="M36 52 L50 92 L64 52 Z" fill="#f5c48a" />
          <path d="M42 60 L56 74 M58 60 L46 80" strokeWidth="2" />
          <circle cx="50" cy="32" r="14" fill="#fff3b0" />
          <circle cx="39" cy="47" r="12" fill="#ffd1dc" />
          <circle cx="61" cy="47" r="12" fill="#c3fae8" />
          <circle cx="50" cy="15" r="5" fill="#ff6b6b" />
        </>
      );
    case "star":
      return (
        <>
          <path
            d="M50 10 L61 37 L90 39 L67 58 L75 87 L50 71 L25 87 L33 58 L10 39 L39 37 Z"
            fill={YELLOW}
          />
          <circle cx="43" cy="50" r="2.8" fill={INK} stroke="none" />
          <circle cx="57" cy="50" r="2.8" fill={INK} stroke="none" />
          <path d="M45 57 Q50 62 55 57" strokeWidth="2.4" />
          <ellipse cx="36" cy="57" rx="4.5" ry="3" fill={BLUSH} stroke="none" />
          <ellipse cx="64" cy="57" rx="4.5" ry="3" fill={BLUSH} stroke="none" />
        </>
      );
    case "music":
      return (
        <>
          <path d="M38 72 V28 L74 20 V62" />
          <path d="M38 28 L74 20 V30 L38 38 Z" fill={INK} />
          <ellipse cx="30" cy="73" rx="9" ry="7" fill="#b197fc" />
          <ellipse cx="66" cy="64" rx="9" ry="7" fill="#b197fc" />
          <path d="M14 30 h7 M17.5 26.5 v7" strokeWidth="2.4" />
        </>
      );
    case "cherry":
      return (
        <>
          <path d="M36 60 Q42 32 58 20 M64 62 Q60 38 58 20" stroke="#8cc084" />
          <path d="M58 20 Q72 10 82 22 Q70 30 58 20 Z" fill={GREEN} />
          <circle cx="34" cy="70" r="13" fill="#ff8b94" />
          <circle cx="66" cy="72" r="13" fill="#ff8b94" />
          <path d="M27 66 Q29 62 33 61 M59 68 Q61 64 65 63" stroke="#fff" strokeWidth="2.4" />
        </>
      );
  }
}

function Cake() {
  return (
    <>
      <path d="M12 86 Q50 94 88 86" />
      <rect x="18" y="52" width="64" height="32" rx="8" fill="#fff3d6" />
      <path
        d="M18 58 Q18 52 24 52 H76 Q82 52 82 58 V62 Q74 70 66 62 Q58 70 50 62 Q42 70 34 62 Q26 70 18 62 Z"
        fill="#ffc2cf"
      />
      <path d="M24 74 H76" strokeWidth="2" opacity="0.5" />
      <rect x="46.5" y="28" width="7" height="24" rx="2" fill="#a5d8ff" />
      <path d="M50 12 Q57 21 50 26 Q43 21 50 12 Z" fill={YELLOW} />
      <circle cx="31" cy="47" r="6" fill="#ff8b94" />
      <circle cx="69" cy="47" r="6" fill="#ff8b94" />
    </>
  );
}

function Flower({ cx, cy, r, color }: { cx: number; cy: number; r: number; color: string }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((a) => {
        const rad = ((a - 90) * Math.PI) / 180;
        return <circle key={a} cx={cx + Math.cos(rad) * r * 1.15} cy={cy + Math.sin(rad) * r * 1.15} r={r} fill={color} />;
      })}
      <circle cx={cx} cy={cy} r={r * 0.62} fill="#ffb86b" />
    </g>
  );
}

type Coat = "calico" | "orange" | "gray" | "white" | "brown";
type Face = "smile" | "happy" | "laugh" | "kiss" | "wink";

const COAT_BASE: Record<Coat, string> = {
  calico: "#fffdf8",
  white: "#fffdf8",
  orange: "#ffd29a",
  gray: "#dde1e6",
  brown: "#ecd2b0",
};

const HEAD =
  "M16 50 C14 34 20 24 26 15 C31 18 36 24 39 28 C46 26 54 26 61 28 C64 24 69 18 74 15 C80 24 86 34 84 50 C84 70 70 80 50 80 C30 80 16 70 16 50 Z";

function Cat({ uid, coat, face, paws, wave }: { uid: string; coat: Coat; face: Face; paws?: boolean; wave?: boolean }) {
  const base = COAT_BASE[coat];
  const clip = `cat-${uid}`;
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <path d={HEAD} />
        </clipPath>
      </defs>
      <path d={HEAD} fill={base} stroke="none" />
      <g clipPath={`url(#${clip})`} stroke="none">
        {coat === "calico" && (
          <>
            <path d="M8 8 C30 6 46 18 40 38 C30 44 14 40 8 30 Z" fill="#f7b267" />
            <path d="M92 8 C74 6 60 16 62 32 C72 38 88 34 92 22 Z" fill="#9c7b62" />
          </>
        )}
        {coat === "gray" && <ellipse cx="50" cy="66" rx="19" ry="14" fill="#fff" />}
        {coat === "brown" && <path d="M8 8 H92 V30 Q50 40 8 30 Z" fill="#c99a6c" />}
      </g>
      {(coat === "orange" || coat === "gray") && (
        <path d="M44 30 l2 7 M50 29 v8 M56 30 l-2 7" stroke={coat === "orange" ? "#e0974a" : "#98a2ad"} strokeWidth="2.6" />
      )}
      <path d={HEAD} />
      <path d="M27 22 L29.5 31 L35 27 Z M73 22 L70.5 31 L65 27 Z" fill="#ffc2cf" stroke="none" />

      {/* 눈 */}
      {face === "smile" || face === "kiss" ? (
        <>
          <circle cx="38" cy="52" r="3.4" fill={INK} stroke="none" />
          <circle cx="62" cy="52" r="3.4" fill={INK} stroke="none" />
        </>
      ) : face === "wink" ? (
        <>
          <circle cx="38" cy="52" r="3.4" fill={INK} stroke="none" />
          <path d="M57 49 L64 52.5 L57 56" strokeWidth="2.6" />
        </>
      ) : (
        <path d="M32 54 Q38 47 44 54 M56 54 Q62 47 68 54" strokeWidth="2.8" />
      )}

      {/* 입 */}
      {face === "laugh" ? (
        <path d="M42 59 Q50 74 58 59 Z" fill="#ff8fa3" strokeWidth="2.6" />
      ) : face === "kiss" ? (
        <path d="M48 57 q6 2.5 0 5 q6 2.5 0 5" strokeWidth="2.6" />
      ) : (
        <path d="M43 58 q3.5 4.5 7 0 q3.5 4.5 7 0" strokeWidth="2.6" />
      )}

      {/* 수염 · 볼 */}
      <path d="M7 55 L20 57 M8 63 L20 61 M93 55 L80 57 M92 63 L80 61" strokeWidth="2.2" />
      <ellipse cx="29" cy="63" rx="6.5" ry="4" fill={BLUSH} stroke="none" />
      <ellipse cx="71" cy="63" rx="6.5" ry="4" fill={BLUSH} stroke="none" />

      {paws && (
        <>
          <path d="M33 84 C33 75 46 75 46 84 Z" fill={base} />
          <path d="M54 84 C54 75 67 75 67 84 Z" fill={base} />
          <path d="M37.5 79 v3 M41.5 79 v3 M58.5 79 v3 M62.5 79 v3" strokeWidth="2" />
        </>
      )}
      {wave && (
        <>
          <ellipse cx="86" cy="38" rx="8" ry="9" fill={base} />
          <path d="M83 33 v3 M88 33 v3" strokeWidth="2" />
          <path d="M92 18 q5 5 5 11 M84 16 q3 2 4 6" strokeWidth="2.2" />
        </>
      )}
    </>
  );
}
