import { NextRequest, NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase-server";

function errorMessage(e: unknown) {
  return e instanceof Error ? e.message : String(e);
}

const BUCKET = "assets"; // 본인 Storage 버킷명과 동일해야 함
const SIGNED_SECONDS = 60 * 60; // 1 hour

export async function GET(req: NextRequest) {
  try {
    const token = req.nextUrl.searchParams.get("token");
    const idxStr = req.nextUrl.searchParams.get("idx");

    if (!token) return NextResponse.json({ error: "token required" }, { status: 400 });

    const idx = Number(idxStr);
    if (!idxStr || Number.isNaN(idx) || !Number.isFinite(idx)) {
      return NextResponse.json({ error: "idx required" }, { status: 400 });
    }

    const sb = supabaseServer();

    // token -> progress 조회
    const { data: prog, error: pErr } = await sb
      .from("progress")
      .select("calendar_id, opened_tiles")
      .eq("token", token)
      .single();

    if (pErr || !prog) {
      return NextResponse.json({ error: "invalid token", detail: pErr }, { status: 404 });
    }

    // 열림 체크
    const openedSet = new Set<number>(prog.opened_tiles ?? []);
    if (!openedSet.has(idx)) {
      return NextResponse.json({ error: "tile not opened yet" }, { status: 403 });
    }

    // tiles 조회 (QR 컬럼 절대 사용 X)
    const { data: tile, error: tErr } = await sb
      .from("tiles")
      .select("idx, message, reward_image_path")
      .eq("calendar_id", prog.calendar_id)
      .eq("idx", idx)
      .single();

    if (tErr || !tile) {
      return NextResponse.json(
        { error: "tile not found", calendar_id: prog.calendar_id, idx, detail: tErr },
        { status: 404 }
      );
    }

    // 이미지 signed url
    let rewardImageUrl: string | null = null;

    if (tile.reward_image_path) {
  const { data, error } = await sb.storage.from(BUCKET).createSignedUrl(tile.reward_image_path, SIGNED_SECONDS);
  if (error) {
    return NextResponse.json(
      {
        error: "reward image signed url failed",
        bucket: BUCKET,
        path: tile.reward_image_path,
        detail: error,
      },
      { status: 500 }
    );
  }
  rewardImageUrl = data?.signedUrl ?? null;
}


    return NextResponse.json({
      idx: tile.idx,
      message: tile.message ?? "",
      rewardImageUrl,
    });
  } catch (e: unknown) {
    return NextResponse.json({ error: "server crash", message: errorMessage(e) }, { status: 500 });
  }
}
