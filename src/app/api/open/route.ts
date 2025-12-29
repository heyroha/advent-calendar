import { NextRequest, NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase-server";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const token = body?.token as string | undefined;
  const idx = body?.idx as number | undefined;

  if (!token || !idx) return NextResponse.json({ error: "token & idx required" }, { status: 400 });
  if (idx < 1 || idx > 15) return NextResponse.json({ error: "idx out of range" }, { status: 400 });

  const sb = supabaseServer();

  const { data: prog, error: pErr } = await sb
    .from("progress")
    .select("id, opened_tiles")
    .eq("token", token)
    .single();

  if (pErr || !prog) return NextResponse.json({ error: "invalid token" }, { status: 404 });

  const opened = new Set<number>(prog.opened_tiles ?? []);
  opened.add(idx);

  const { error: uErr } = await sb
    .from("progress")
    .update({ opened_tiles: Array.from(opened), updated_at: new Date().toISOString() })
    .eq("id", prog.id);

  if (uErr) return NextResponse.json({ error: "update failed" }, { status: 500 });

  return NextResponse.json({ ok: true, opened_tiles: Array.from(opened) });
}
