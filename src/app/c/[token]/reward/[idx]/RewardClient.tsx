"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type TileResp = {
  idx: number;
  message: string;
  rewardImageUrl: string | null;
  qrImageUrl: string | null;
  error?: string;
};

export default function RewardClient({ token, idx }: { token: string; idx: string }) {
  const idxNum = useMemo(() => Number(idx), [idx]);

  // idx 자체가 잘못된 경우는 effect로 처리하지 말고 "렌더 단계에서" 처리
  const invalidIdx = Number.isNaN(idxNum);

  const [data, setData] = useState<TileResp | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(!invalidIdx);

  useEffect(() => {
    if (invalidIdx) return;

    let cancelled = false;

    const run = async () => {
      setLoading(true);
      setErr(null);
      setData(null);

      try {
        const res = await fetch(
          `/api/tile?token=${encodeURIComponent(token)}&idx=${idxNum}`,
          { cache: "no-store" }
        );

        const json = (await res.json().catch(() => ({}))) as TileResp;

        if (cancelled) return;

        if (!res.ok) {
          setErr(json?.error ?? `HTTP ${res.status}`);
          setLoading(false);
          return;
        }

        setData(json);
        setLoading(false);
      } catch (e: unknown) {
        if (cancelled) return;
        setErr(e instanceof Error ? e.message : String(e));
        setLoading(false);
      }
    };

    run();

    return () => {
      cancelled = true;
    };
  }, [token, idxNum, invalidIdx]);

  return (
    <main className="min-h-screen px-4 py-6 bg-gradient-to-b from-pink-50 via-white to-blue-50">
      <header className="mb-4">
        <div className="text-sm opacity-70">
          No. {invalidIdx ? "--" : String(idxNum).padStart(2, "0")}
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">🎉 내 뭉뭉 생일 축하해!</h1>
      </header>

      {invalidIdx ? (
        <section className="rounded-3xl border border-black/5 bg-white/70 p-5 shadow-sm">
          <div className="text-base font-medium">❌삐빅! 잘못된 접근이에요.❌</div>
          <div className="text-sm opacity-70 mt-2">유효하지 않은 상자 번호입니다.</div>
        </section>
      ) : loading ? (
        <section className="rounded-3xl border border-black/5 bg-white/70 p-5 shadow-sm">
          <div className="text-sm opacity-70">리워드를 불러오는 중…</div>
        </section>
      ) : err ? (
        <section className="rounded-3xl border border-black/5 bg-white/70 p-5 shadow-sm">
          <div className="text-base font-medium">아직 열리지 않은 상자예요.</div>
          <div className="text-sm opacity-70 mt-2">🏃‍➡️🏃‍♀️‍➡️🏃‍♂️‍➡️캘린더로 돌아가서 다른 상자를 열어보자🏃‍➡️🏃‍♀️‍➡️🏃‍♂️‍➡️</div>
          <div className="text-xs opacity-60 mt-3">error: {err}</div>
        </section>
      ) : data ? (
        <>
          <section className="rounded-3xl border border-black/5 bg-white/70 p-5 shadow-sm mb-4">
            <div className="text-base leading-relaxed whitespace-pre-wrap">{data.message}</div>
          </section>

          {data.rewardImageUrl && (
  <section className="rounded-3xl border border-black/5 bg-white/70 p-4 shadow-sm mb-4">
    <div className="flex justify-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={data.rewardImageUrl}
        alt="reward"
        className="rounded-2xl w-full max-w-[320px] sm:max-w-[360px] h-auto object-contain"
      />
    </div>
  </section>
)}


          {data.qrImageUrl && (
            <section className="rounded-3xl border border-black/5 bg-white/70 p-5 shadow-sm mb-6">
              <div className="text-sm opacity-80 mb-3">QR을 찍으면 선물을 확인할 수 있어.</div>
              <div className="inline-block bg-white p-3 rounded-2xl border border-black/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={data.qrImageUrl} alt="qr" className="w-44 h-44" />
              </div>
            </section>
          )}
        </>
      ) : (
        <section className="rounded-3xl border border-black/5 bg-white/70 p-5 shadow-sm">
          <div className="text-sm opacity-70">데이터가 없습니다.</div>
        </section>
      )}

      <Link
        href={`/c/${token}`}
        className="block w-full text-center rounded-3xl border border-black/5 bg-white/70 py-3 shadow-sm active:scale-[0.98] transition mt-6"
      >
        캘린더로 돌아가기
      </Link>
    </main>
  );
}
