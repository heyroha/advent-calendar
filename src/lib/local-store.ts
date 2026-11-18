"use client";

import { useSyncExternalStore } from "react";

// localStorage 값을 React 상태처럼 구독한다.
// 서버 렌더링에서는 undefined 를 돌려줘 "아직 모름" 상태를 구분할 수 있다.
const EVT = "local-store-change";

function subscribe(cb: () => void) {
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVT, cb);
    window.removeEventListener("storage", cb);
  };
}

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function useLocalValue(key: string): string | null | undefined {
  return useSyncExternalStore(
    subscribe,
    () => read(key),
    () => undefined
  );
}

export function setLocalValue(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // 사파리 개인 정보 보호 모드 등 저장소를 못 쓰면 이번 방문 동안만 유지된다
  }
  window.dispatchEvent(new Event(EVT));
}

export const introKey = (token: string) => `intro_seen_${token}`;
export const openedKey = (token: string) => `opened_${token}`;
export const giftInfoKey = (token: string) => `gift_info_${token}`;

/** 연 문 안에 보여 줄 일러스트 · 문 뒷면 제목을 기억해 둔다 */
export type GiftInfo = { icon: string; title: string | null };

export function parseGiftInfo(raw: string | null | undefined): Record<number, GiftInfo> {
  try {
    const v = JSON.parse(raw ?? "{}");
    return v && typeof v === "object" && !Array.isArray(v) ? v : {};
  } catch {
    return {};
  }
}

export function parseOpened(raw: string | null | undefined): number[] {
  try {
    const v = JSON.parse(raw ?? "[]");
    return Array.isArray(v) ? v.filter((n) => Number.isInteger(n)) : [];
  } catch {
    return [];
  }
}
