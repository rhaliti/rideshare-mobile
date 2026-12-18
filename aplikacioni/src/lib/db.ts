import "server-only";
import { neon } from "@neondatabase/serverless";
import { PgStore } from "./pg-store";
import type { Udhetim } from "./udhetimet";
const columns = 'id::text, nisja, destinacioni, ora, vendtakimi, vende, shofer_id AS "shoferId", shofer';
// Neon HTTP serves public reads. The inherited PostgreSQL pool handles transactions.
export class NeonStore extends PgStore {
  private sql: ReturnType<typeof neon>;
  constructor(url: string) { super(url); this.sql = neon(url); }
  async trips(): Promise<Udhetim[]> {
    return await this.sql.query("SELECT "+columns+" FROM udhetimet ORDER BY id") as Udhetim[];
  }
  async trip(id: string): Promise<Udhetim | undefined> {
    if (!/^\d{1,9}$/.test(id)) return undefined;
    const rows = await this.sql.query("SELECT "+columns+" FROM udhetimet WHERE id=$1",[id]) as Udhetim[];
    return rows[0];
  }
}
