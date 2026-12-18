import { randomUUID } from "node:crypto";
import { Pool, type PoolClient } from "pg";
import { AppError } from "./errors";
import type { Kerkese, Njoftim, Udhetim } from "./udhetimet";
import type { Store, Decision, NewTrip } from "./store-types";
const rideCols = 'id::text, nisja, destinacioni, ora, vendtakimi, vende, shofer_id AS "shoferId", shofer';
const reqCols = 'id::text, udhetim_id::text AS "udhetimId", udhetar_id AS "udhetarId", vendtakimi, status';
export class PgStore implements Store {
  private pool: Pool;
  constructor(url: string) { this.pool = new Pool({ connectionString: url, max: 5 }); }
  async close() { await this.pool.end(); }
  async trips(): Promise<Udhetim[]> {
    return (await this.pool.query('SELECT '+rideCols+' FROM udhetimet ORDER BY id')).rows;
  }
  async trip(id: string): Promise<Udhetim | undefined> {
    if (!/^\d{1,9}$/.test(id)) return undefined;
    return (await this.pool.query('SELECT '+rideCols+' FROM udhetimet WHERE id=$1',[id])).rows[0];
  }
  async createTrip(user: string, name: string, t: NewTrip): Promise<Udhetim> {
    return (await this.pool.query('INSERT INTO udhetimet(nisja,destinacioni,ora,vendtakimi,vende,shofer_id,shofer) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING '+rideCols,
      [t.nisja,t.destinacioni,t.ora,t.vendtakimi,t.vende,user,name])).rows[0];
  }
  async updateTime(user: string, trip: string, time: string): Promise<Udhetim> {
    if (!/^\d{1,9}$/.test(trip) || !(await this.trip(trip))) throw new AppError(404, "Udhëtimi nuk u gjet.");
    const t = (await this.pool.query('UPDATE udhetimet SET ora=$1 WHERE id=$2 AND shofer_id=$3 RETURNING '+rideCols,[time,trip,user])).rows[0];
    if (!t) throw new AppError(403, "Vetëm shoferi pronar mund ta ndryshojë orën.");
    return t;
  }
  private async transaction<T>(fn: (c: PoolClient) => Promise<T>): Promise<T> {
    const c = await this.pool.connect();
    try { await c.query("BEGIN"); const value = await fn(c); await c.query("COMMIT"); return value; }
    catch (e) { await c.query("ROLLBACK"); throw e; }
    finally { c.release(); }
  }
  async request(user: string, trip: string, meeting: string): Promise<Kerkese> {
    if (!/^\d{1,9}$/.test(trip)) throw new AppError(404, "Udhëtimi nuk u gjet.");
    return this.transaction(async c => {
      const t = (await c.query('SELECT '+rideCols+' FROM udhetimet WHERE id=$1 FOR UPDATE',[trip])).rows[0] as Udhetim | undefined;
      if (!t) throw new AppError(404, "Udhëtimi nuk u gjet.");
      if (t.shoferId === user) throw new AppError(403, "Nuk mund të kërkosh vend te udhëtimi yt.");
      const old = (await c.query('SELECT '+reqCols+' FROM kerkesat WHERE udhetim_id=$1 AND udhetar_id=$2',[trip,user])).rows[0];
      if (old) return old;
      if (!t.vende) throw new AppError(409, "Nuk ka vende të lira.");
      return (await c.query('INSERT INTO kerkesat(id,udhetim_id,udhetar_id,vendtakimi,status) VALUES($1,$2,$3,$4,\'pending\') RETURNING '+reqCols,
        [randomUUID(),trip,user,meeting])).rows[0];
    });
  }
  async requests(user: string): Promise<Kerkese[]> {
    return (await this.pool.query('SELECT '+reqCols+' FROM kerkesat WHERE udhetar_id=$1 OR udhetim_id IN (SELECT id FROM udhetimet WHERE shofer_id=$1) ORDER BY id',[user])).rows;
  }
  async decide(user: string, id: string, decision: Decision): Promise<Kerkese> {
    if (!/^[0-9a-f-]{36}$/i.test(id)) throw new AppError(404, "Kërkesa nuk u gjet.");
    return this.transaction(async c => {
      const ref = (await c.query('SELECT udhetim_id FROM kerkesat WHERE id=$1',[id])).rows[0];
      if (!ref) throw new AppError(404, "Kërkesa nuk u gjet.");
      // Lock the trip first so competing acceptances serialize on the same row.
      const t = (await c.query('SELECT '+rideCols+' FROM udhetimet WHERE id=$1 FOR UPDATE',[ref.udhetim_id])).rows[0] as Udhetim;
      const r = (await c.query('SELECT '+reqCols+' FROM kerkesat WHERE id=$1 FOR UPDATE',[id])).rows[0] as Kerkese;
      if (t.shoferId !== user) throw new AppError(403, "Vetëm shoferi pronar mund të përgjigjet.");
      if (r.status === decision) return r;
      if (r.status !== "pending") throw new AppError(409, "Kërkesa ka marrë përgjigje.");
      if (decision === "accepted") {
        if (!t.vende) throw new AppError(409, "Nuk ka vende të lira.");
        await c.query('UPDATE udhetimet SET vende=vende-1 WHERE id=$1',[t.id]);
      }
      await c.query('UPDATE kerkesat SET status=$1 WHERE id=$2',[decision,id]);
      await c.query('INSERT INTO njoftimet(id,kerkese_id,user_id) VALUES($1,$2,$3) ON CONFLICT (kerkese_id) DO NOTHING',
        [randomUUID(),id,r.udhetarId]);
      return { ...r, status: decision };
    });
  }
  async favorites(user: string): Promise<string[]> {
    return (await this.pool.query('SELECT udhetim_id::text AS id FROM preferuarat WHERE user_id=$1',[user])).rows.map(r => r.id);
  }
  async favorite(user: string, trip: string) {
    if (!(await this.trip(trip))) throw new AppError(404, "Udhëtimi nuk u gjet.");
    await this.pool.query('INSERT INTO preferuarat(user_id,udhetim_id) VALUES($1,$2) ON CONFLICT DO NOTHING',[user,trip]);
  }
  async notifications(user: string): Promise<Njoftim[]> {
    return (await this.pool.query('SELECT n.id::text, n.kerkese_id::text AS "kerkeseId", n.lexuar, k.status FROM njoftimet n JOIN kerkesat k ON k.id=n.kerkese_id WHERE n.user_id=$1',[user])).rows;
  }
  async read(user: string, id: string) {
    if (!/^[0-9a-f-]{36}$/i.test(id)) throw new AppError(404, "Njoftimi nuk u gjet.");
    const result = await this.pool.query('UPDATE njoftimet SET lexuar=true WHERE id=$1 AND user_id=$2',[id,user]);
    if (!result.rowCount) throw new AppError(404, "Njoftimi nuk u gjet.");
  }
}
