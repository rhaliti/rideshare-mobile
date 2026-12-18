import { api, body, identity, validTime } from "@/lib/http";
import { getStore } from "@/lib/store";
import { AppError, validText } from "@/lib/errors";
export const dynamic = "force-dynamic";
export async function GET() { return api(async () => ({ udhetimet: await getStore().trips() })); }
export async function POST(req: Request) {
  return api(async () => {
    const b = await body(req); const u = await identity();
    if (!Number.isInteger(b.vende) || Number(b.vende) < 1 || Number(b.vende) > 8) throw new AppError(400, "Zgjidh 1–8 vende.");
    return getStore().createTrip(u.id, u.name, {
      nisja: validText(b.nisja), destinacioni: validText(b.destinacioni), ora: validTime(b.ora),
      vendtakimi: validText(b.vendtakimi), vende: Number(b.vende)
    });
  });
}
export async function PATCH(req: Request) {
  return api(async () => {
    const b = await body(req); const u = await identity();
    return getStore().updateTime(u.id, validText(b.id), validTime(b.ora));
  });
}
