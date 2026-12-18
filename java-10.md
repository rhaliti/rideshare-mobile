# RideShare — Java 10

## Çfarë ndërtova
Gjendja private rilexohet çdo pesë sekonda nga /api/gjendja. Kërkesat dhe vendet ruhen në PostgreSQL. Preferimet mbeten personale.

## Përgatitja e provës
U krijuan udhëtime fiktive me një vend. Chrome përdori dy kontekste të ndara për shoferin dhe udhëtarin.

## Provat që bëra
### Prova 1: Kërkesa mbërrin te shoferi
- Hapat: U krijua kërkesa nga udhëtari dhe u lexua nga sesioni i shoferit.
- Pritshmëria: Kërkesa mbetet në pritje.
- Vëzhgimi: Rrjedha lokale shfaqi statusin Në pritje.
- Ruajtja: Testi përdori API dhe PostgreSQL lokal.

### Prova 2: Pranimi përditëson gjendjen
- Hapat: Shoferi pranoi kërkesën dhe udhëtari priti rileximin.
- Vëzhgimi: Statusi u bë E pranuar dhe detajet treguan zero vende nga një vend fillestar.
- Përsëritja: Pranimi i njëjtë nuk uli vendet sërish.

### Prova 3: Ndërprerja dhe rilidhja
- Hapat: Sesioni i udhëtarit u vendos offline. Shoferi pranoi kërkesën.
- Vëzhgimi: U shfaq paralajmërimi për lidhjen. Pas rilidhjes statusi u lexua si E pranuar.

## Ku gjendet puna
src/components/LiveState.tsx, src/app/api/gjendja/route.ts, src/app/api/kerkesa/route.ts dhe src/lib/pg-store.ts. Skema është te schema.sql.

## Prova me kolegun
Kolegu duhet të zgjedhë një hyrje të re dhe të shpjegojë rezultatin në klasë. Prova automatike përdori të dhëna fiktive.

## Çfarë mbetet për përmirësim
Rileximi periodik mund të ketë vonesë deri në intervalin e ardhshëm.

## Ndihma nga AI
AI ndihmoi me zbatimin dhe provat. Rezultatet e Chrome janë te evidence/browser-results.json.

## Pas dorëzimit të parë
Lidhja dhe rezultati i kontrollit të GitHub-it mund të shtohen pas dorëzimit.
