"use client";
import { useState } from "react";
type LocationState = "idle" | "loading" | "success" | "denied" | "timeout" | "unavailable";
const messages: Record<LocationState,string> = {
  idle:"Vendndodhja nuk është kërkuar.", loading:"Po kërkojmë vendndodhjen…",
  success:"Pozicioni u mor.", denied:"Leja u refuzua. Shkruaj vendtakimin manualisht.",
  timeout:"Koha e pritjes mbaroi. Shkruaj vendtakimin manualisht.",
  unavailable:"Vendndodhja nuk mbështetet ose nuk u gjet. Shkruaj vendtakimin manualisht."
};
export function Vendtakimi({ initial="", onConfirm }: { initial?:string; onConfirm?:(value:string)=>void }) {
  const [draft,setDraft]=useState(initial);
  const [confirmed,setConfirmed]=useState(initial);
  const [error,setError]=useState("");
  const [state,setState]=useState<LocationState>("idle");
  const [accuracy,setAccuracy]=useState<number | null>(null);
  function confirm() {
    const value=draft.trim();
    if (!value || value.length>120) { setError("Shkruaj një vendtakim të vlefshëm."); return; }
    setError(""); setConfirmed(value); onConfirm?.(value);
  }
  function locate() {
    setAccuracy(null);
    if (!navigator.geolocation) { setState("unavailable"); return; }
    setState("loading");
    navigator.geolocation.getCurrentPosition(p => {
      setAccuracy(Math.round(p.coords.accuracy)); setState("success");
    }, e => setState(e.code===1?"denied":e.code===3?"timeout":"unavailable"),
    {timeout:10000,maximumAge:0,enableHighAccuracy:true});
  }
  return <section className="actions" aria-label="Vendtakimi">
    <label>Vendtakimi <input data-testid="meeting-input" value={draft} maxLength={120} onChange={e=>setDraft(e.target.value)} /></label>
    <button type="button" className="secondary" data-testid="confirm-meeting" onClick={confirm}>Konfirmo vendtakimin</button>
    <p data-testid="confirmed-meeting">Vendtakimi i konfirmuar · {confirmed || "Asnjë"}</p>
    <p role="alert" data-testid="meeting-error">{error}</p>
    <button type="button" className="subtle" data-testid="locate-me" disabled={state==="loading"} onClick={locate}>Përdor vendndodhjen</button>
    <p role="status" data-testid="location-status" data-state={state}>{messages[state]}</p>
    <p data-testid="location-accuracy">{accuracy!==null ? `Saktësia ±${accuracy} m` : ""}</p>
  </section>;
}
