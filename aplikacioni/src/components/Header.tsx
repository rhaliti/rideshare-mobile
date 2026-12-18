import Link from "next/link";
import { auth, demoEnabled, githubEnabled, signIn, signOut } from "@/auth";
export async function Header() {
  const session = demoEnabled || githubEnabled ? await auth() : null;
  return <header className="topbar">
    <div className="top-inner">
      <Link href="/" className="brand"><span className="brand-mark" aria-hidden="true">↗</span> RideShare<span className="brand-dot">.</span></Link>
      <nav aria-label="Navigimi kryesor">
        <Link href="/">Udhëtime</Link><Link href="/kerkesa">Kërkesat</Link>
        <Link href="/preferuarat">Preferuarat</Link><Link href="/njoftimet">Njoftimet</Link>
      </nav>
      {session?.user ? <div className="account"><span>{session.user.name}</span>
        <form action={async () => { "use server"; await signOut({ redirectTo: "/" }); }}><button className="subtle">Dil</button></form>
      </div> : <Link className="small-button" href="/hyrja">Hyr</Link>}
    </div>
  </header>;
}
export function LoginOptions() {
  return <div className="login-options">
    {githubEnabled && <form action={async () => { "use server"; await signIn("github", { redirectTo: "/" }); }}>
      <button>Vazhdo me GitHub</button></form>}
    {demoEnabled && <><p>Prova lokale me llogari fiktive</p>
      {[["passenger","Arta · Udhëtare"],["driver","Dreni · Shofer"],["other","Genti · Udhëtar"]].map(([person,label]) =>
        <form key={person} action={async () => { "use server"; await signIn("credentials", { person, redirectTo: "/" }); }}>
          <button className="secondary">{label}</button></form>)}</>}
    {!demoEnabled && !githubEnabled && <p>Hyrja nuk është konfiguruar. Shto konfigurimin GitHub OAuth në server.</p>}
  </div>;
}
