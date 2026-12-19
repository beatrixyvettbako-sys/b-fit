---
name: stil-nou
description: Stilul vizual B-Fit Studio (sticla din Orar): rețeta, piesele comune și lista pieselor vechi interzise. Folosește la orice ecran, fereastră, buton sau câmp nou și la orice ajustare vizuală. Împreună cu skill-ul cod-curat.
---

# Stilul nou (după Orar)

Regulile de cod (modifici în loc să adaugi, ștergi ce rămâne fără efect, clase comune, fără `!important`, fără BOM) sunt în skill-ul `cod-curat` și se aplică întotdeauna. Aici e doar rețeta vizuală.

## Rețeta stilului nou (după Orar)

- **Antetul (obligatoriu, la fel pe fiecare ecran redesenat, ca pe Orar și Confirmări):**
  - sus e transparent;
  - în pagină, sub antet, stă titlul mare (`.orar-titlu-mare` > `.orar-titlu-text` > `h1`, opțional cu un `span` mic deasupra);
  - după primii 60px de derulare, titlul mare se estompează, iar titlul mic apare **la mijlocul** antetului (`#pageTitle` pe tab-uri, `.clienta-title` pe ecranele `.stil-nou-ecran`), iar antetul devine sticlă (alb 0,55 / întunecat 0,6, blur 10px);
  - butoanele din antet sunt bule rotunde de sticlă de 40px. Dacă există buton doar pe o parte, pune pe cealaltă un loc gol de 40px (`.meniu-antet-loc`), ca titlul să rămână centrat;
  - fără avatar, nume sau alte elemente în antet în locul titlului.
  - **Excepție aleasă de utilizatoare: Meniul.** Nu are titlu mare. La derulare, în antet apar avatarul mic și numele (`.meniu-antet-profil`), la stânga, nu un titlu centrat.

- **Variabile comune** (definite pe `body`, temă deschisă și întunecată): `--m-text`, `--m-muted`, `--m-card`, `--m-btn`, `--m-border`, `--m-divider`, `--m-accent-text`, `--m-shadow`, `--m-float`, `--m-float-sm`. Le folosești pe acestea, nu culori noi.
- **Card de sticlă:** `background: var(--m-card); border: 1px solid var(--m-border); box-shadow: var(--m-shadow); border-radius: 24px;` (22px la carduri mici, 20px la pastile). Are `position: relative` și copiii lui primesc și ei `position: relative`.
- **Lumina din stânga-sus:** un `::before` absolut cu `linear-gradient(160deg, rgba(255,255,255,.16) 0%, transparent 32%)` pe tema întunecată și `rgba(255,255,255,.7) 0%, rgba(255,255,255,.12) 30%, transparent 48%` pe tema deschisă.
- **Câmpuri și butoane mici:** `background: var(--m-btn); border: 1px solid var(--m-border); box-shadow: var(--m-float-sm); border-radius: 12px`.
- **Butonul principal:** sticlă în culoarea accentului (`.fisa-scurta-actiune .fisa-scurta-actiune-principala`), cel secundar `.fisa-scurta-actiune`. Degradeul plin din `.btn` e stilul vechi: nu se folosește la nimic nou. Câmpul selectat primește conturul subțire în culoarea temei, pe colțuri rotunjite.
- **Antet de tabel / etichete:** `color: var(--m-muted)`, 0.7rem, fără bandă colorată. Separatoarele folosesc `var(--m-divider)`, iar ultimul rând nu are linie.
- **Cifre mari** (ca `.orar-cifra`): 1.6rem, 800, `letter-spacing: -0.5px`, cu eticheta dedesubt.
- **Text pe ecran:** pe containerul tab-ului pui `--text: var(--m-text); --text-muted: var(--m-muted); padding: 10px 8px 0;`.
- **Clasa `stil-nou` pe `body`** aduce fundalul cu pete de lumină, antetul transparent cu butoane-bulă și bara de jos de sticlă. Ca să treci un ecran pe stilul nou, adaugi id-ul tab-ului în cele două liste din `app.js`: cea din `comutaTab` și cea de la pornire, lângă `pe-orar`. `pe-orar` rămâne doar pentru ce ține strict de Orar (bara de zile, calibrarea).
- **Ecranele de deasupra aplicației** (`.clienta-app`: Notificări, conversații, poze) primesc clasa `stil-nou-ecran` pe ecran și `stil-nou-antet` pe `<header>`. Asta aduce fundalul, bulele de sticlă rotunde și antetul transparent, care devine sticlă cu titlul mic la derulare (listenerul de `scroll` din `app.js` pune `titlu-strans`). Titlul mare se pune în pagină cu `.orar-titlu-mare`.
- **Liste de sticlă (componente comune):** `.lista-titlu` pentru eticheta grupului („Azi”, „Antrenament”) și `.lista-sticla` pentru cardul cu rânduri despărțite de `--m-divider`. Le folosesc Notificările, Istoricul și Meniul. Rândurile de meniu (`.drawer-nav-card`) din `.lista-sticla` devin automat rânduri fără card propriu, cu iconița în bulă.
- **Titlul mare și cifrele de sus:** refolosești `.orar-titlu-mare` / `.orar-titlu-text` și `.orar-cifre` / `.orar-cifra` (variante de culoare `-verde`, `-rosu`, `-portocaliu`, `-accent`). Ca filtru, `.orar-cifra` e `<button>`, iar cea aleasă primește clasa `activ`.
- **Avatar:** `.slot-num` cu `avatarSlotHtml(c)`, iar apăsarea deschide `arataFisaScurta(id)`.
- Culorile de sens rămân cele din `CLAUDE.md` (verde, roșu, portocaliu Hold).

## Stilul vechi: nu se mai folosește nicăieri

Nimic nou (și nicio reparație) nu folosește piesele de mai jos, nici „ca să fie la fel ca alt loc” care le mai are. Dacă dai peste ele pe un ecran la care lucrezi, le treci pe echivalentul nou.

| Vechi | Nou |
|---|---|
| `.btn` plin, cu degradeu și text alb | `.fisa-scurta-actiune` (sticlă) și `.fisa-scurta-actiune-principala` (accent) |
| `.theme-option-btn` cu `.active` în degradeu | `.pastile-egale` / `.obiectiv-pastile` cu `button.active` |
| `.card`, chenare cu dungă colorată în stânga | `.lista-sticla` (+ `.lista-titlu` deasupra), culoarea de sens într-o iconiță `.acasa-rand-icon` |
| `plan-ex-input`, câmpuri mici fără card | `.cautare-client-camp` (48px, colțuri 16px), cu eticheta `.obiectiv-camp` |
| `btn-clear`, butoane text fără formă | `.fisa-scurta-actiune`; ștergere: `.fisa-scurta-actiune.obiectiv-sterge` |
| bule rotunde gri semi-transparente | `.header-icon-bubble-btn` sau aceleași valori (`--m-border`, `--m-float`, fundal aproape opac peste cameră) |
| `icon-192.png` / `icon-512.png` / `icon-blue.png` scrise de mână în interfață | iconița paletei alese: `link[rel="icon"]` (urmează paleta) sau `icon-${paleta}.png` |

Ștergerile de liste sau date cer confirmare cu `customConfirm`.

## Starea redesign-ului

Toate ecranele și ferestrele sunt pe stilul nou (decembrie 2026). Orice ecran sau fereastră nouă se face direct pe el, din piesele existente:
- cifre de sus: `htmlCifra`, `cifraFataDeLunaTrecuta`, `scurteazaEticheteCifre`
- submeniurile din sertar: rândurile într-un `.lista-sticla`, antetul cu `stil-nou-antet` (`#appDrawer` are deja `stil-nou-ecran`)
- ferestrele de jos: `deschideFoaieChat` / ferestrele existente, cu mânerul și `trageInJosCaSaInchizi`

## Verificare înainte de „gata”

- `git diff` doar pe ecranul cerut. Dacă diff-ul adaugă reguli la sfârșitul `style.css`, regula 1 a fost încălcată.
- Compari stilurile calculate înainte și după pe celelalte tab-uri: o fotografie din pagină cu `getComputedStyle` pe toate elementele din fiecare `.tab-content`, pe ambele teme. Celelalte ecrane trebuie să rămână identice.
- 360 / 390 / 448 / desktop, temă deschisă și întunecată: fără scroll orizontal și fără butoane cu textul rupt pe două rânduri.
