"use client";

import { useEffect } from "react";
import type { Tile } from "@/lib/calendar-data";

/** 상자에서 나온 선물 카드: 메시지 + 기프티콘(이미지 · 링크) */
export default function GiftModal({
  gift,
  remaining,
  onClose,
}: {
  gift: Tile;
  remaining: number;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const hasGifticon = Boolean(gift.image || gift.link);

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={`${gift.idx}번 선물`}>
      <div className="modal-card gift-card text-center" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-2">
          <span className="tag">No. {String(gift.idx).padStart(2, "0")}</span>
          <button type="button" onClick={onClose} aria-label="닫기" className="text-2xl leading-none px-1">
            ✕
          </button>
        </div>

        <div className="modal-emoji my-3">{gift.emoji}</div>
        {gift.title && <h2 className="text-3xl mb-2">{gift.title}</h2>}
        <p className="text-lg leading-relaxed whitespace-pre-wrap text-[var(--ink-soft)]">{gift.message}</p>

        {hasGifticon && (
          <section className="coupon mt-5 text-left">
            <div className="text-center text-base mb-2">🎟️ 기프티콘이 들어 있어!</div>
            {gift.image && (
              <>
                {/* 기프티콘 이미지는 외부 URL 도 허용하므로 next/image 대신 img 를 쓴다 */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={gift.image}
                  alt={gift.title ? `${gift.title} 기프티콘` : "기프티콘"}
                  className="mx-auto w-full max-w-[200px] rounded-xl border-2 border-[var(--ink)] bg-white"
                />
                <p className="text-center text-sm text-[var(--ink-soft)] mt-2">이미지를 꾹 누르면 저장할 수 있어요</p>
              </>
            )}
            {gift.link && (
              <a href={gift.link} target="_blank" rel="noopener noreferrer" className="btn btn-pink mt-3">
                🎁 {gift.linkLabel ?? "기프티콘 받으러 가기"}
              </a>
            )}
          </section>
        )}

        <button type="button" onClick={onClose} className="btn btn-yellow mt-5">
          {remaining > 0 ? `다음 상자 열기 💛 (${remaining}개 남음)` : "모든 선물 끝! 🎉"}
        </button>
      </div>
    </div>
  );
}
