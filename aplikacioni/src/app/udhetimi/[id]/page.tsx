import { notFound } from "next/navigation";
import Link from "next/link";
import { getStore } from "@/lib/store";
import { VeprimeUdhetimi } from "@/components/VeprimeUdhetimi";
export default async function Detail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = await getStore().trip(id);
  if (!t) notFound();
  return <main className="narrow"><Link className="back" href="/">← Të gjitha udhëtimet</Link>
    <span className="eyebrow">UDHËTIM #{t.id}</span><h1>{t.nisja} → {t.destinacioni}</h1>
    <div className="panel"><dl className="details"><div><dt>Ora</dt><dd>{t.ora}</dd></div>
      <div><dt>Shoferi</dt><dd>{t.shofer}</dd></div><div><dt>Vende të lira</dt><dd>{t.vende}</dd></div>
      <div><dt>Vendtakimi</dt><dd>{t.vendtakimi}</dd></div></dl>
      <VeprimeUdhetimi trip={t} /></div>
  </main>;
}
