# RideShare · Java 13

## Pika e nisjes
- Faqja: lista kryesore lokale.
- Profili: Lighthouse Mobile në Chrome, rrjet i simuluar.
- Nisja: build i prodhimit me npm start. Çdo auditim përdori rivendosjen e ruajtjes së Lighthouse.
- Ndryshimi i planifikuar ishte zvogëlimi i punës së klientit për listën.

## Matjet
Metrika LCP në milisekonda, i njëjti profil dhe URL lokale.

| Versioni | Commit | Matja 1 | Matja 2 | Matja 3 | Mediana |
| --- | --- | ---: | ---: | ---: | ---: |
| Para | 7c554d55828ce39070d0b54039df456d050acf7e | 782.618 | 724.587 | 719.053 | 724.587 |
| Pas | 53069ebe0d1f33b290bbe1902dbba5d01ce77772 | 754.451 | 719.444 | 727.666 | 727.666 |

## Ndryshimi
Lista dhe kërkimi u kaluan në renderim serveri te src/app/page.tsx. Mediana LCP u rrit rreth 3.1 ms. Kjo matje nuk tregon përmirësim të LCP. CLS ishte 0 në të gjashtë provat.

Provat janë te evidence/lighthouse-before.json dhe evidence/lighthouse-after.json.

## Rasti 1 · Lista
Kërkimi sipas qytetit përdor formularin GET dhe hap detajet me ID. Duhet kontrolluar përsëri me të dhëna të tjera në telefon fizik.

## Rasti 2 · Pamja
Prova Chrome në 375 px nuk gjeti tejkalim horizontal. Lighthouse raportoi CLS 0.

## Rasti 3 · Saktësia
Prova Chrome pas ndryshimit verifikoi pranimin, zero vende, përsëritjen dhe izolimin e llogarive.

## Dorëzimi
Linku i dorëzimit shtohet pasi krijohet Issue.
