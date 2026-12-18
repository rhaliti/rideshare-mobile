import Link from "next/link";
import { getStore } from "@/lib/store";
import { KartaUdhetimi } from "@/components/KartaUdhetimi";
export default async function Home({ searchParams }: { searchParams: Promise<{ qyteti?: string }> }) {
  const query = (await searchParams).qyteti?.trim().slice(0,120) || "";
  let trips;
  try { trips = await getStore().trips(); }
  catch { return <main><h1>RideShare</h1><p className="notice">Nuk u lidhëm me databazën. Kontrollo konfigurimin dhe provo përsëri.</p></main>; }
  return <main>
    <section className="hero">
      <div><span className="eyebrow light">AAB · UDHËTIME TË PËRBASHKËTA</span>
        <h1>Rruga për në AAB</h1><p>Gjej një udhëtim, shiko vendet e lira dhe dërgo kërkesën tënde.</p></div>
      <div className="hero-art" aria-hidden="true"><svg viewBox="0 0 180 130" fill="none">
        <path d="M25 108 C25 74 129 100 128 60 S51 45 54 20" stroke="currentColor" strokeWidth="3" strokeDasharray="7 6"/>
        <circle cx="25" cy="108" r="8" fill="currentColor"/><circle cx="54" cy="20" r="10" fill="currentColor"/>
        <circle cx="54" cy="20" r="4" fill="#142a35"/></svg></div>
    </section>
    <section className="content"><div className="section-heading"><div><span className="eyebrow">ZBULO</span><h2>Udhëtimet</h2></div>
      <Link className="secondary" href="/ofro">Ofro udhëtim +</Link></div>
      <form className="search" action="/" method="get"><label>Qyteti i nisjes
        <input name="qyteti" placeholder="Kërko qytetin…" defaultValue={query} maxLength={120} /></label>
        <button>Kërko</button></form>
      <div className="trip-list">{trips.filter(t => t.nisja.toLocaleLowerCase().includes(query.toLocaleLowerCase())).map(t =>
        <KartaUdhetimi key={t.id} udhetim={t} />)}</div>
      {!trips.some(t => t.nisja.toLocaleLowerCase().includes(query.toLocaleLowerCase())) && <p>Nuk u gjet udhëtim.</p>}
    </section>
  </main>;
}
