import { api, body, identity } from "@/lib/http";
import { getStore } from "@/lib/store";
import { AppError, validText } from "@/lib/errors";
export async function POST(req: Request) {
  return api(async () => {
    const b = await body(req); const u = await identity();
    return getStore().request(u.id, validText(b.udhetimId), validText(b.vendtakimi));
  });
}
export async function PATCH(req: Request) {
  return api(async () => {
    const b = await body(req); const u = await identity();
    if (b.decision !== "accepted" && b.decision !== "rejected") throw new AppError(400, "Përgjigje e pavlefshme.");
    return getStore().decide(u.id, validText(b.id), b.decision);
  });
}
