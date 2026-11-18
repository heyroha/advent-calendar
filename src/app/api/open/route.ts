import { NextRequest, NextResponse } from "next/server";
import { getProgress, isValidIdx, openTile } from "@/lib/calendar-data";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const token = body?.token as string | undefined;
  const idx = body?.idx as unknown;

  if (!token || idx === undefined) return NextResponse.json({ error: "token & idx required" }, { status: 400 });
  if (!isValidIdx(token, idx)) return NextResponse.json({ error: "idx out of range" }, { status: 400 });

  const prog = await getProgress(token);
  if (!prog) return NextResponse.json({ error: "invalid token" }, { status: 404 });

  const opened = await openTile(token, prog, idx);
  if (!opened) return NextResponse.json({ error: "update failed" }, { status: 500 });

  return NextResponse.json({ ok: true, opened_tiles: opened });
}
