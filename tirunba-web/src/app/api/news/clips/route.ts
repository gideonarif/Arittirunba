import { NextResponse } from "next/server";

const MAX_CLIP_SECONDS = 60;

type ClipRequestBody = {
  video_url?: unknown;
  start_time?: unknown;
  end_time?: unknown;
  add_watermark?: unknown;
};

function asNumber(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  return value;
}

export async function POST(request: Request) {
  let body: ClipRequestBody;
  try {
    body = (await request.json()) as ClipRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const videoUrl = typeof body.video_url === "string" ? body.video_url.trim() : "";
  const startTime = asNumber(body.start_time);
  const endTime = asNumber(body.end_time);

  if (!videoUrl) {
    return NextResponse.json({ error: "video_url is required." }, { status: 400 });
  }
  if (startTime == null || endTime == null) {
    return NextResponse.json({ error: "start_time and end_time are required numbers." }, { status: 400 });
  }
  if (startTime < 0 || endTime <= startTime) {
    return NextResponse.json({ error: "Invalid clip range." }, { status: 400 });
  }
  if (endTime - startTime > MAX_CLIP_SECONDS) {
    return NextResponse.json({ error: `Clip length cannot exceed ${MAX_CLIP_SECONDS} seconds.` }, { status: 400 });
  }

  // Mock clip processor: production should call FFmpeg/media service and return a persisted file URL.
  const url = new URL(videoUrl, "https://example.com");
  url.searchParams.set("clip_start", String(Math.floor(startTime)));
  url.searchParams.set("clip_end", String(Math.floor(endTime)));
  if (body.add_watermark === true) url.searchParams.set("watermark", "tirunba");

  return NextResponse.json({
    ok: true,
    clip_url: url.toString(),
    start_time: startTime,
    end_time: endTime,
    duration: endTime - startTime,
  });
}

