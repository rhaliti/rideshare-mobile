import Link from "next/link";
import type { Udhetim } from "@/lib/udhetimet";
export function KartaUdhetimi({ udhetim: t }: { udhetim: Udhetim }) {
  return <article className="trip-card">
    <div className="card-top"><span className="eyebrow">UDHËTIM #{t.id}</span>
      <span className={t.vende ? "pill" : "pill muted"}>{t.vende ? t.vende+" vende të lira" : "Plot"}</span></div>
    <h2>{t.nisja} <span className="route-arrow">→</span> {t.destinacioni}</h2>
    <div className="card-meta"><span>◷ &nbsp;{t.ora}</span><span>◎ &nbsp;{t.shofer}</span></div>
    <p className="meeting">Vendtakimi · {t.vendtakimi}</p>
    <Link className="card-link" href={`/udhetimi/${t.id}`}>Shiko detajet <span>→</span></Link>
  </article>;
}
