# RideShare — Java 8

## Çfarë ndërtova
Te detajet mund të shkruhet dhe konfirmohet vendtakimi. Komponenti Vendtakimi përdoret edhe te faqja /java-08-test. Butoni i vendndodhjes kërkon leje vetëm pas klikimit dhe tregon saktësinë. Koordinatat mbeten në pajisje.

## Provat që bëra
### Prova 1: Leja nuk kërkohet sapo hapet faqja
U hapën detajet në Chrome. Vendndodhja u lexua vetëm pas klikimit. Me koordinata të simuluara u shfaq saktësia 25 m.

### Prova 2: Refuzimi nuk e bllokon përdoruesin
Me lejen e refuzuar u shfaq udhëzimi për shkrim manual. Fusha mbeti aktive. Një timeout i simuluar e përfundoi pritjen.

### Prova 3: Privatësia e dëshmive
Kodi dërgon tekstin e vendtakimit që shkruhet në formular. Nuk dërgon koordinatat e lexuara nga pajisja. Dëshmitë e testit nuk përmbajnë koordinata reale.

## Ku gjendet puna
aplikacioni/src/components/VeprimeUdhetimi.tsx dhe src/app/api/kerkesa/route.ts. Rezultatet gjenden te evidence/device-results.json.

## Çfarë mbetet për përmirësim
Prova përdori emulim në Chrome. Mbetet prova me sensorin e një telefoni fizik.

## Ndihma nga AI
AI ndihmoi me kodin dhe provat e lejes. Prova me kolegun mbetet për t’u bërë.

Prova lokale npm run test:week08 kaloi për hyrjen manuale, ndryshimin pa konfirmim, tekstin bosh, suksesin, refuzimin, timeout dhe mungesën e mbështetjes.

## Prova me një hyrje të re
U provua fusha manuale pas refuzimit të lejes. Për tekst vetëm me hapësira, API e refuzon hyrjen përmes validimit validText. Prova me kolegun mbetet e hapur.
