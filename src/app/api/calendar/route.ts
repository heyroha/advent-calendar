import { NextRequest, NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase-server";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  if (!token) return NextResponse.json({ error: "token required" }, { status: 400 });

  const sb = supabaseServer();

  const { data: prog, error: pErr } = await sb
    .from("progress")
    .select("calendar_id, opened_tiles")
    .eq("token", token)
    .single();

  if (pErr || !prog) return NextResponse.json({ error: "invalid token" }, { status: 404 });

  const { data: cal, error: cErr } = await sb
    .from("calendars")
    .select("id, title, recipient_name, theme_key")
    .eq("id", prog.calendar_id)
    .single();

  if (cErr || !cal) return NextResponse.json({ error: "calendar not found" }, { status: 404 });

  const { data: tiles, error: tErr } = await sb
    .from("tiles")
    .select("idx")
    .eq("calendar_id", prog.calendar_id)
    .order("idx");

  if (tErr || !tiles) return NextResponse.json({ error: "tiles not found" }, { status: 404 });

  const openedSet = new Set<number>(prog.opened_tiles ?? []);
  const tileStates = tiles.map((t) => ({ idx: t.idx, opened: openedSet.has(t.idx) }));

  return NextResponse.json({ calendar: cal, tiles: tileStates });
}
