"use client";
import { useEffect, useState } from "react";
import type { Udhetim } from "@/lib/udhetimet";
export function Pwa() {
  useEffect(() => {
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost"))
      navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);
  return null;
}
export function PublicList({ initial }: { initial: Udhetim[] }) {
  const [trips, setTrips] = useState(initial);
  const [filter, setFilter] = useState("");
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    try { localStorage.setItem("rideshare-public", JSON.stringify({ trips: initial, at: new Date().toISOString() })); } catch {}
    const sync = async () => {
      try {
        const r = await fetch("/api/udhetimet", { cache: "no-store" });
        if (!r.ok) throw new Error();
        const data = await r.json() as { udhetimet: Udhetim[] };
        setTrips(data.udhetimet); setOffline(false);
        localStorage.setItem("rideshare-public", JSON.stringify({ trips: data.udhetimet, at: new Date().toISOString() }));
      } catch { setOffline(true); }
    };
    const down = () => setOffline(true);
    window.addEventListener("online", sync); window.addEventListener("offline", down);
    return () => { window.removeEventListener("online", sync); window.removeEventListener("offline", down); };
  }, [initial]);
  return <><label className="search">Qyteti i nisjes
    <input placeholder="Kërko qytetin…" value={filter} onChange={e => setFilter(e.target.value)} /></label>
    {offline && <p className="notice">Pa internet. Po shfaqen të dhënat e fundit të ruajtura.</p>}
    <div className="trip-list">{trips.filter(t => t.nisja.toLocaleLowerCase().includes(filter.toLocaleLowerCase())).map(t =>
      <KartaUdhetimiClient key={t.id} trip={t} />)}</div>
    {!trips.some(t => t.nisja.toLocaleLowerCase().includes(filter.toLocaleLowerCase())) && <p>Nuk u gjet udhëtim.</p>}
  </>;
}
import { KartaUdhetimi as KartaUdhetimiClientImpl } from "./KartaUdhetimi";
function KartaUdhetimiClient({ trip }: { trip: Udhetim }) { return <KartaUdhetimiClientImpl udhetim={trip} />; }
