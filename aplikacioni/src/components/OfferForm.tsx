"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { mutate } from "@/lib/client";
import type { Udhetim } from "@/lib/udhetimet";
import Link from "next/link";
export function OfferForm() {
  const router = useRouter();
  const [error,setError] = useState(""); const [busy,setBusy] = useState(false);
  return <form className="panel actions" onSubmit={async e => {
    e.preventDefault(); if (busy) return;
    const f = new FormData(e.currentTarget); setBusy(true); setError("");
    try {
      const t = await mutate<Udhetim>("/api/udhetimet","POST",{
        nisja: f.get("nisja"), destinacioni: f.get("destinacioni"), ora: f.get("ora"),
        vendtakimi: f.get("vendtakimi"), vende: Number(f.get("vende"))
      });
      router.push("/udhetimi/"+t.id);
    } catch (err) { setError(err instanceof Error ? err.message : "Provo përsëri."); }
    finally { setBusy(false); }
  }}>
    <label>Nisja <input name="nisja" required maxLength={120} /></label>
    <label>Destinacioni <input name="destinacioni" defaultValue="AAB" required maxLength={120} /></label>
    <label>Ora <input name="ora" type="time" required /></label>
    <label>Vendtakimi <input name="vendtakimi" required maxLength={120} /></label>
    <label>Vende <input name="vende" type="number" min="1" max="8" defaultValue="2" required /></label>
    <button disabled={busy}>Publiko udhëtimin</button>
    {error && <p role="alert">{error} <Link href="/hyrja">Hyr në llogari</Link></p>}
  </form>;
}
