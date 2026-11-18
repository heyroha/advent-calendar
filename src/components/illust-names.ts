// 서버 코드(설정 · API)에서도 쓰는 일러스트 이름 목록 ("use client" 파일과 분리)
export const ILLUST_NAMES = [
  "cat-calico",
  "cat-orange",
  "cat-gray",
  "cat-wave",
  "cat-laugh",
  "cat-kiss",
  "cat-cake",
  "cake",
  "strawberry",
  "sakura",
  "tulips",
  "hearts",
  "clover",
  "gift",
  "balloon",
  "coffee",
  "sparkles",
  "flowers",
  "letter",
  "icecream",
  "star",
  "music",
  "cherry",
] as const;

export type IllustName = (typeof ILLUST_NAMES)[number];

export function isIllustName(v: unknown): v is IllustName {
  return typeof v === "string" && (ILLUST_NAMES as readonly string[]).includes(v);
}
