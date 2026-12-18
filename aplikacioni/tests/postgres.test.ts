import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { Pool } from "pg";
import { PgStore } from "../src/lib/pg-store";
import { AppError } from "../src/lib/errors";
const url = process.env.TEST_DATABASE_URL;
test("PostgreSQL: transaksionet, autorizimi dhe vendi i fundit", { skip: !url }, async () => {
  const schema = "test_"+randomUUID().replaceAll("-","");
  const admin = new Pool({ connectionString: url });
  const c = await admin.connect();
  let store: PgStore | undefined;
  try {
    await c.query('CREATE SCHEMA "'+schema+'"');
    await c.query('SET search_path TO "'+schema+'"');
    await c.query(await readFile("schema.sql","utf8"));
    const scoped = new URL(url!); scoped.searchParams.set("options","-c search_path="+schema);
    store = new PgStore(scoped.toString());
    const a = await store.request("a","2","Stacioni");
    const b = await store.request("b","2","Stacioni");
    await assert.rejects(store.decide("other",a.id,"accepted"), e => e instanceof AppError && e.status === 403);
    const results = await Promise.allSettled([store.decide("demo-driver",a.id,"accepted"),store.decide("demo-driver",b.id,"accepted")]);
    assert.equal(results.filter(r => r.status === "fulfilled").length,1);
    const winner = results.find(r => r.status === "fulfilled");
    assert.ok(winner && winner.status === "fulfilled");
    await store.decide("demo-driver",winner.value.id,"accepted");
    assert.equal((await store.trip("2"))?.vende,0);
    const notices = await store.notifications(winner.value.udhetarId);
    assert.equal(notices.length,1);
    await store.read(winner.value.udhetarId,notices[0].id);
    assert.equal((await store.notifications(winner.value.udhetarId))[0].lexuar,true);
    await store.favorite("a","1"); await store.favorite("a","1");
    assert.deepEqual(await store.favorites("a"),["1"]);
  } finally {
    if (store) await store.close();
    await c.query("SET search_path TO public");
    await c.query('DROP SCHEMA IF EXISTS "'+schema+'" CASCADE');
    c.release(); await admin.end();
  }
});
