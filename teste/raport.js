// Raportul de încasări: perioade, totaluri, plățile de verificat, fișierele Excel (cu registrul de încasări și corecturile), CSV și PDF,
// documentul plății: salvat, corectat, numărul următor
const { bazaDeProba, deschide, ruleaza, contextNou } = require('./comun');
ruleaza('raport', async ({ b, ok, adresa }) => {
  const erori = [], baza = bazaDeProba(), restul = baza.raspunde, trimise = [];
  let corecturi = [];
  baza.raspunde = async r => {
    const q = r.request(), ce = new URL(q.url()).pathname.split('/').pop();
    if (ce === 'inregistreaza_abonament' && q.method() === 'POST') trimise.push(q.postDataJSON().p_plata);
    if (!['incasari', 'incasari_corecturi'].includes(ce) || q.method() === 'OPTIONS') return restul(r);
    if (q.method() !== 'GET') trimise.push([].concat(q.postDataJSON())[0]);
    if (corecturi === null) return r.fulfill({ status: 404, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: '{"message":"x"}' });
    return r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify(ce === 'incasari' ? [] : corecturi) });
  };
  const cx = await contextNou(b, baza);
  await cx.clock.setFixedTime(new Date(2026, 11, 20, 12, 0));
  const p = await deschide(cx, adresa, {}, erori);
  const e = (ce, primit, asteptat) => ok(ce, JSON.stringify(primit) === JSON.stringify(asteptat), { primit, asteptat });
  await p.evaluate(() => {
    let row = 0;
    const plata = (data, suma, moneda, metoda, x) => ({ row: ++row, data, clienta: "Ana O'Exemplu", client_id: 'c1', suma, moneda, metoda, tip: '8 sedinte', luna: '', ...x });
    DB.incasari = [
      plata('31.12.2025', '999', 'RON', 'Cash'),                                    // alt an
      plata('01.01.2026', '100', 'RON', 'Cash'),                                    // prima zi din an
      plata('30.09.2026', '200', 'RON', 'Card'),                                    // ultima zi din trimestrul 3
      plata('01.12.2026', '450', 'RON', 'Cash'), plata('31.12.2026', '0.10', 'RON', 'Cash'), // marginile lunii, a doua în viitor
      plata('05.12.2026', '0.20', 'RON', 'Cash'), plata('05.12.2026', '1.250,50', 'RON', 'Card'),
      plata('06.12.2026', '90', 'EUR', 'Card'), plata('06.12.2026', '90', 'EUR', 'Card'),    // dublă
      plata('07.12.2026', '0', 'RON', '-', { tip: 'Sedinta Gratuita' }),            // gratuită: nimic de verificat
      plata('08.12.2026', '0', 'RON', 'Cash'), plata('09.12.2026', '70', '', '-'),  // suma 0; fără metodă, fără monedă (cea din Setări)
      plata('10.12.2026', '-', 'RON', 'Card'), plata('-', '50', 'RON', 'Cash')      // fără sumă; fără dată
    ];
    incLuna = { an: 2026, luna: 11 };
    trimiteSauDescarcaFisier = async (blob, nume, titlu, descarca) => { window.fisier = { nume, descarca: !!descarca, text: new TextDecoder('utf-8', { ignoreBOM: true }).decode(await blob.arrayBuffer()) }; };
    imagineDataUrl = async () => null;
    pdfMake = { vfs: {}, createPdf: d => ({ getBlob: gata => { window.docPdf = d; gata(new Blob(['x'])); } }) };
    document.getElementById('navBtnIncasari').click();
  });
  await p.click('#tabIncasari .inc-raport-rand');
  const vede = () => p.evaluate(() => [...document.querySelectorAll('#raportIncCorp .lista-titlu, #raportIncCorp .prog-row')].filter(x => x.textContent !== 'Format').map(x => x.classList.contains('lista-titlu') ? x.textContent.trim() : [...x.querySelectorAll('.prog-name, .prog-sub, b')].map(y => y.textContent).join(' | ')));
  const alege = i => p.evaluate(i => document.querySelectorAll('#raportIncCorp .jz-perioade button')[i].click(), i);
  const perioada = () => p.evaluate(() => [raportInc.de, raportInc.pana, etichetaRaportInc()]);
  e('se deschide pe luna din istoric', await perioada(), ['2026-12-01', '2026-12-31', 'Decembrie 2026']);
  e('totaluri pe monedă și metodă, plățile de verificat', await vede(), [
    '1.770,80 RON', 'Card | 2 plăți | 1.250,50', 'Cash | 4 plăți | 450,30', 'Fără metodă | 2 plăți | 70,00',
    '180,00 EUR', 'Card | 2 plăți | 180,00',
    'De verificat (6)', "Ana O'Exemplu | fără dată | 50,00 RON", "Ana O'Exemplu | 6 dec. 2026 · posibil trecută de două ori | 90,00 EUR", "Ana O'Exemplu | 8 dec. 2026 · suma e 0 | 0,00 RON",
    "Ana O'Exemplu | 9 dec. 2026 · fără metodă de plată | 70,00 RON", "Ana O'Exemplu | 10 dec. 2026 · fără sumă | –", 'Arată toate (6)']);
  await p.evaluate(() => document.querySelector('#raportIncCorp .prog-row-client:last-child').click());
  e('lista întreagă', (await vede()).slice(-2), ["Ana O'Exemplu | 10 dec. 2026 · fără sumă | –", "Ana O'Exemplu | 31 dec. 2026 · data e în viitor | 0,10 RON"]);
  await alege(1);
  e('trimestrul de azi', await perioada(), ['2026-10-01', '2026-12-31', 'Trimestrul 4, 2026']);
  await p.evaluate(() => document.querySelector('#raportIncCorp .drawer-nav-btn').click());
  e('trimestrul de dinainte, cu ultima lui zi', [await perioada(), (await vede()).slice(0, 2)], [['2026-07-01', '2026-09-30', 'Trimestrul 3, 2026'], ['200,00 RON', 'Card | 1 plată | 200,00']]);
  await alege(2);
  e('anul întreg, fără anul trecut', [await perioada(), (await vede())[0]], [['2026-01-01', '2026-12-31', '2026'], '2.070,80 RON']);

  // Excel: fișierul e un zip fără compresie, deci textul se citește direct
  const apasa = i => p.evaluate(async i => { window.fisier = null; document.querySelectorAll('#raportIncFormat .pastile-egale button')[i].click(); document.querySelector('.raport-inc-actiuni button').click(); for (let k = 0; k < 40 && !window.fisier; k++) await new Promise(r => setTimeout(r, 50)); return window.fisier; }, i);
  corecturi = [{ incasare_row: 4, la: '2026-12-10T09:00:00Z', vechi: { suma: '400', document: null }, nou: { suma: '450', document: 'Chitanța 7' } }, { incasare_row: 1, la: '2026-12-10T09:00:00Z', vechi: { suma: '1' }, nou: { suma: '2' } }];
  const citesteFoi = x => x.text.split('<worksheet').slice(1).map(f => [...f.matchAll(/<row [^>]*>(.*?)<\/row>/g)].map(r => [...r[1].matchAll(/<c r="([A-Z])\d+"[^>]*>(?:<v>|<is><t[^>]*>)([^<]*)/g)].map(c => c[1] + ':' + c[2]).join(' ')));
  const xls = await apasa(0), foi = citesteFoi(xls);
  e('numele fișierului', xls.nume, 'B-Fit incasari 2026-01-01 2026-12-31.xlsx');
  e('foile Excel', [...xls.text.matchAll(/<sheet name="([^"]+)"/g)].map(x => x[1]), ['Rezumat', 'Plăți', 'Registru', 'Corecturi']);
  ok('se descarcă, fără meniul de distribuire', xls.descarca, xls.descarca);
  e('câte un rând pe plată, cu data și suma ca numere', [foi[1].length, foi[1][1], foi[1][5]], [13, "A:1 B:46023 D:Ana O'Exemplu E:8 ședințe F:Cash G:Numerar H:100 I:RON", "A:5 B:46361 D:Ana O'Exemplu E:8 ședințe F:Card G:Bancă H:1250.5 I:RON"]);
  ok('plata de verificat e marcată în Excel', foi[1][6].endsWith('H:90 I:EUR') && foi[1][7].endsWith('J:posibil trecută de două ori') && /<c r="J8"[^>]* s="10"/.test(xls.text), foi[1].slice(6, 8));
  e('rezumatul: pe metode, numerar și bancă, abonamente și luni, în fiecare monedă', foi[0], ['A:Raport de încasări', 'A:Proba · 2026', 'A:Făcut pe 20 dec. 2026',
    '', 'A:Metodă B:Plăți C:RON', 'A:Card B:3 C:1450.5', 'A:Cash B:5 C:550.3', 'A:Fără metodă B:2 C:70', 'A:Total B:10 C:2070.8',
    '', 'A:Numerar și bancă B:Plăți C:RON', 'A:Bancă B:3 C:1450.5', 'A:Numerar B:5 C:550.3', 'A:Fără metodă B:2 C:70', 'A:Total B:10 C:2070.8',
    '', 'A:Abonament B:Plăți C:RON', 'A:8 ședințe B:9 C:2070.8', 'A:Ședință gratuită B:1 C:0', 'A:Total B:10 C:2070.8',
    '', 'A:Luna B:Plăți C:RON', 'A:Ianuarie 2026 B:1 C:100', 'A:Septembrie 2026 B:1 C:200', 'A:Decembrie 2026 B:8 C:1770.8', 'A:Total B:10 C:2070.8',
    '', 'A:Metodă B:Plăți C:EUR', 'A:Card B:2 C:180', 'A:Total B:2 C:180', '', 'A:Numerar și bancă B:Plăți C:EUR', 'A:Bancă B:2 C:180', 'A:Total B:2 C:180', '', 'A:Abonament B:Plăți C:EUR', 'A:8 ședințe B:2 C:180', 'A:Total B:2 C:180', '', 'A:Luna B:Plăți C:EUR', 'A:Decembrie 2026 B:2 C:180', 'A:Total B:2 C:180',
    '', 'A:De verificat: 5 plăți, marcate în listă.', 'A:Fără dată, neincluse în raport: 1 plată.', 'A:Evidență din aplicație, nu ține loc de factură sau bon fiscal. Cheltuielile nu sunt incluse.']);
  e('registrul: coloanele modelului oficial', foi[2][0], 'A:Nr. crt. B:Data C:Documentul (fel, număr) D:Explicații E:Încasări numerar F:Încasări bancă G:Plăți numerar H:Plăți bancă');
  e('registrul: numerar și bancă separat, valuta doar la explicații, total pe lună', foi[2].slice(1), [
    "A:1 B:46023 D:Ana O'Exemplu · 8 ședințe E:100", 'D:Total Ianuarie 2026 E:100 F:0', "A:2 B:46295 D:Ana O'Exemplu · 8 ședințe F:200", 'D:Total Septembrie 2026 E:0 F:200',
    "A:3 B:46357 D:Ana O'Exemplu · 8 ședințe E:450", "A:4 B:46361 D:Ana O'Exemplu · 8 ședințe E:0.2", "A:5 B:46361 D:Ana O'Exemplu · 8 ședințe F:1250.5",
    "A:6 B:46362 D:Ana O'Exemplu · 8 ședințe · 90,00 EUR, de convertit în RON la cursul BNR", "A:7 B:46362 D:Ana O'Exemplu · 8 ședințe · 90,00 EUR, de convertit în RON la cursul BNR",
    "A:8 B:46365 D:Ana O'Exemplu · 8 ședințe · 70,00 RON, fără metodă de plată", "A:9 B:46387 D:Ana O'Exemplu · 8 ședințe E:0.1", 'D:Total Decembrie 2026 E:450.3 F:1250.5']);
  e('corecturile plăților din perioadă', foi[3].slice(1), ["A:46366 B:Ana O'Exemplu C:46357 D:Sumă: 400 → 450, Document: – → Chitanța 7"]);
  corecturi = null;
  const faraCorecturi = citesteFoi(await apasa(0));
  ok('corecturile necitite se spun în fișier', faraCorecturi[3][1].includes('nu s-au putut citi'), faraCorecturi[3]);
  corecturi = [];
  e('fără corecturi, fără foaia lor', citesteFoi(await apasa(0)).length, 3);
  await p.evaluate(() => seteazaSetariStudio({ moneda: 'EUR' }, true));
  const eur = citesteFoi(await apasa(0))[2];
  e('alt studio decât în lei: registrul în moneda lui, fără coloanele românești de plăți', [eur[0], eur[5], eur[6], eur[eur.length - 1]], ['A:Nr. crt. B:Data C:Documentul (fel, număr) D:Explicații E:Încasări numerar F:Încasări bancă',
    "A:3 B:46357 D:Ana O'Exemplu · 8 ședințe · 450,00 RON, de convertit în EUR", "A:4 B:46361 D:Ana O'Exemplu · 8 ședințe · 0,20 RON, de convertit în EUR", 'D:Total Decembrie 2026 E:0 F:180']);
  e('numerarul, și în alte limbi', await p.evaluate(() => ['Cash', 'Numerar', 'Bar', 'Efectivo', 'Card', 'Barclays', 'PayPal', ''].map(felMetoda)), ['numerar', 'numerar', 'numerar', 'numerar', 'banca', 'banca', 'banca', '']);
  await p.evaluate(() => seteazaSetariStudio({ moneda: 'RON' }, true));
  // CSV: separatorul și zecimalele după telefon, diacriticele cu BOM, un nume ca o formulă nu rulează în Excel
  await p.evaluate(() => { window.vechi = DB.incasari; DB.incasari = [...vechi, { row: 99, data: '02.12.2026', clienta: '=1+1; "x"', suma: '5', moneda: 'RON', metoda: 'Cash', tip: '8 sedinte' }]; schimbaRaportInc('luna', '2026-12-01'); });
  const csv = await p.evaluate(async () => { const o = {}; for (const l of ['ro-RO', 'en-US']) { Object.defineProperty(navigator, 'language', { value: l, configurable: true }); o[l] = new TextDecoder('utf-8', { ignoreBOM: true }).decode(await csvRaportInc().arrayBuffer()).split('\r\n'); } return o; });
  e('CSV în română', [csv['ro-RO'].length, csv['ro-RO'].slice(0, 3), csv['ro-RO'][4]], [13, ['\ufeffData;Document;Client;Abonament;Metodă;Fel;Sumă;Monedă;De verificat', "2026-12-01;;Ana O'Exemplu;8 ședințe;Cash;Numerar;450,00;RON;", `2026-12-02;;"'=1+1; ""x""";8 ședințe;Cash;Numerar;5,00;RON;`], "2026-12-05;;Ana O'Exemplu;8 ședințe;Card;Bancă;1250,50;RON;"]);
  e('CSV cu punct zecimal', csv['en-US'][4], "2026-12-05,,Ana O'Exemplu,8 ședințe,Card,Bancă,1250.50,RON,");
  await p.evaluate(() => { DB.incasari = vechi; schimbaRaportInc('an', '2026-12-01'); });
  e('formatul ales se ține minte și dă numele butonului', [(await apasa(1)).nume, await p.evaluate(() => { deschideRaportIncasari(); schimbaRaportInc('an', '2026-12-01'); return [document.querySelector('#raportIncFormat .active').textContent, document.querySelector('.raport-inc-actiuni button').textContent]; })], ['B-Fit incasari 2026-01-01 2026-12-31.csv', ['CSV', 'Descarcă CSV']]);
  e('„Trimite” doar unde formatul poate fi trimis', await p.evaluate(() => ['xlsx', 'pdf'].map(f => { navigator.canShare = x => x.files[0].type === 'application/pdf'; alegeFormatRaportInc(f); return [...document.querySelectorAll('.raport-inc-actiuni button')].map(b => b.textContent).join(); })), ['Descarcă Excel', 'Descarcă PDF,Trimite']);
  const pdf = await apasa(2), textPdf = await p.evaluate(() => JSON.stringify(docPdf.content));
  ok('PDF-ul are perioada, totalurile și lunile', pdf.nume.endsWith('.pdf') && ['Proba', '2.070,80 RON', '180,00 EUR', 'Septembrie 2026', 'De verificat: 5 plăți', 'Fără dată, neincluse în raport: 1 plată', 'Bancă: 1.450,50 · Numerar: 550,30', 'Lista plăților', '1 ian. 2026', 'posibil trecută de două ori'].every(x => textPdf.includes(x)), textPdf.slice(0, 600));

  await alege(3);
  await p.evaluate(() => { const c = document.getElementById('raportIncDe'); c.value = '2026-12-06'; c.dispatchEvent(new Event('change')); });
  await p.evaluate(() => { const c = document.getElementById('raportIncPana'); c.value = '2026-12-06'; c.dispatchEvent(new Event('change')); });
  e('interval ales', [(await perioada()).slice(0, 2), (await vede())[0]], [['2026-12-06', '2026-12-06'], '180,00 EUR']);
  await p.evaluate(() => { const c = document.getElementById('raportIncDe'); c.value = '2026-12-09'; c.dispatchEvent(new Event('change')); });
  e('un început după sfârșit nu se ia', (await perioada()).slice(0, 2), ['2026-12-06', '2026-12-06']);

  // Apăsată, plata de verificat se deschide la editare (numele cu apostrof nu strică legătura)
  await p.evaluate(() => [...document.querySelectorAll('#raportIncCorp .prog-row-client')].pop().click());
  await p.waitForTimeout(500);
  e('plata de verificat se deschide la editare', await p.evaluate(() => [document.getElementById('editIncClienta').value, document.getElementById('editIncData').value, !!document.getElementById('raportIncCorp')]), ["Ana O'Exemplu", '2026-12-06', false]);
  // Documentul plății
  const salveaza = async doc => { trimise.length = 0; await p.evaluate(doc => { document.getElementById('editIncDocument').value = doc; salveazaModificareIncasare(); }, doc); await p.waitForTimeout(400); return trimise.map(x => ['document' in x, x.document]); };
  await p.evaluate(() => { DB.incasari[8].document = 'Chitanța 099'; inchideModalEditareIncasare(); deschideModalEditareIncasare(encodeURIComponent(JSON.stringify(DB.incasari[8]))); });
  e('documentul apare la editare', await p.evaluate(() => document.getElementById('editIncDocument').value), 'Chitanța 099');
  e('neatins, nu se retrimite', await salveaza('Chitanța 099'), [[false, undefined]]);
  await p.evaluate(() => deschideModalEditareIncasare(encodeURIComponent(JSON.stringify(DB.incasari.find(i => i.row === 9) || { row: 9, clienta: 'Ana Exemplu', data: '06.12.2026', suma: '90', moneda: 'EUR', metoda: 'Card', tip: '8 sedinte', document: 'Chitanța 099' }))));
  e('corectat, se salvează', await salveaza('Factura 12'), [[true, 'Factura 12']]);
  await p.evaluate(() => {
    inchideModalEditareIncasare();
    DB.incasari = ['Chitanța 099', '', 'Chitanța 099'].map((document, k) => ({ row: k + 1, data: `0${k + 1}.12.2026`, clienta: 'Ana Exemplu', client_id: 'c1', suma: '450', moneda: 'RON', metoda: 'Cash', tip: '8 sedinte', document }));
    deschideIncasareNoua();
  });
  e('numărul următor, propus', await p.evaluate(() => { document.querySelector('#incDocumentUrmator button').click(); return document.getElementById('incasareDocument').value; }), 'Chitanța 100');
  trimise.length = 0;
  await p.evaluate(() => { inchideIncasareNoua(); return new Promise(gata => callBackend('inregistreazaAbonament', { nume: 'Ana Exemplu', suma: '450', metoda: 'Cash', tip: '8 sedinte', dataPlata: '2026-12-20', dataStart: '2026-12-20', mod: 'inlocuieste', document: 'Chitanța 100' }, gata, gata)); });
  e('plata nouă pleacă cu documentul', trimise.filter(x => x.suma).map(x => x.document), ['Chitanța 100']);
  await p.evaluate(() => { DB.incasari = ['', 'Chitanța 099', '', 'Chitanța 099'].map((document, k) => ({ row: k + 1, data: `0${k + 1}.12.2026`, clienta: 'Ana Exemplu', client_id: 'c1', suma: '450', moneda: 'RON', metoda: 'Cash', tip: '8 sedinte', document })); deschideRaportIncasari(); });
  e('documentul cerut abia după primul trecut, chitanța repetată, de verificat', (await vede()).slice(2), ['De verificat (2)', 'Ana Exemplu | 3 dec. 2026 · fără document | 450,00 RON', 'Ana Exemplu | 4 dec. 2026 · document cu număr repetat | 450,00 RON']);
  await p.evaluate(() => { DB.incasari = []; deschideRaportIncasari(); });
  e('perioadă goală: fără fișiere', await p.evaluate(() => [document.querySelector('#raportIncCorp .notificari-gol').textContent, document.querySelectorAll('.raport-inc-actiuni').length]), ['Nicio plată în perioada asta.', 0]);
  await p.evaluate(() => { inchideFisaScurta(); currentLang = 'en'; DB.incasari = [{ row: 1, data: '05.12.2026', clienta: 'Ana', suma: '1250.50', moneda: 'EUR', metoda: '-', tip: '8 sedinte' }]; deschideRaportIncasari(); });
  e('în engleză', await vede(), ['1,250.50 EUR', 'No method | 1 payment | 1,250.50', 'To check (1)', 'Ana | 5 Dec 2026 · no payment method | 1,250.50 EUR']);
  // Contul nou: moneda după țara telefonului, fără metodele românești în afară. Conturile vechi rămân pe lei
  for (const [timezoneId, locale, creat, astept] of [['Europe/Bucharest', 'en-US', '2027-01-10', 'RON 5'], ['Europe/London', 'ro-RO', '2027-01-10', 'GBP 3'], ['Europe/Madrid', 'es-ES', '2027-01-10', 'EUR 3'],
    ['America/New_York', 'en-US', '2027-01-10', 'USD 3'], ['America/Toronto', 'en-CA', '2027-01-10', 'CAD 3'], ['Europe/London', 'en-GB', '2026-01-01', 'RON 5']]) {
    const c2 = await b.newContext({ timezoneId, locale, serviceWorkers: 'block' });
    await c2.route(/supabase\.co|workers\.dev/, bazaDeProba().raspunde);
    const p2 = await deschide(c2, adresa, { creat }, erori);
    e(`cont ${creat.slice(0, 4)} din ${timezoneId}`, await p2.evaluate(() => `${setariStudio.moneda} ${setariStudio.metodePlata.length}`), astept);
    await c2.close();
  }
  ok('fără erori în pagină', !erori.length, erori);
});
