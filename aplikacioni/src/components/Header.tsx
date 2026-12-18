import Link from "next/link";
import { auth, demoEnabled, githubEnabled } from "@/lib/auth";
import { Hyrja, Dalja } from "./Hyrja";
export async function Header() {
  const session = demoEnabled || githubEnabled ? await auth() : null;
  return <header className="topbar"><div className="top-inner">
    <Link href="/" className="brand"><span className="brand-mark" aria-hidden="true">↗</span> RideShare<span className="brand-dot">.</span></Link>
    <nav aria-label="Navigimi kryesor"><Link href="/">Udhëtime</Link><Link href="/kerkesa">Kërkesat</Link>
      <Link href="/preferuarat">Preferuarat</Link><Link href="/njoftimet">Njoftimet</Link></nav>
    {session?.user ? <div className="account"><Link href="/panel">{session.user.name}</Link><Dalja /></div>
      : <Link className="small-button" href="/hyrja">Hyr</Link>}
  </div></header>;
}
export function LoginOptions() { return <Hyrja github={githubEnabled} demo={demoEnabled} />; }
