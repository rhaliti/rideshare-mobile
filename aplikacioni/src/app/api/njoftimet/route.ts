import { api, body, identity } from "@/lib/http";
import { getStore } from "@/lib/store";
import { validText } from "@/lib/errors";
export async function PATCH(req: Request) {
  return api(async () => {
    const b = await body(req); const u = await identity();
    await getStore().read(u.id, validText(b.id)); return { ok: true };
  });
}
