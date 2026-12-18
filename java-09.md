# RideShare — Java 9

## Çfarë ndërtova
Preferimi ruhet për përdoruesin në tabelën preferuarat. Ndërfaqja ndryshon menjëherë yllin dhe e rikthen nëse serveri refuzon.

## Provat që bëra
### Prova 1: Ruajtja pas rifreskimit
Në Chrome u ruajt një udhëtim te preferuarat. Pas rifreskimit u shfaq si i preferuar.

### Prova 2: Gabimi i serverit
Testi i ndërfaqes ktheu 503 për ruajtjen. Mesazhi i gabimit u shfaq dhe butoni u kthye në gjendjen fillestare.

### Prova 3: Përsëritja
Testi PostgreSQL ruajti dy herë të njëjtin çift përdorues dhe udhëtim. Leximi ktheu vetëm një preferim.

## Ku gjendet puna
src/components/VeprimeUdhetimi.tsx, src/app/api/preferuar/route.ts, src/lib/pg-store.ts dhe schema.sql brenda aplikacioni/.

## Çfarë mbetet për përmirësim
Heqja e preferimit nuk është zbatuar. Prova e gabimit përdori përgjigje të simuluar në Chrome.

## Ndihma nga AI
AI ndihmoi me gjendjen optimiste dhe testet. Provat lokale u ekzekutuan me Chrome dhe PostgreSQL.
