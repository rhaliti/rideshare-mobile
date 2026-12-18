# RideShare — Java 14 · Testimi dhe publikimi

## Çfarë ndërtova
Workflow .github/workflows/ci.yml instalon paketat, nis PostgreSQL testues dhe kryen testet, TypeScript dhe build-in. U korrigjua edhe njohja e gabimeve të aplikacionit gjatë rifreskimit të moduleve.

## Prova 1 — Testet dhe ndërtimi
Komandat npm test, npm run typecheck dhe npm run build u ekzekutuan lokalisht. Nëntë teste kaluan me PostgreSQL lokal. Versioni i kodit bazë për auditimin është 53069ebe0d1f33b290bbe1902dbba5d01ce77772, me korrigjime të mëvonshme të trajtimit të gabimeve.

| Rasti | Veprimi | Pritshmëria | Rezultati real | Niveli |
| --- | --- | --- | --- | --- |
| Pranim i vlefshëm | Shoferi pranon | Një vend më pak | Statusi accepted dhe vendet u ulën një herë | API dhe PostgreSQL |
| Vendi i fundit | Dy pranime bashkë | Një fitues | 200 dhe 409, zero vende | API dhe PostgreSQL |
| Pa leje | Udhëtari pranon | Refuzim | 403 | API dhe Chrome |

Gjatë zhvillimit një gabim i pronësisë u shfaq si 503 pas rifreskimit të moduleve. Njohja e gabimit u korrigjua në src/lib/errors.ts dhe src/lib/http.ts. Prova e përsëritur ktheu 403.

Kontrolli lokal u vendos manualisht. Workflow është konfiguruar për çdo push.

## Prova 2 — Demonstrimi publik
Demonstrimi u provua në Chrome lokal me dy sesione. Publikimi në Vercel dhe adresa publike mbeten të pakonfiguruara.

## Prova 3 — Udhëzimet në README
README përshkruan dosjen aplikacioni, npm ci, npm run dev dhe variablat e serverit. Sekretet nuk ruhen në Git.

## Kufizimet dhe hapi i ardhshëm
Duhet lidhur Neon dhe Vercel, konfiguruar GitHub OAuth dhe kontrolluar ekzekutimi i workflow në GitHub Actions.

## Përdorimi i AI
AI ndihmoi me testet, workflow dhe dokumentimin. Provat lokale dhe build-i u ekzekutuan.
