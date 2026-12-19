---
name: traduceri
description: Reguli pentru suportul bilingv RO/EN din B-Fit Studio - dicționarul i18n, funcția t(), schimbarea limbii. Folosește când adaugi sau modifici orice text vizibil în interfață (butoane, etichete, toast-uri, mesaje, placeholder-e).
---

# Traduceri RO / EN

## Cum funcționează

- **Calea obișnuită (aproape tot codul):** `tr('text ro', 'text en')` direct în șablon, după limba curentă.
- **Dicționarul vechi:** `i18n` la începutul `app.js`, blocurile `ro` și `en` cu aceleași chei. `t('cheie')` întoarce textul în limba curentă; dacă lipsește în EN, cade pe RO, apoi pe numele cheii.
- Limba curentă: `currentLang`, salvată în `localStorage['beatrix_lang']`, implicit `ro`.
- `seteazaLimba(lang)` schimbă limba și re-randează tot: `aplicaTraduceriInterfataStatic()` (textele fixe din HTML, setate prin ID), apoi orarul, programările, selectoarele și istoricele.
- Titlurile tab-urilor sunt separat, în `tabsOrder` (`titleRo` / `titleEn`), nu în `i18n`.

## Reguli pentru text nou

1. Orice text vizibil nou are ambele limbi: în JS `tr('ro', 'en')`, niciodată text doar în română. Cheile din `i18n` se folosesc doar unde există deja (`t('cheie')`); nu adăuga chei noi.
2. Text fix din `index.html`: atributele `data-en` / `data-en-placeholder` / `data-en-title` / `data-en-aria` (mai jos). Pentru un element cu ID schimbat din JS, linia în `aplicaTraduceriInterfataStatic()`.
3. HTML generat dinamic se traduce la randare; randarea e rechemată de `seteazaLimba`.
4. Diacriticele în RO se păstrează (ă, â, î, ș, ț). Textele sunt neutre ca gen („client”, „antrenor”) și fără „;”.
5. Unitățile și conținutul (alimente, rețete) merg și pentru utilizatori din afara României.

## Alte mecanisme existente

- **Texte fixe din `index.html`:** atributele `data-en`, `data-en-placeholder`, `data-en-title`, `data-en-aria` pe elementul cu textul (fără copii HTML). `aplicaTraduceriAtribute()` (chemată din `aplicaTraduceriInterfataStatic`) le schimbă și păstrează originalul în `data-ro*`.
- **Valori salvate în română** (abonamente „8 sedinte”, statusuri, luni, status exerciții): rămân în română în bază; la afișare `traduceValoare(text)` folosind `TRADUCERI_VALORI_EN`. Opțiunile din `<select>` care se potrivesc sunt traduse automat.
- **Nu se traduc:** datele utilizatoarei (nume, titluri de planuri, mențiuni) și tipurile de antrenament (Fesieri, Picioare…).

## Excepții existente

Există câteva texte traduse inline cu `currentLang === 'en' ? ... : ...` (ex. în `randeazaOrarInstant`) și câteva toast-uri doar în română (ex. „Eroare sincronizare” în `callBackend`). Nu le muta în `i18n` decât dacă sarcina o cere; codul nou urmează regulile de mai sus.

## Verificare

După modificări, comută limba în aplicație pe ecranul afectat și caută text rămas în română. Dacă ai atins `i18n`, cheile `ro` și `en` trebuie să rămână identice.
