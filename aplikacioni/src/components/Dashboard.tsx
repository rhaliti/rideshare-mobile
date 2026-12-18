"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { mutate, statusText } from "@/lib/client";
import { KartaUdhetimi } from "./KartaUdhetimi";
import { useLiveState } from "./LiveState";
type Mode = "requests" | "favorites" | "notifications" | "detail";
export function Dashboard({ mode, id }: { mode: Mode; id?: string }) {
  const { state, error } = useLiveState();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  async function run(fn: () => Promise<void>) {
    if (busy) return;
    setBusy(true); setMessage("");
    try { await fn(); router.refresh(); } catch (e) { setMessage(e instanceof Error ? e.message : "Provo përsëri."); }
    finally { setBusy(false); }
  }
  if (!state) return <p className="notice">{error || "Po ngarkohet…"} {error.includes("Hyr") && <Link href="/hyrja">Hyr</Link>}</p>;
  const trip = (tripId: string) => state.udhetimet.find(t => t.id === tripId);
  return <>
    {error && <p className="notice">{error}</p>}{message && <p className="notice" role="status">{message}</p>}
    {mode === "favorites" && <div className="trip-list">{state.udhetimet.filter(t => state.preferuarat.includes(t.id)).map(t =>
      <KartaUdhetimi key={t.id} udhetim={t} />)}{!state.preferuarat.length && <p>Ende nuk ke udhëtime të preferuara.</p>}</div>}
    {(mode === "requests" || mode === "detail") && <div className="stack">
      {state.kerkesa.filter(r => mode !== "detail" || r.id === id).map(r => {
        const t = trip(r.udhetimId); const owner = t?.shoferId === state.user;
        return <article key={r.id} className="panel"><span className="eyebrow">KËRKESA · {statusText[r.status]}</span>
          <h2>{t?.nisja} → {t?.destinacioni}</h2><p>Vendtakimi · {r.vendtakimi}</p>
          <p>{owner ? "Kërkesë për udhëtimin tënd" : "Kërkesa jote"}</p>
          {mode === "requests" && <Link href={`/kerkesa/${r.id}`}>Hap kërkesën →</Link>}
          {owner && r.status === "pending" && <div className="button-row">{(["accepted","rejected"] as const).map(d =>
            <button key={d} disabled={busy} className={d === "rejected" ? "secondary" : ""} onClick={() => void run(async () => {
              await mutate("/api/kerkesa","PATCH",{ id: r.id, decision: d }); setMessage("Përgjigjja u ruajt. Gjendja rifreskohet automatikisht.");
            })}>{d === "accepted" ? "Prano" : "Refuzo"}</button>)}</div>}
        </article>;
      })}
      {!state.kerkesa.some(r => mode !== "detail" || r.id === id) && <p>Nuk ka kërkesa të lejuara për këtë llogari.</p>}
    </div>}
    {mode === "notifications" && <div className="stack">{state.njoftimet.map(n => <article className="panel" key={n.id} data-request-id={n.kerkeseId}>
      <span className="eyebrow">{n.lexuar ? "LEXUAR" : "E RE"}</span><h2>Kërkesa: {statusText[n.status]}</h2>
      <button disabled={busy} onClick={() => void run(async () => {
        await mutate("/api/njoftimet","PATCH",{ id: n.id }); router.push(`/kerkesa/${n.kerkeseId}`);
      })}>Hap kërkesën</button></article>)}{!state.njoftimet.length && <p>Nuk ke njoftime ende.</p>}</div>}
  </>;
}
