import type { Metadata, Viewport } from "next";
import { Header } from "@/components/Header";
import { Pwa } from "@/components/Pwa";
import "./globals.css";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "RideShare · Udhëto drejt AAB",
  description: "Gjej udhëtime të përbashkëta për në AAB.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icons/icon-192.png", apple: "/icons/icon-192.png" }
};
export const viewport: Viewport = { themeColor: "#142a35", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="sq"><body><Header />{children}<Pwa />
    <footer>RideShare <span>·</span> Projekt mësimor për AAB</footer></body></html>;
}
