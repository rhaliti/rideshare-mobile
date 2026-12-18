# RideShare Mobile

Projekt mësimor për udhëtimet e përbashkëta drejt AAB-së. Aplikacioni përdor Next.js App Router, TypeScript dhe PostgreSQL. Raportet javore gjenden pranë këtij skedari.

## Funksionet

- Lista dhe detajet e udhëtimeve, kërkimi sipas qytetit dhe oferta nga shoferi.
- Hyrja me GitHub, ndryshimi i orës vetëm nga pronari dhe kërkesat për vende.
- Pranimi me transaksion, preferimet personale dhe njoftimet.
- Përditësimi periodik i gjendjes çdo pesë sekonda.
- PWA me manifest, ikona dhe kopje publike për lexim offline.
- Vendtakimi manual dhe lexim i vendndodhjes vetëm pas veprimit të përdoruesit. Koordinatat nuk dërgohen në server.

## Nisja lokale

Kërkohet Node.js 24 dhe npm. Nga dosja `aplikacioni/` ekzekuto

```sh
npm ci
npm run dev
```

Për provë pa shërbime të jashtme, kopjo `.env.example` si `.env.local` dhe mbaj `DEMO_MODE=1`. Llogaritë fiktive shfaqen te /hyrja vetëm në zhvillim. Pa DATABASE_URL përdoret memoria dhe të dhënat humbin kur serveri riniset.

## PostgreSQL dhe GitHub

Për të përdorur Neon, ekzekuto `schema.sql` dhe pastaj `schema-java05.sql` në databazën e zgjedhur. Vendos `DATABASE_URL` në `.env.local`. Skema krijon tri udhëtime fiktive. Për hyrje reale konfiguro një GitHub OAuth App me callback `http://localhost:3000/api/auth/callback/github` dhe vendos `AUTH_GITHUB_ID`, `AUTH_GITHUB_SECRET`, `AUTH_SECRET` të rastësishëm dhe `NEXTAUTH_URL` me adresën e aplikacionit. Llogaria e hyrë mund të ofrojë udhëtimin e vet te /ofro.

## Provat

```sh
npm test
npm run typecheck
npm run build
```

Për provën PostgreSQL cakto `TEST_DATABASE_URL` në një databazë testimi ku lejohet krijimi i një skeme të përkohshme. Testi krijon dhe heq vetëm skemën e vet.

Për provat në Chrome nis serverin lokal me DEMO_MODE=1 dhe përdor

```sh
npm run test:browser
```

Testi përdor http://127.0.0.1:3137 si parazgjedhje. `TEST_URL` mund ta ndryshojë adresën lokale dhe `CHROME_PATH` vendndodhjen e Chrome. Për Lighthouse nis një version me `npm run build` dhe `npm start`, pastaj përdor `AUDIT_URL` dhe `npm run audit:perf -- before` ose `after`. Matjet shkruhen te `evidence/`.

## Publikimi

Në Vercel zgjidh `aplikacioni` si Root Directory. Konfiguro variablat e serverit dhe GitHub OAuth me callback të adresës publike `/api/auth/callback/github`. Përdor databazë Neon dhe ekzekuto skemat para publikimit. Mos publiko skedarë .env ose kredenciale.

Workflow GitHub Actions kryen testet me PostgreSQL, kontrollin TypeScript dhe build-in. Publikimi në Vercel kërkon lidhjen e projektit me llogarinë përkatëse.

## Kufizime

Kopja offline përmban vetëm listën publike. Kërkesat dhe përgjigjet kërkojnë lidhje. Hyrja reale GitHub dhe Neon/Vercel kërkojnë konfigurim të jashtëm. Prezantimi dhe provat me kolegun mbeten përgjegjësi e studentit.
