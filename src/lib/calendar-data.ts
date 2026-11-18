import { supabaseServer } from "@/lib/supabase-server";
import { DEMO_TOKEN, demoCalendar, demoTiles, demoOpened } from "@/lib/demo-data";

export const TILE_COUNT = 15;

export type Calendar = { id: string; title: string; recipient_name: string | null; theme_key: string };
export type Progress = { id: string; calendar_id: string; opened_tiles: number[] };
export type Tile = { idx: number; message: string; rewardImageUrl: string | null };

const BUCKET = "assets"; // Supabase Storage 버킷명
const SIGNED_SECONDS = 60 * 60; // 1 hour

/**
 * Supabase 환경변수가 없거나 DEMO_MODE=1 이면 데모 데이터로 동작한다.
 * (DB 없이 로컬에서 화면을 확인하거나 README 스크린샷을 만들 때 사용)
 */
export function isDemo(token: string) {
  const noSupabase = !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY;
  return token === DEMO_TOKEN && (noSupabase || process.env.DEMO_MODE === "1");
}

export function isValidIdx(idx: unknown): idx is number {
  return typeof idx === "number" && Number.isInteger(idx) && idx >= 1 && idx <= TILE_COUNT;
}

export async function getProgress(token: string): Promise<Progress | null> {
  if (isDemo(token)) return { id: "demo", calendar_id: demoCalendar.id, opened_tiles: Array.from(demoOpened) };

  const { data, error } = await supabaseServer()
    .from("progress")
    .select("id, calendar_id, opened_tiles")
    .eq("token", token)
    .single();
  if (error || !data) return null;
  return { ...data, opened_tiles: (data.opened_tiles ?? []) as number[] };
}

export async function getCalendar(token: string, calendarId: string): Promise<Calendar | null> {
  if (isDemo(token)) return demoCalendar;

  const { data, error } = await supabaseServer()
    .from("calendars")
    .select("id, title, recipient_name, theme_key")
    .eq("id", calendarId)
    .single();
  return error || !data ? null : data;
}

export async function openTile(token: string, progress: Progress, idx: number): Promise<number[] | null> {
  const opened = new Set(progress.opened_tiles);
  opened.add(idx);
  const list = Array.from(opened).sort((a, b) => a - b);

  if (isDemo(token)) {
    demoOpened.add(idx);
    return list;
  }

  const { error } = await supabaseServer()
    .from("progress")
    .update({ opened_tiles: list, updated_at: new Date().toISOString() })
    .eq("id", progress.id);
  return error ? null : list;
}

export async function getTile(token: string, calendarId: string, idx: number): Promise<Tile | null> {
  if (isDemo(token)) {
    const t = demoTiles[idx - 1];
    return t ? { idx, message: t.message, rewardImageUrl: t.image } : null;
  }

  const sb = supabaseServer();
  const { data: tile, error } = await sb
    .from("tiles")
    .select("idx, message, reward_image_path")
    .eq("calendar_id", calendarId)
    .eq("idx", idx)
    .single();
  if (error || !tile) return null;

  let rewardImageUrl: string | null = null;
  if (tile.reward_image_path) {
    const { data, error: sErr } = await sb.storage.from(BUCKET).createSignedUrl(tile.reward_image_path, SIGNED_SECONDS);
    if (sErr) throw new Error("reward image signed url failed");
    rewardImageUrl = data?.signedUrl ?? null;
  }
  return { idx: tile.idx, message: tile.message ?? "", rewardImageUrl };
}
