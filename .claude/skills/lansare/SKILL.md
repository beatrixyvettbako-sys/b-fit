---
name: lansare
description: Reguli ca B-Fit Studio să poată fi publicat în Google Play (întâi) și App Store (mai târziu) și folosit în orice țară - monede, fus orar, date, unități, plăți, ștergerea contului, comunitate și mesaje, sănătate, permisiuni. Folosește la orice funcție nouă și la orice schimbare la bani, date calendaristice, unități, cont, conectare, comunitate, mesaje, date de sănătate sau permisiuni. Nu la reparații mici de stil sau text.
---

# Lansare: magazine și internațional

Ținta: Google Play întâi, App Store probabil mai târziu, utilizatori din orice țară. Se verifică înainte de cod și încă o dată la final. Doar punctele care privesc sarcina, fără să construiești în avans (YAGNI).

## Internațional

- **Textele:** RO + EN, după skill-ul `traduceri`. Fără expresii care merg doar în română.
- **Banii:** suma apare mereu cu moneda ei. Moneda vine din `setariStudio.moneda` sau de pe plată, nu „RON” scris în cod. Monede diferite nu se adună. Monedă nouă: în `MONEDE` și, dacă are țara ei, în `monedaContNou()`.
- **Data și ora:** ziua se ia după ora telefonului (`isoDinData`, `formateazaDataRoLocal`), nu după UTC. Afișarea respectă limba (ex. „13 dec. 2026” / “13 Dec 2026”). Formatul 12.06 e ambiguu în afara României.
- **Unitățile:** în bază rămân kg, cm, ml. Orice afișare nouă să poată primi mai târziu lb, ft, oz, deci fără „kg” lipit în valoarea salvată.
- **Regulile unei țări** (fiscal, acte, bănci, sărbători): varianta implicită e generală, cea locală apare doar unde se potrivește. Model: foaia „Registru” din raportul de încasări, cu coloanele românești doar la studiourile în lei.
- **Nume, telefon, adresă:** fără format românesc impus (prefix +40, 10 cifre, prenume și nume obligatorii).
- **Fiscal și legal:** se citește sursa oficială a țării. Aplicația nu promite că ține loc de factură, bon sau declarație.

## Magazinele

Verificat pe paginile oficiale pe 2026-12-25. Regulile se schimbă: când sarcina depinde de una, recitești pagina.

| Subiect | Google Play | App Store |
|---|---|---|
| Plata antrenamentelor la sală | Serviciu fizic: fără plata Google | Consumat în afara aplicației: fără plata Apple (3.1.3e) |
| Antrenament live online | De verificat atunci | Unu la unu: altă plată permisă. De grup: prin Apple (3.1.3d) |
| Acces digital (abonamentul antrenorului la aplicație, planuri vândute în aplicație) | Prin plata Google, fără trimitere la altă plată, cu excepții pe țări | Prin plata Apple (3.1.1), cu excepții de verificat |
| Ștergerea contului | În aplicație și printr-un link web | În aplicație (5.1.1v) |
| Comunitate, mesaje, poze | Termeni acceptați, raportare, blocare, moderare | Filtrare, raportare, blocare, contact public (1.2) |
| Sănătate și fitness | Declarația Health apps, politică de confidențialitate, mențiunea că nu e dispozitiv medical | Datele de sănătate fără reclame (5.1.3), sursa calculelor și sfatul de a întreba medicul (1.4.1) |
| Conectare | | Cu Google e nevoie și de o variantă care ascunde emailul, ex. Apple (4.8) |
| Permisiuni | Doar ce folosește funcția | Motivul explicat, aplicația merge și la refuz (5.1.1) |
| Mai mult decât un site | | Funcții și interfață peste un site împachetat (4.2) |
| Înainte de publicare | Cont personal nou: 12 testeri, 14 zile la rând. Versiunea Android cerută se verifică atunci | Cont de probă funcțional pentru verificare (2.1) |

Surse:
- Apple: https://developer.apple.com/app-store/review/guidelines/
- Google, plăți: https://support.google.com/googleplay/android-developer/answer/9858738
- Google, conținutul utilizatorilor: https://support.google.com/googleplay/android-developer/answer/9876937
- Google, sănătate: https://support.google.com/googleplay/android-developer/answer/16679511 și declarația https://support.google.com/googleplay/android-developer/answer/14738291
- Google, ștergerea contului: https://support.google.com/googleplay/android-developer/answer/13327111
- Google, testeri: https://support.google.com/googleplay/android-developer/answer/14151465
- Google, versiunea Android: https://support.google.com/googleplay/android-developer/answer/11926878

## La orice funcție nouă

1. Merge pentru un antrenor din altă țară, cu altă monedă și alt fus orar?
2. Atinge un rând din tabel? Atunci regula intră în ținta sarcinii, iar costul i se spune utilizatoarei înainte de cod.
3. Salvează date noi despre client? Intră și la ștergerea contului, la copia datelor („Datele tale”) și în `confidentialitate.html`.
4. Merge în aplicația instalată: butonul Înapoi de pe Android, zona barelor telefonului, fără internet, linkurile externe.
5. La final spui ce rămâne neverificat (magazin, țară, telefon real).
