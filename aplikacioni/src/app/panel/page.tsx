import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, demoEnabled, githubEnabled } from "@/lib/auth";
import { getStore } from "@/lib/store";
import { updateTimeAction } from "./actions";
export default async function Panel({ searchParams }: { searchParams: Promise<{ruajtur?:string}> }) {
  if (!demoEnabled && !githubEnabled) redirect("/hyrja");
  const session = await auth(); if (!session?.user?.id) redirect("/hyrja");
  const trips = (await getStore().trips()).filter(t=>t.shoferId===session.user.id);
  return <main className="narrow"><span className="eyebrow">LLOGARIA</span><h1>Paneli i shoferit</h1>
    {(await searchParams).ruajtur && <p className="notice">Ora u ruajt.</p>}
    <div className="stack">{trips.map(t=><article key={t.id} className="panel">
      <h2><Link href={"/udhetimi/"+t.id}>{t.nisja} → {t.destinacioni}</Link></h2>
      <form className="actions" action={updateTimeAction}><input type="hidden" name="id" value={t.id}/>
        <label>Ora <input type="time" name="ora" defaultValue={t.ora} required /></label><button>Ruaj orën</button>
      </form></article>)}
      {!trips.length && <p>Nuk ke udhëtime të ofruara.</p>}
    </div><Link className="button" href="/ofro">Ofro udhëtim</Link>
  </main>;
}
