import Link from "next/link";
import { Dashboard } from "@/components/Dashboard";
export default async function Page({ params }: { params: Promise<{id:string}> }) {
  const { id } = await params;
  return <main className="narrow"><Link className="back" href="/kerkesa">← Kërkesat</Link><h1>Detajet e kërkesës</h1><Dashboard mode="detail" id={id} /></main>;
}
