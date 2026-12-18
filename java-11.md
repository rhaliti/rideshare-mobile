# RideShare — Java 11: Njoftimet

## Çfarë shtova ndaj javës 10
Pranimi ose refuzimi krijon një njoftim personal në të njëjtin transaksion. Lista e njoftimeve hap kërkesën përkatëse dhe shënon leximin.

## Përgatitja
U përdorën sesione të ndara me llogari fiktive. ID-të e provave krijohen nga aplikacioni lokal.

### Prova 1: Përgjigjja bëhet njoftim
Pas pranimit nga shoferi, udhëtari pa njoftimin e ri. Testi PostgreSQL kontrolloi se kishte një rekord për kërkesën.

### Prova 2: Hapja dhe shënimi si i lexuar
Nga lista u hap njoftimi për kërkesën e zgjedhur. API ktheu lexuar=true dhe vetëm një njoftim për atë kërkesë.

### Prova 3: Rilidhja pa kopje
Pas një ndërprerjeje u rilexua gjendja. Testi i përsëritjes së pranimit kontrolloi që njoftimi mbeti i vetëm.

## Prova me një hyrje tjetër
Prova me hyrjen e zgjedhur nga kolegu mbetet për t’u bërë në klasë.

## Ku gjendet kodi dhe çfarë mbetet
src/lib/pg-store.ts ruan njoftimin. /api/gjendja e lexon dhe /api/njoftimet e shënon si të lexuar. Web Push nuk është zbatuar.

## Ndihma nga AI
AI ndihmoi me kodin dhe testet. Provat lokale u ekzekutuan me sesione fiktive.

## Pas dorëzimit të parë
Rezultati i kontrollit të GitHub-it mund të shtohet pas dorëzimit.
