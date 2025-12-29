"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function TileOpenClient({ token, idx }: { token: string; idx: string }) {
  const router = useRouter();
  const idxNum = Number(idx);

  useEffect(() => {
    if (Number.isNaN(idxNum)) return;

    const run = async () => {
      await fetch("/api/open", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, idx: idxNum }),
      });

      router.replace(`/c/${token}/reward/${idxNum}`);
    };

    run();
  }, [token, idxNum, router]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-50 via-white to-blue-50">
      <div className="text-center rounded-3xl border border-black/5 bg-white/70 px-6 py-5 shadow-sm">
        <div className="text-lg font-semibold mb-2">🎁 상자를 여는 중…</div>
        <div className="text-sm opacity-70">잠시만 기다려줘</div>
      </div>
    </main>
  );
}
