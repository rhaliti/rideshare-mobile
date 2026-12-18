"use client";
import { useEffect, useState } from "react";
import type { Kerkese, Njoftim, Udhetim } from "@/lib/udhetimet";
export type State = { user: string; kerkesa: Kerkese[]; preferuarat: string[]; njoftimet: Njoftim[]; udhetimet: Udhetim[] };
export function useLiveState() {
  const [state, setState] = useState<State | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let alive = true, busy = false;
    async function refresh() {
      if (busy) return;
      busy = true;
      try {
        const r = await fetch("/api/gjendja", { cache: "no-store" });
        if (r.status === 401) { if (alive) { setState(null); setError("Hyr për të parë të dhënat e tua."); } return; }
        if (!r.ok) throw new Error();
        const next = await r.json() as State;
        if (alive) { setState(next); setError(""); }
      } catch { if (alive) setError("Lidhja mungon. Të dhënat e fundit mund të jenë të vjetruara."); }
      finally { busy = false; }
    }
    void refresh();
    const timer = setInterval(() => void refresh(), 5000);
    window.addEventListener("online", refresh);
    return () => { alive = false; clearInterval(timer); window.removeEventListener("online", refresh); };
  }, []);
  return { state, error };
}
