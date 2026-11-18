import { supabaseServer } from "@/lib/supabase-server";
import { birthday, type Gift } from "@/gifts.config";
import { isIllustName, type IllustName } from "@/components/illust-names";

/** Supabase 로 운영할 때의 상자 개수 */
export const DB_TILE_COUNT = 15;

export type Calendar = { id: string; title: string; recipient_name: string | null };
export type Progress = { id: string; calendar_id: string; opened_tiles: number[] };
/** 상자 하나를 열었을 때 보여 줄 선물 */
export type Tile = {
  idx: number;
  icon: IllustName;
  message: string;
  title: string | null;
  image: string | null;
  link: string | null;
  linkLabel: string | null;
};

const BUCKET = "assets"; // Supabase Storage 버킷명
const SIGNED_SECONDS = 60 * 60; // 1 hour

/**
 * gifts.config.ts 의 token 으로 들어오면 설정 파일의 선물을 쓴다 (DB 불필요).
 * 그 밖의 token 은 Supabase 에서 찾는다.
 */
export function isConfigToken(token: string) {
  return token === birthday.token;
}

export function tileCount(token: string) {
  return isConfigToken(token) ? birthday.gifts.length : DB_TILE_COUNT;
}

export function isValidIdx(token: string, idx: unknown): idx is number {
  return typeof idx === "number" && Number.isInteger(idx) && idx >= 1 && idx <= tileCount(token);
}

/** 설정 파일 모드는 열림 기록을 브라우저(localStorage)에 두므로 서버 기록은 비어 있다 */
export async function getProgress(token: string): Promise<Progress | null> {
  if (isConfigToken(token)) return { id: "config", calendar_id: "config", opened_tiles: [] };
  // Supabase 를 설정하지 않았으면 없는 주소로 본다 (404)
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) return null;

  const { data, error } = await supabaseServer()
    .from("progress")
    .select("id, calendar_id, opened_tiles")
    .eq("token", token)
    .single();
  if (error || !data) return null;
  return { ...data, opened_tiles: (data.opened_tiles ?? []) as number[] };
}

export async function getCalendar(token: string, calendarId: string): Promise<Calendar | null> {
  if (isConfigToken(token)) {
    return { id: "config", title: birthday.title, recipient_name: birthday.recipientName || null };
  }

  const { data, error } = await supabaseServer()
    .from("calendars")
    .select("id, title, recipient_name")
    .eq("id", calendarId)
    .single();
  return error || !data ? null : data;
}

export async function openTile(token: string, progress: Progress, idx: number): Promise<number[] | null> {
  const list = Array.from(new Set([...progress.opened_tiles, idx])).sort((a, b) => a - b);
  if (isConfigToken(token)) return list;

  const { error } = await supabaseServer()
    .from("progress")
    .update({ opened_tiles: list, updated_at: new Date().toISOString() })
    .eq("id", progress.id);
  return error ? null : list;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : null);
/** 링크는 http(s) 만 허용한다 (javascript: 같은 주소 차단) */
const httpUrl = (v: unknown) => {
  const s = str(v);
  return s && /^https?:\/\//i.test(s) ? s : null;
};

export async function getTile(token: string, calendarId: string, idx: number): Promise<Tile | null> {
  if (isConfigToken(token)) {
    const g: Gift | undefined = birthday.gifts[idx - 1];
    if (!g) return null;
    return {
      idx,
      icon: g.icon,
      message: g.message,
      title: str(g.title),
      image: str(g.image),
      link: httpUrl(g.link),
      linkLabel: str(g.linkLabel),
    };
  }

  const sb = supabaseServer();
  // icon · title · gift_url · gift_label 은 선택 컬럼이라 * 로 읽는다 (없어도 동작)
  const { data: tile, error } = await sb
    .from("tiles")
    .select("*")
    .eq("calendar_id", calendarId)
    .eq("idx", idx)
    .single();
  if (error || !tile) return null;

  let image = str(tile.reward_image_path);
  if (image && !/^https?:\/\//.test(image)) {
    const { data, error: sErr } = await sb.storage.from(BUCKET).createSignedUrl(image, SIGNED_SECONDS);
    if (sErr) throw new Error("reward image signed url failed");
    image = data?.signedUrl ?? null;
  }
  return {
    idx,
    icon: isIllustName(tile.icon) ? tile.icon : "gift",
    message: tile.message ?? "",
    title: str(tile.title),
    image,
    link: httpUrl(tile.gift_url),
    linkLabel: str(tile.gift_label),
  };
}
