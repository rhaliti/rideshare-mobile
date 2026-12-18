"use client";
import { useEffect } from "react";
export function Pwa() {
  useEffect(() => {
    if (location.pathname === "/java-08-test") return;
    if ("serviceWorker" in navigator && window.isSecureContext)
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    const snapshot = async () => {
      try {
        const r = await fetch("/api/udhetimet", { cache: "no-store" });
        if (!r.ok) return;
        const data = await r.json();
        localStorage.setItem("rideshare-public", JSON.stringify({ trips: data.udhetimet, at: new Date().toISOString() }));
      } catch {}
    };
    void snapshot();
    window.addEventListener("online", snapshot);
    return () => window.removeEventListener("online", snapshot);
  }, []);
  return null;
}
