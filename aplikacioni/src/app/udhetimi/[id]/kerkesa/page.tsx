import Link from "next/link";
import { notFound } from "next/navigation";
import { getStore } from "@/lib/store";
export default async function Preview({params}:{params:Promise<{id:string}>}) {
  const { id }=await params; const trip=await getStore().trip(id);
  if (!trip) notFound();
  return <main className="narrow"><Link className="back" href={"/udhetimi/"+id}>← Detajet</Link>
    <span className="eyebrow">PROVË E RRJEDHËS</span><h1>Simulim i kërkesës</h1>
    <div className="panel"><h2>{trip.nisja} → {trip.destinacioni}</h2>
      <p>{trip.vende ? "Simulim: Në pritje. Shoferi duhet ta pranojë kërkesën." : "Nuk ka vende të lira."}</p>
      <p>Kjo pamje shpjegon rrjedhën. Nuk krijon rezervim.</p>
      <Link className="button" href={"/udhetimi/"+id}>Kthehu te kërkesa reale</Link>
    </div></main>;
}
