# RideShare — Java 4 · PostgreSQL

## Çfarë ndërtova
Lista dhe detajet lexojnë nga PostgreSQL. Për adresat Neon përdoret NeonStore me drejtuesin serverless. Skema në aplikacioni/schema.sql krijon tabelat dhe tri udhëtime fiktive. DATABASE_URL qëndron në server.

## Provat që bëra
### Prova 1: Ndryshimi në databazë
Në PostgreSQL lokal u ndryshua ora e ID 2 nga 08:15 në 08:25. Testi lexoi listën dhe detajet me 08:25, pastaj e ktheu orën në 08:15.

### Prova 2: Lista bosh dhe rikthimi
Pyetja provuese me WHERE false ktheu zero rreshta. Leximi normal i skemës së testimit ktheu sërish tri udhëtime.

### Prova 3: Lidhja mungon, rikthimi dhe siguria
U provua një emër databaze që nuk ekziston dhe leximi dështoi siç pritej. Lidhja e saktë vazhdoi të punonte. Skedarët .env përjashtohen nga Git.

## Ku gjendet puna
aplikacioni/schema.sql, src/lib/pg-store.ts dhe src/lib/store.ts. Repository https://github.com/rhaliti/rideshare-mobile

## Çfarë mbetet për përmirësim
Prova u krye në PostgreSQL lokal. Lidhja me një databazë Neon dhe SQL Editor mbetet për konfigurim.

## Ndihma nga AI
AI ndihmoi me skemën, kodin dhe testet. Testi PostgreSQL u ekzekutua lokalisht.
