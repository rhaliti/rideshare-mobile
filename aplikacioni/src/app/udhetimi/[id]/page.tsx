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
    <div className="panel"><VeprimeUdhetimi trip={t} />
      <p><Link href={`/udhetimi/${t.id}/kerkesa`}>Shiko simulimin e rrjedhës →</Link></p></div>
  </main>;
}
