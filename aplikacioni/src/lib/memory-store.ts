import { randomUUID } from "node:crypto";
import { AppError } from "./errors";
import { udhetimet, type Kerkese, type Njoftim, type Udhetim } from "./udhetimet";
import type { Store, Decision, NewTrip } from "./store-types";
export class MemoryStore implements Store {
  private rides = udhetimet.map(t => ({ ...t }));
  private orders: Kerkese[] = [];
  private stars = new Map<string, Set<string>>();
  private notices: (Njoftim & { user: string })[] = [];
  async trips() { return this.rides.map(t => ({ ...t })); }
  async trip(id: string) { const t = this.rides.find(t => t.id === id); return t && { ...t }; }
  async createTrip(user: string, name: string, input: NewTrip) {
    const t = { ...input, id: String(this.rides.length + 1), shoferId: user, shofer: name };
    this.rides.push(t); return { ...t };
  }
  async updateTime(user: string, trip: string, time: string) {
    const t = this.rides.find(t => t.id === trip);
    if (!t) throw new AppError(404, "Udhëtimi nuk u gjet.");
    if (t.shoferId !== user) throw new AppError(403, "Vetëm shoferi pronar mund ta ndryshojë orën.");
    t.ora = time; return { ...t };
  }
  async request(user: string, trip: string, meeting: string) {
    const t = this.rides.find(t => t.id === trip);
    if (!t) throw new AppError(404, "Udhëtimi nuk u gjet.");
    if (t.shoferId === user) throw new AppError(403, "Nuk mund të kërkosh vend te udhëtimi yt.");
    const old = this.orders.find(r => r.udhetimId === trip && r.udhetarId === user);
    if (old) return { ...old };
    if (!t.vende) throw new AppError(409, "Nuk ka vende të lira.");
    const r: Kerkese = { id: randomUUID(), udhetimId: trip, udhetarId: user, vendtakimi: meeting, status: "pending" };
    this.orders.push(r); return { ...r };
  }
  async requests(user: string) {
    return this.orders.filter(r => r.udhetarId === user || this.rides.some(t => t.id === r.udhetimId && t.shoferId === user)).map(r => ({ ...r }));
  }
  async decide(user: string, id: string, decision: Decision) {
    const r = this.orders.find(r => r.id === id);
    if (!r) throw new AppError(404, "Kërkesa nuk u gjet.");
    const t = this.rides.find(t => t.id === r.udhetimId)!;
    if (t.shoferId !== user) throw new AppError(403, "Vetëm shoferi pronar mund të përgjigjet.");
    if (r.status === decision) return { ...r };
    if (r.status !== "pending") throw new AppError(409, "Kërkesa ka marrë përgjigje.");
    if (decision === "accepted") {
      if (!t.vende) throw new AppError(409, "Nuk ka vende të lira.");
      t.vende--;
    }
    r.status = decision;
    this.notices.push({ id: randomUUID(), kerkeseId: id, lexuar: false, status: decision, user: r.udhetarId });
    return { ...r };
  }
  async favorites(user: string) { return [...(this.stars.get(user) ?? [])]; }
  async favorite(user: string, trip: string) {
    if (!this.rides.some(t => t.id === trip)) throw new AppError(404, "Udhëtimi nuk u gjet.");
    const s = this.stars.get(user) ?? new Set<string>(); s.add(trip); this.stars.set(user, s);
  }
  async notifications(user: string) {
    return this.notices.filter(n => n.user === user).map(({ user: _user, ...n }) => n);
  }
  async read(user: string, id: string) {
    const n = this.notices.find(n => n.id === id && n.user === user);
    if (!n) throw new AppError(404, "Njoftimi nuk u gjet.");
    n.lexuar = true;
  }
}
