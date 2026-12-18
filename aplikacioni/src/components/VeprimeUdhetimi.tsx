"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Udhetim, Kerkese } from "@/lib/udhetimet";
import { mutate } from "@/lib/client";
import { useLiveState } from "./LiveState";
import { Vendtakimi } from "./Vendtakimi";
export function VeprimeUdhetimi({ trip }: { trip: Udhetim }) {
  const router = useRouter();
  const { state } = useLiveState();
  const [meeting, setMeeting] = useState(trip.vendtakimi);
  const [time, setTime] = useState(trip.ora);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [starred, setStarred] = useState(false);
  useEffect(() => { setStarred(!!state?.preferuarat.includes(trip.id)); }, [state,trip.id]);
  const current = state?.udhetimet.find(t => t.id === trip.id) || trip;
  async function run(fn: () => Promise<void>) {
    if (busy) return;
    setBusy(true); setMessage("");
    try { await fn(); } catch (e) { setMessage(e instanceof Error ? e.message : "Provo përsëri."); }
    finally { setBusy(false); }
  }
  return <><dl className="details"><div><dt>Ora</dt><dd>{current.ora}</dd></div>
    <div><dt>Shoferi</dt><dd>{current.shofer}</dd></div><div><dt>Vende të lira</dt><dd>{current.vende}</dd></div>
    <div><dt>Vendtakimi</dt><dd>{current.vendtakimi}</dd></div></dl><div className="actions">
    <button className="secondary" disabled={busy || starred} onClick={() => void run(async () => {
      setStarred(true);
      try { await mutate("/api/preferuar","POST",{ id: trip.id }); setMessage("U ruajt te preferuarat."); }
      catch (e) { setStarred(false); throw e; }
    })}>{starred ? "★ E preferuar" : "☆ Ruaj si të preferuar"}</button>
    <Vendtakimi initial={trip.vendtakimi} onConfirm={setMeeting} />
    <button disabled={!current.vende || busy || !meeting.trim()} onClick={() => void run(async () => {
      const r = await mutate<Kerkese>("/api/kerkesa","POST",{ udhetimId: trip.id, vendtakimi: meeting });
      router.push(`/kerkesa/${r.id}`);
    })}>{current.vende ? "Kërko vend" : "Nuk ka vende të lira"}</button>
    {!state && <Link href="/hyrja">Hyr për të dërguar kërkesë</Link>}
    {state?.user === trip.shoferId && <form onSubmit={e => { e.preventDefault(); void run(async () => {
      await mutate("/api/udhetimet","PATCH",{ id: trip.id, ora: time }); setMessage("Ora u ruajt."); router.refresh();
    }); }}><label>Ndrysho orën <input type="time" value={time} required onChange={e => setTime(e.target.value)} /></label>
      <button disabled={busy}>Ruaj orën</button></form>}
    {message && <p role="status">{message}</p>}
  </div></>;
}
