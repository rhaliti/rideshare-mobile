# RideShare — Java 3

## Çfarë ndërtova
Lista e udhëtimeve përdor komponentin KartaUdhetimi. Detajet hapen te /udhetimi/[id] dhe kërkesa ka faqen e vet te /kerkesa/[id].

## Provat që bëra
### Prova 1: Lista në telefon
Në Chrome me gjerësi 375 px u kontrollua që faqja nuk kishte tejkalim horizontal. Prova kaloi.

### Prova 2: Detajet e udhëtimit të dytë
Testi i të dhënave gjeti vendtakimin e ID 2. Testi i ID 99 nuk gjeti udhëtim dhe Chrome mori 404. Për ID 3 butoni ishte i çaktivizuar.

### Prova 3: Kërkesa në pritje
Në Chrome u dërgua një kërkesë me llogari fiktive dhe u shfaq statusi Në pritje. Versioni aktual ruan kërkesën në databazën lokale, siç kërkojnë javët pasuese.

## Çfarë do të përmirësoj
Rrjedha u zgjerua më vonë me autorizim dhe ruajtje në server. Prova e drejtpërdrejtë me kolegun mbetet për t’u bërë.

## Ndihma nga AI
AI ndihmoi me kodin dhe raportin. U ekzekutuan testet automatike dhe provat në Chrome me të dhëna fiktive.
