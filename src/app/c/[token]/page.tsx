// src/app/c/[token]/page.tsx
import Link from "next/link";
import CalendarShell from "./CalendarShell";
import { supabaseServer } from "@/lib/supabase-server";

type CalendarResp = {
  calendar: { id: string; title: string; recipient_name: string | null; theme_key: string };
  tiles: { idx: number; opened: boolean }[];
};

async function getCalendar(token: string): Promise<CalendarResp> {
  const sb = supabaseServer();

  // token으로 progress 조회
  const { data: prog, error: pErr } = await sb
    .from("progress")
    .select("calendar_id, opened_tiles")
    .eq("token", token)
    .single();

  if (pErr || !prog) throw new Error("invalid token");

  // calendar 정보 조회
  const { data: cal, error: cErr } = await sb
    .from("calendars")
    .select("id, title, recipient_name, theme_key")
    .eq("id", prog.calendar_id)
    .single();

  if (cErr || !cal) throw new Error("calendar not found");

  // tiles: 1~15 생성 + opened 반영
  const openedSet = new Set<number>((prog.opened_tiles ?? []) as number[]);
  const tiles = Array.from({ length: 15 }, (_, i) => {
    const idx = i + 1;
    return { idx, opened: openedSet.has(idx) };
  });

  return { calendar: cal, tiles };
}

function pastelBg(idx: number) {
  const arr = ["bg-pink-50", "bg-purple-100", "bg-blue-100", "bg-emerald-50", "bg-yellow-50"];
  return arr[(idx - 1) % arr.length];
}

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const data = await getCalendar(token);

  return (
    <CalendarShell token={token}>
      <main className="min-h-screen px-4 py-6 bg-gradient-to-b from-pink-50 via-white to-blue-50">
        <header className="mb-5">
          <div className="text-sm opacity-90">
            {data.calendar.recipient_name ? `For. 사랑하는 종민오빠` : "For you"}
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">HAPPY BIRTHDAY CALENDAR</h1>
          <p className="text-sm opacity-70 mt-4">🎁원하는 상자를 눌러봐🎁</p>
        </header>

        <section className="grid grid-cols-5 gap-3">
          {data.tiles.map((t) => {
            const idx = Number(t.idx);
            const opened = t.opened;

            return (
              <Link
                key={idx}
                href={`/c/${token}/tile/${idx}`}
                className={[
                  "relative aspect-square rounded-3xl border border-black/5",
                  "shadow-sm active:scale-[0.98] transition",
                  "flex items-center justify-center",
                  pastelBg(idx),
                  opened ? "opacity-80" : "opacity-100",
                ].join(" ")}
              >
                <div className="text-center">
                  <div className="text-lg font-semibold">{String(idx).padStart(2, "0")}</div>
                  <div className="text-[10px] opacity-60 mt-1">{opened ? "opened" : "tap"}</div>
                </div>

                {opened ? (
                  <div className="absolute top-2 right-2 text-[10px] px-2 py-1 rounded-full border border-black/10 bg-white/70">
                    OPENED
                  </div>
                ) : (
                  <div className="absolute bottom-2 right-2 text-lg opacity-70" aria-hidden>
                    🔒
                  </div>
                )}
              </Link>
            );
          })}
        </section>

        <footer className="mt-6 text-sm opacity-80">Tip: 이미 연 칸도 다시 눌러서 선물을 확인할 수 있어!</footer>
      </main>
    </CalendarShell>
  );
}
