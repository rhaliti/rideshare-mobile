# RideShare · Java 7

## Rasti im
GitHub: rhaliti

Kodi: P7-PA-VENDE, etiketë lokale e provës

Skenari i zgjedhur: Rasti 2 · Pa vende

ID i udhëtimit në projekt: 4 para korrigjimit dhe 5 pas korrigjimit

Të dhënat fiktive: nisja Provë, destinacioni AAB, një vend fillestar.

## Parashikimi
Pas pranimit të vendit të fundit, detajet duhet të tregojnë zero vende dhe butoni të çaktivizohet.

## Dy probleme
1. Në provën me dy sesione, butoni u çaktivizua pas pranimit, por numri te detajet mbeti 1.
2. Kontrolli i kodit tregoi se regjistrimi i PWA në adresën loopback 127.0.0.1 përjashtohej nga kushti i mëparshëm.

## Korrigjimi
Skedari: aplikacioni/src/components/VeprimeUdhetimi.tsx

Detajet tani lexojnë vendet nga gjendja që rifreskohet. Te Pwa.tsx regjistrimi përdor isSecureContext.

## Versionet
Para: https://github.com/rhaliti/rideshare-mobile/commit/bd8b31d39af4e4e4f7c67a64add0d32c572cfeba

Pas: https://github.com/rhaliti/rideshare-mobile/commit/7c554d55828ce39070d0b54039df456d050acf7e

## Provat që bëra
### Prova 1
Hapat: Krijo udhëtim me një vend dhe dërgo kërkesë nga sesioni i udhëtarit.
Pritshmëria: Kërkesa është në pritje dhe vendi mbetet i lirë.
Vëzhgimi: Kërkesa u ruajt dhe u hap faqja e detajeve.

### Prova 2
Hapat: Prano nga sesioni i shoferit dhe prit rileximin e detajeve.
Pritshmëria: Zero vende dhe buton i çaktivizuar.
Vëzhgimi: Para korrigjimit numri mbeti 1, ndërsa butoni u çaktivizua.

### Prova 3
Hapat: Përsërit skenarin pas korrigjimit me një udhëtim të ri.
Pritshmëria: Detajet tregojnë zero vende.
Vëzhgimi: Numri u bë 0 dhe butoni u çaktivizua. Shih evidence/detail-before.json dhe detail-regression.json.

## Ndryshimi i ri
Prova me hyrje të re nga kolegu mbetet për t’u bërë në klasë.

## Ndihma nga AI
AI ndihmoi në diagnostikim, korrigjim dhe ekzekutim të provave automatike.
