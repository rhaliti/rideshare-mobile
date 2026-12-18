import test from "node:test";
import assert from "node:assert/strict";
import { MemoryStore } from "../src/lib/memory-store";
import { AppError, requireUser, validText } from "../src/lib/errors";
const hasStatus = (status: number) => (e: unknown) => e instanceof AppError && e.status === status;
test("lista ka tri udhëtime dhe ID e panjohur mungon", async () => {
  const s = new MemoryStore();
  assert.equal((await s.trips()).length, 3);
  assert.equal((await s.trip("2"))?.vendtakimi, "Stacioni kryesor");
  assert.equal(await s.trip("99"), undefined);
  assert.equal((await s.trip("3"))?.vende, 0);
});
test("kërkesa mbetet në pritje dhe përsëritja kthen të njëjtin ID", async () => {
  const s = new MemoryStore();
  const a = await s.request("demo-passenger","1","Stacioni");
  const b = await s.request("demo-passenger","1","Stacioni");
  assert.equal(a.id,b.id); assert.equal(a.status,"pending");
  assert.equal((await s.trip("1"))?.vende,2);
  await assert.rejects(s.request("demo-passenger","3","Qendra"),hasStatus(409));
});
test("vetëm pronari ndryshon orën ose pranon kërkesën", async () => {
  const s = new MemoryStore();
  const r = await s.request("demo-passenger","1","Stacioni");
  await assert.rejects(s.updateTime("other","1","08:25"),hasStatus(403));
  await assert.rejects(s.decide("other",r.id,"accepted"),hasStatus(403));
  assert.equal((await s.trip("1"))?.ora,"08:00");
  assert.equal((await s.updateTime("demo-driver","1","08:25")).ora,"08:25");
  assert.equal((await s.requests("other")).length,0);
});
test("pranimi dhe njoftimi janë idempotentë", async () => {
  const s = new MemoryStore();
  const r = await s.request("demo-passenger","1","Stacioni");
  assert.equal((await s.decide("demo-driver",r.id,"accepted")).status,"accepted");
  await s.decide("demo-driver",r.id,"accepted");
  assert.equal((await s.trip("1"))?.vende,1);
  const ns = await s.notifications("demo-passenger"); assert.equal(ns.length,1);
  assert.equal(ns[0].lexuar,false);
  await assert.rejects(s.read("other",ns[0].id),hasStatus(404));
  await s.read("demo-passenger",ns[0].id);
  assert.equal((await s.notifications("demo-passenger"))[0].lexuar,true);
});
test("dy kërkesa konkurrojnë për vendin e fundit", async () => {
  const s = new MemoryStore();
  const a = await s.request("a","2","Stacioni");
  const b = await s.request("b","2","Stacioni");
  const results = await Promise.allSettled([s.decide("demo-driver",a.id,"accepted"),s.decide("demo-driver",b.id,"accepted")]);
  assert.equal(results.filter(r => r.status === "fulfilled").length,1);
  assert.equal((await s.trip("2"))?.vende,0);
  assert.equal((await s.requests("demo-driver")).filter(r => r.status === "accepted").length,1);
});
test("refuzimi nuk konsumon vend", async () => {
  const s = new MemoryStore(); const r = await s.request("a","1","Stacioni");
  assert.equal((await s.decide("demo-driver",r.id,"rejected")).status,"rejected");
  assert.equal((await s.trip("1"))?.vende,2);
  await assert.rejects(s.decide("demo-driver",r.id,"accepted"),hasStatus(409));
});
test("preferimet janë personale dhe pa kopje", async () => {
  const s = new MemoryStore(); await s.favorite("a","1"); await s.favorite("a","1");
  assert.deepEqual(await s.favorites("a"),["1"]); assert.deepEqual(await s.favorites("b"),[]);
  await assert.rejects(s.favorite("a","99"),hasStatus(404));
});
test("hyrja dhe teksti validohen", () => {
  assert.throws(() => requireUser(),hasStatus(401)); assert.equal(requireUser("a"),"a");
  assert.throws(() => validText("  "),hasStatus(400)); assert.equal(validText(" AAB "),"AAB");
});
