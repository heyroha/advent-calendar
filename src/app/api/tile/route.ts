import { NextRequest, NextResponse } from "next/server";
import { getProgress, getTile, isConfigToken, isValidIdx } from "@/lib/calendar-data";

export async function GET(req: NextRequest) {
  try {
    const token = req.nextUrl.searchParams.get("token");
    const idx = Number(req.nextUrl.searchParams.get("idx"));

    if (!token) return NextResponse.json({ error: "token required" }, { status: 400 });
    if (!isValidIdx(token, idx)) return NextResponse.json({ error: "idx required" }, { status: 400 });

    const prog = await getProgress(token);
    if (!prog) return NextResponse.json({ error: "invalid token" }, { status: 404 });

    // DB 모드: 아직 열지 않은 상자는 내용을 돌려주지 않는다
    // (설정 파일 모드는 열림 기록이 브라우저에 있어 서버에서 확인하지 않는다)
    if (!isConfigToken(token) && !prog.opened_tiles.includes(idx)) {
      return NextResponse.json({ error: "tile not opened yet" }, { status: 403 });
    }

    const tile = await getTile(token, prog.calendar_id, idx);
    if (!tile) return NextResponse.json({ error: "tile not found" }, { status: 404 });

    return NextResponse.json(tile, { headers: { "Cache-Control": "no-store" } });
  } catch (e: unknown) {
    // DB 오류 상세(테이블·버킷 경로 등)는 클라이언트에 노출하지 않고 서버 로그로만 남긴다
    console.error(e);
    return NextResponse.json({ error: "server error" }, { status: 500 });
  }
}
