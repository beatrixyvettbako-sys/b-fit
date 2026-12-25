# B-Fit Studio

Aplicație web pentru antrenori și clienții lor: orar, programări, fișe, încasări, planuri de antrenament și alimentare, nutriție, progres, mesaje, comunitate.
Două roluri (`rolUtilizator`): **antrenor** (tab-urile Orar, Confirmări, Clienți, Încasări și meniul) și **client** (`#clientaScreen`: Acasă, Programări, Nutriție, Progres).
Comunică cu utilizatoarea în română, concis și tehnic, fără introduceri sau concluzii inutile.

## Arhitectură

- **Frontend:** SPA / PWA vanilla (fără framework, fără build). Folosită în principal ca aplicație instalată pe telefon; trebuie să meargă identic în browser mobil și desktop.
  - `index.html`: markup, `style.css`: stiluri, `app.js`: toată logica (~34.000 linii), `sw.js`: service worker, `manifest.json`.
  - `sabloane.js`: biblioteca de exerciții, șabloane de planuri, alimente și rețete. `corp.js`: harta mușchilor. `vendor/`: Supabase și ZXing (scanner), locale. `splash/`: ecranele de pornire iPhone. `termeni.html`, `confidentialitate.html`.
- **Backend:** Supabase (`app.js`, sus: `SUPABASE_URL`, `SUPABASE_KEY` publishable).
  - **Două proiecte:** local (`localhost` / `127.0.0.1`, port 5500) aplicația folosește automat proiectul de **staging** (`STAGING_URL`); pe domeniu, producția. Testele se fac pe staging.
  - Date: peste 35 de tabele și funcții SQL (`rpc`). Orarul, clienții, încasările și prezențele trec prin `executaActiuneSupabase()` apelată din `callBackend()`, restul prin `supabaseClient` direct.
  - Scripturile SQL sunt în folderul local `sql/` (nu e în git), rulate de mână întâi pe staging, apoi pe producție.
  - Autentificare: Supabase Auth (email/parolă, cod pe email, Google, passkey). Avatare: Storage, bucket `avatars`.
  - Tabele, funcții și reguli → skill-ul `supabase-date`.
- Google Sheets / Apps Script (`Code.gs`) a fost backend-ul vechi; a fost scos complet din cod. Nu-l reintroduce.
- **Cache local:** `DB` (în memorie) + `localStorage["BFIT_DB_LOCAL"]` pentru afișare instant; preferințe în `beatrix_lang`, `beatrix_theme`, `beatrix_accent` (paleta) și `beatrix_setari_orar`.
- **Hosting:** GitHub Pages din branch-ul `main` al `beatrixyvettbako-sys/b-fit`, subdomeniu `app.beatrixyvett.com` (fișierul `CNAME` trebuie să rămână în repo; DNS: CNAME `app` în Namecheap). Domeniul principal `beatrixyvett.com` e rezervat pentru site-ul de prezentare. Link-urile de share folosesc constanta `URL_APLICATIE` din `app.js`. Branch-ul `gh-pages` e vechi și nefolosit.

## Flux de lucru

1. Înainte de cod, scriu pe scurt ținta verificabilă („gata” = ce trebuie să se vadă / să se salveze) și verific exact asta la final. La sarcini triviale, o propoziție ajunge.
2. Modific fișierele local, chirurgical (diff-uri mici, nu rescrieri de fișiere întregi).
3. Utilizatoarea testează local în browser (desktop + Device Toolbar pe mobil). Panoul din dreapta: `preview_start` cu `.claude/launch.json`: `b-fit` (`http://127.0.0.1:5500`, sesiunea de antrenor) și `b-fit-client` (`http://localhost:5500`, sesiunea „Client Test”). Cele două adrese țin conturi separate.
   - Pe Android verific în emulator (adb + Chrome). iOS doar ca WebKit.
   - La orice modificare vizuală verific pe mai multe lățimi de telefon, nu pe una singură: **360** (Android mic), **390** (iPhone), **448** (Android mare, ex. Pixel 8 Pro) și desktop. Fără text rupt pe două rânduri în butoane, fără scroll orizontal, fără elemente tăiate.
4. Commit + push **doar** când utilizatoarea cere explicit (skill-ul `/publica`). Niciodată din proprie inițiativă.

## Principii de inginerie

- Gândește înainte de a coda: înțelege problema și codul existent înainte să modifici ceva.
- Cea mai simplă soluție suficient de bună pentru producție. YAGNI, KISS, DRY. Fără abstractizări premature, layere în plus sau programare defensivă excesivă.
- Modificări minimale, strict pe cerință. Nu refactoriza și nu „curăța” cod fără legătură cu sarcina.
- Reutilizează utilitarele existente în loc să scrii altele noi, de exemplu `normalizeazaOraUi`, `gasesteClientaValida`, `actualizeazaStilSelect`, `t()`, `showToast`, `customConfirm`.
- Repară cauza, nu simptomul.
- Fără dependențe sau librării noi când JS nativ și CSS pur sunt suficiente.
- Riscurile reale de urmărit: sincronizarea cu Supabase, cache-ul PWA / service worker, persistența offline (`BFIT_DB_LOCAL`), diferențele standalone vs browser.
- Oprește-te când soluția e corectă și stabilă; fără cosmetizări fără beneficiu.

## Fără halucinații

- Citește codul înainte să afirmi ceva despre el. Nu inventa funcții, ID-uri, clase CSS, tabele sau coloane; verifică-le cu căutare în fișiere.
- Separă clar ce ai verificat în cod de ce deduci.
- Structura completă a bazei Supabase (coloane, RLS, triggere) nu e în repo. Se vede ce folosește `app.js` și ce au schimbat scripturile din `sql/`, nu și ce s-a creat direct în panou. Dacă o sarcină depinde de baza de date, spune ce nu poți verifica.
- La ambiguitate reală, pune o întrebare scurtă înainte de a scrie cod.

## Zero regresii

- La orice ajustare vizuală e interzisă eliminarea sau redenumirea ID-urilor HTML, a claselor de stare folosite în JS (`.is-expanded`, `.hour-block-current-highlight`, `state-ora-17/18` etc.), a listenerilor, a atributelor `onclick`, a `list="listaClienteVizibile"` și a funcțiilor de randare.
- `index.html` și `app.js` sunt legate prin ID-uri: înainte să schimbi sau să ștergi un ID, caută-l în ambele fișiere.
- Modificările din `style.css` nu trebuie să strice calculele din `app.js` bazate pe înălțimi (`header`, `#dayButtonsContainer`, `#bottomNav`, vezi skill-ul `orar-layout`).
- După o editare, verifică cu `git diff` că nu s-a pierdut nimic în afara cerinței.

## Identitate vizuală

- Paleta implicită: albastru (`blue`), primary `#335c8f`, accent `#3b82f6` (decis 2026-12-18). Iconițele fixe (aplicația instalată, tab, previzualizarea linkurilor, `manifest.json`) rămân albastre. Alte palete la alegere din Setări (`data-accent`: petrol, mov, red, green, orange, graphite), deci în cod doar `var(--primary)` / `var(--accent-purple)`, niciodată culori fixe pentru ele.
- Doar stilul nou (sticla din Orar). Piesele vechi (`.btn` cu degradeu, `.theme-option-btn`, `.card`, `plan-ex-input`, `btn-clear`, `icon-192.png` / `icon-blue.png` scrise de mână în ecrane în locul iconiței paletei alese) nu se mai folosesc nicăieri: lista cu echivalentele noi e în skill-ul `stil-nou`.
- Culori fixe, la fel în toate paletele: Verde (confirmări, sume) `#15803d` · Roșu (anulări, absențe) `#b91c1c` · Portocaliu (Hold) `#f5b041`.
- Header: titlul paginii + trigger-ul sertarului de calendar pe tab-ul Orar (`comutaExpandareBaraCalendar`). Poate fi rearanjat la cerere, cu listenerii și ID-urile intacte.
- Cardul „Finalul Programului” (`#endScheduleCard`): ilustrația cu ganteră și mesajele de final de zi.

## Skill-uri

- `publica`: versionare cache PWA + commit + push. Doar la cerere explicită.
- `orar-layout`: tab-ul Orar: sloturi, scroll automat, calibrare pe ecran.
- `traduceri`: suportul RO/EN.
- `supabase-date`: tabele, funcții SQL, linkuri publice și reguli de business pentru date.
- `cod-curat`: la orice modificare de cod: modifici în loc să adaugi, ștergi ce rămâne fără efect, fără duplicate, performanță pe telefon, verificare fără regresii.
- `stil-nou`: rețeta vizuală (sticla din Orar), piesele comune și lista pieselor vechi interzise.
- `lansare`: la orice funcție nouă și la bani, date, unități, cont, comunitate, sănătate, permisiuni: să meargă în orice țară și să respecte regulile Google Play și App Store.
- `comparatie-nisa`: înainte de funcții noi sau schimbări de flux: cum fac aplicațiile de top, ce reproșează utilizatorii, propunere mai bună.
