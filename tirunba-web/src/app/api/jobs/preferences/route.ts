import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  parseStoredJobPreferences,
  validateJobPreferencesDraft,
  type JobPreferences,
} from "@/lib/job-preferences";

const COOKIE_NAME = "tirunba_job_prefs";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function encodePrefs(p: JobPreferences): string {
  return encodeURIComponent(JSON.stringify(p));
}

function decodePrefs(raw: string): JobPreferences | null {
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as unknown;
    return parseStoredJobPreferences(parsed);
  } catch {
    return null;
  }
}

export async function GET() {
  const jar = await cookies();
  const raw = jar.get(COOKIE_NAME)?.value;
  if (!raw) {
    return NextResponse.json({ preferences: null as JobPreferences | null });
  }
  const preferences = decodePrefs(raw);
  return NextResponse.json({ preferences });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Expected JSON object." }, { status: 400 });
  }

  const o = body as Record<string, unknown>;
  let targetJobTitlesRaw = "";
  if (typeof o.targetJobTitlesRaw === "string") {
    targetJobTitlesRaw = o.targetJobTitlesRaw;
  } else if (Array.isArray(o.targetJobTitles)) {
    targetJobTitlesRaw = (o.targetJobTitles as unknown[])
      .filter((x): x is string => typeof x === "string")
      .join(", ");
  } else if (typeof o.targetJobTitles === "string") {
    targetJobTitlesRaw = o.targetJobTitles;
  }

  let minSalaryEtbRaw = "";
  if (typeof o.minSalaryEtbRaw === "string") {
    minSalaryEtbRaw = o.minSalaryEtbRaw;
  } else if (typeof o.minSalaryEtb === "number" && Number.isFinite(o.minSalaryEtb)) {
    minSalaryEtbRaw = String(Math.max(0, Math.floor(o.minSalaryEtb)));
  }

  const draft = {
    currentJobTitle: typeof o.currentJobTitle === "string" ? o.currentJobTitle : "",
    targetJobTitlesRaw,
    minSalaryEtbRaw,
    preferredJobTypes: Array.isArray(o.preferredJobTypes)
      ? o.preferredJobTypes.filter((x): x is string => typeof x === "string")
      : [],
    preferredWorkModes: Array.isArray(o.preferredWorkModes)
      ? o.preferredWorkModes.filter((x): x is "remote" | "onsite" | "hybrid" => x === "remote" || x === "onsite" || x === "hybrid")
      : [],
  };

  const validated = validateJobPreferencesDraft(draft);
  if (!validated.ok) {
    return NextResponse.json({ error: "Validation failed.", details: validated.errors }, { status: 400 });
  }

  const preferences: JobPreferences = {
    ...validated.preferences,
    updatedAt: new Date().toISOString(),
    accountKey: typeof o.accountKey === "string" ? o.accountKey.slice(0, 128) : undefined,
  };

  const res = NextResponse.json({ ok: true, preferences });
  res.cookies.set(COOKIE_NAME, encodePrefs(preferences), {
    path: "/",
    maxAge: COOKIE_MAX_AGE,
    sameSite: "lax",
    httpOnly: false,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true, preferences: null as JobPreferences | null });
  res.cookies.set(COOKIE_NAME, "", { path: "/", maxAge: 0, sameSite: "lax" });
  return res;
}
