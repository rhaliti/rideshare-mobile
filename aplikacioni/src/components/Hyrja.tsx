"use client";
import { signIn, signOut } from "next-auth/react";
export function Hyrja({ github, demo }: { github: boolean; demo: boolean }) {
  return <div className="login-options">
    {github && <button onClick={() => void signIn("github",{callbackUrl:"/"})}>Vazhdo me GitHub</button>}
    {demo && <><p>Prova lokale me llogari fiktive</p>
      {[["passenger","Arta · Udhëtare"],["driver","Dreni · Shofer"],["other","Genti · Udhëtar"]].map(([person,label]) =>
        <button key={person} className="secondary" onClick={() => void signIn("credentials",{person,callbackUrl:"/"})}>{label}</button>)}</>}
    {!github && !demo && <p>Hyrja nuk është konfiguruar. Shto konfigurimin GitHub OAuth në server.</p>}
  </div>;
}
export function Dalja() { return <button className="subtle" onClick={() => void signOut({callbackUrl:"/"})}>Dil</button>; }
