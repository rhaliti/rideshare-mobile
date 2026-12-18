# RideShare — Java 2

## 1. Problemi
Arta duhet të shkojë në AAB, por nuk ka transport të sigurt. Dreni shkon në të njëjtin drejtim dhe ka dy vende të lira. RideShare i ndihmon të gjejnë njëri-tjetrin. Arta dërgon kërkesë për një vend dhe pret përgjigjen e Drenit. Vendi konfirmohet vetëm kur ai e pranon kërkesën.

## 2. Përdoruesit
- Udhëtari dëshiron të gjejë një udhëtim për AAB dhe të dijë nëse ka vend.
- Shoferi dëshiron të ofrojë vende të lira dhe të pranojë ose të refuzojë kërkesat.

## 3. Tri ekranet
1. Lista e udhëtimeve tregon destinacionin, orën dhe vendet e lira. Prekja e udhëtimit hap detajet.
2. Detajet tregojnë shoferin dhe vendet e lira. Butoni “Kërko vend” dërgon kërkesën. Kur nuk ka vende, butoni çaktivizohet.
3. Kërkesa në pritje tregon se përgjigjja e shoferit ende nuk ka ardhur. Pas pranimit statusi bëhet “Konfirmuar”, ndërsa pas refuzimit “Refuzuar”.

## 4. MVP — vetëm tri veçori
1. Shfaqja e listës së udhëtimeve me vende të lira.
2. Hapja e detajeve dhe dërgimi i kërkesës për një vend.
3. Shfaqja e statusit të kërkesës pas përgjigjes së shoferit.

## 5. Çfarë e lëmë për më vonë?
- Pagesat brenda aplikacionit.
- Gjurmimi i makinës në hartë në kohë reale.

## 6. Si e provoj?
- Zgjedh një udhëtim për AAB me dy vende, shtyp “Kërko vend” dhe kontrolloj që shfaqet statusi “Në pritje”.
- Për një udhëtim me zero vende kontrolloj që butoni është i çaktivizuar dhe shfaqet “Nuk ka vende të lira”.
- Kontrolloj që statusi bëhet “Konfirmuar” vetëm pasi shoferi pranon kërkesën.

## 7. Prova me kolegun
Prova me kolegun mbetet për t’u bërë. Do t’i kërkoj të gjejë një udhëtim për AAB dhe të kërkojë vend pa i treguar hapat. Do të shënoj ku u hutua dhe çfarë ndryshova në skicë. Gjatë rishikimit të skicës u theksua butoni “Kërko vend” dhe gjendja pa vende.

## 8. Ndihma nga AI
Përdora AI për të përgatitur një draft të planit dhe skicën. Plani dallon kërkesën në pritje nga konfirmimi i shoferit. Mbetet të kontrolloj rrjedhën vetë dhe të bëj provën me kolegun.
