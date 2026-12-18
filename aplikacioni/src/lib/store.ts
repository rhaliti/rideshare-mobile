import { MemoryStore } from "./memory-store";
import { PgStore } from "./pg-store";
import type { Store } from "./store-types";
const globals = globalThis as typeof globalThis & { rideStore?: Store };
export function getStore(): Store {
  if (!globals.rideStore) {
    if (process.env.DATABASE_URL) globals.rideStore = new PgStore(process.env.DATABASE_URL);
    else if (process.env.NODE_ENV !== "production" && process.env.DEMO_MODE === "1") globals.rideStore = new MemoryStore();
    else throw new Error("Konfiguro DATABASE_URL ose përdor DEMO_MODE=1 në zhvillim.");
  }
  return globals.rideStore;
}
