# RideShare — Java 5 · Hyrja dhe lejet

## Çfarë ndërtova
NextAuth menaxhon sesionin. Identiteti vjen nga sesioni dhe pronësia kontrollohet në server përpara ndryshimit të orës ose pranimit të kërkesës. Hyrja GitHub kërkon konfigurimin OAuth.

## Provat që bëra
### Prova 1: Hyrja, rifreskimi dhe dalja
Në Chrome u përdor hyrja lokale me llogari fiktive. Sesioni mbeti pas rifreskimit dhe pas daljes /api/gjendja ktheu 401. Hyrja reale GitHub nuk u provua.

### Prova 2: Shoferi ndryshon udhëtimin e vet
Shoferi krijoi një udhëtim prove dhe ndryshoi orën nga 08:30 në 08:35. API e lejoi ndryshimin. Testi PostgreSQL verifikoi edhe ndryshimin dhe rikthimin e orës së ID 2.

### Prova 3: Veprimi pa leje refuzohet
Nga sesioni i udhëtarit u kërkua ndryshimi i orës së shoferit. Serveri ktheu 403. Testi PostgreSQL kontrolloi se pronari tjetër nuk mund të ndryshojë orën e ID 1.

## Ku gjendet puna
https://github.com/rhaliti/rideshare-mobile · src/auth.ts, src/lib/pg-store.ts dhe src/app/api/udhetimet/route.ts.

## Çfarë mbetet për përmirësim
Duhet konfiguruar dhe provuar OAuth me një GitHub OAuth App. Sesionet demo lejohen vetëm në zhvillim.

## Ndihma nga AI
AI ndihmoi me zbatimin e hyrjes dhe kontrolleve. Provat lokale përdorën sesione fiktive.
