# RideShare — Java 12 · Validimi dhe siguria

## Çfarë ndërtova
Pranimi kontrollon sesionin dhe pronarin në server. Transaksioni kyç rreshtin e udhëtimit, kontrollon vendet dhe ruan statusin e njoftimin. Butoni në ekran nuk mjafton për autorizim.

## Përgatitja
U krijua një udhëtim fiktiv me një vend. Dy sesione udhëtarësh dërguan kërkesa. Shoferi pronar përdori një sesion të veçantë.

## Provat që bëra
### Rasti 1 · Pranimi i vlefshëm
Nga sesioni i shoferit u pranua kërkesa. Udhëtari lexoi statusin E pranuar dhe zero vende. Pranimi i përsëritur ktheu sukses pa ulur sërish vendet.

### Rasti 2 · Veprimi pa leje
Nga sesioni i udhëtarit u kërkua pranimi. API ktheu 403. ID e pavlefshme ktheu 404. Pas daljes leximi privat ktheu 401.

### Rasti 3 · Vendi i fundit
Dy thirrje PATCH u nisën bashkë me Promise.all. Përgjigjet ishin 200 dhe 409. Leximi i mëvonshëm tregoi zero vende. Testi PostgreSQL verifikoi vetëm një kërkesë të pranuar.

## Ku gjendet puna
src/lib/pg-store.ts, src/lib/http.ts, src/app/api/kerkesa/route.ts, schema.sql dhe tests/postgres.test.ts. Kontrolli i pronësisë përdor identitetin nga sesioni.

## Prova me kolegun
Ndryshimi i rendit dhe shpjegimi nga kolegu mbeten për provë në klasë.

## Kufizimi dhe përmirësimi
Provat e konkurrencës u kryen me PostgreSQL lokal. Duhet përsëritur prova në Neon dhe me llogari GitHub reale.

## Ndihma nga AI
AI ndihmoi me transaksionin, validimin dhe testet. U ekzekutuan testet PostgreSQL dhe Chrome.

## Pas dorëzimit të parë
Rezultati i kontrollit teknik mund të shtohet pas dorëzimit.
