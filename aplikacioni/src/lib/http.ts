import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { AppError, isAppError, requireUser } from "./errors";
export async function api(fn: () => Promise<unknown>) {
  try { return NextResponse.json(await fn(), { headers: { "Cache-Control": "no-store" } }); }
  catch (e) {
    if (isAppError(e)) return NextResponse.json({ error: e.message }, { status: e.status });
    console.error("RideShare API:", e instanceof Error ? e.message : "Gabim");
    return NextResponse.json({ error: "Nuk u krye veprimi. Provo përsëri." }, { status: 503 });
  }
}
export async function identity() {
  const s = await auth();
  return { id: requireUser(s?.user?.id), name: s?.user?.name || "Shoferi" };
}
export async function body(req: Request): Promise<Record<string, unknown>> {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host || !req.headers.get("content-type")?.includes("application/json"))
    throw new AppError(403, "Kërkesë e palejuar.");
  const data = await req.json().catch(() => null);
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new AppError(400, "Të dhëna të pavlefshme.");
  return data;
}
export function validTime(v: unknown): string {
  if (typeof v !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(v)) throw new AppError(400, "Ora nuk është e vlefshme.");
  return v;
}
