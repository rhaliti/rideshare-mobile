import { api, identity } from "@/lib/http";
import { getStore } from "@/lib/store";
export const dynamic = "force-dynamic";
export async function GET() {
  return api(async () => {
    const u = await identity(); const s = getStore();
    const [kerkesa, preferuarat, njoftimet, udhetimet] = await Promise.all([
      s.requests(u.id), s.favorites(u.id), s.notifications(u.id), s.trips()
    ]);
    return { user: u.id, kerkesa, preferuarat, njoftimet, udhetimet };
  });
}
