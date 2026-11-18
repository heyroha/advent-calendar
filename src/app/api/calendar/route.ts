import { NextRequest, NextResponse } from "next/server";
import { getCalendar, getProgress, tileCount } from "@/lib/calendar-data";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  if (!token) return NextResponse.json({ error: "token required" }, { status: 400 });

  const prog = await getProgress(token);
  if (!prog) return NextResponse.json({ error: "invalid token" }, { status: 404 });

  const cal = await getCalendar(token, prog.calendar_id);
  if (!cal) return NextResponse.json({ error: "calendar not found" }, { status: 404 });

  const openedSet = new Set(prog.opened_tiles);
  const tiles = Array.from({ length: tileCount(token) }, (_, i) => ({ idx: i + 1, opened: openedSet.has(i + 1) }));
  return NextResponse.json({ calendar: cal, tiles });
}
