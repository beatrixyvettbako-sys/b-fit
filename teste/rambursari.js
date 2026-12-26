// Plata anulată (rămâne în istoric, nu se adună) și rambursarea (rând cu sumă negativă, legat de plata lui): ecranul, ce pleacă spre bază, totalurile și raportul
const { bazaDeProba, deschide, ruleaza, contextNou } = require('./comun');
ruleaza('rambursări', async ({ b, ok, adresa }) => {
  const erori = [], baza = bazaDeProba(), restul = baza.raspunde, antete = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  const json = (r, status, corp) => r.fulfill({ status, headers: antete, contentType: 'application/json', body: JSON.stringify(corp) });
  const plata = (row, data, suma, x) => ({ row, data, clienta: "Ana O'Exemplu", client_id: 'c1', suma, moneda: 'RON', metoda: 'Cash', tip: '8 sedinte', luna: '', document: null, anulata_la: null, rambursare_la: null, user_id: 'u1', ...x });
  let randuri, client, refuz = null, pierdut = false, trimise = [];
  const reia = () => { randuri = [plata(1, '02.12.2026', '450'), plata(2, '03.12.2026', '100.50', { metoda: 'Card' }), plata(3, '04.12.2026', '70', { tip: 'Sedinta Individuala' })]; client = { row: 1, id: 'c1', nume: "Ana O'Exemplu", tipAbonament: '8 sedinte', platit: true, user_id: 'u1' }; trimise = []; };
  reia();
  baza.raspunde = async r => {
    const q = r.request(), u = new URL(q.url()), ce = u.pathname.split('/').pop();
    if (!['incasari', 'cliente'].includes(ce) || q.method() === 'OPTIONS') return restul(r);
    const row = Number((u.searchParams.get('row') || '').replace('eq.', '')), corp = q.method() === 'GET' ? null : [].concat(q.postDataJSON())[0];
    if (ce === 'cliente') { if (corp) { trimise.push(['cliente', corp]); Object.assign(client, corp); return json(r, 200, []); } return json(r, 200, u.searchParams.get('id') && /object/.test(q.headers().accept) ? client : [client]); }
    if (!corp) return json(r, 200, randuri);
    trimise.push([q.method(), corp]);
    if (refuz) { const m = refuz; refuz = null; return json(r, 400, { code: 'P0001', message: m }); }
    if (q.method() === 'PATCH') Object.assign(randuri.find(x => x.row === row), corp);
    else if (randuri.some(x => x.cheie && x.cheie === corp.cheie)) return json(r, 409, { code: '23505', message: 'duplicate' });
    else randuri.push({ ...plata(randuri.length + 1), ...corp });
    if (pierdut) { pierdut = false; return r.abort('connectionreset'); }
    return json(r, 201, []);
  };
  const cx = await contextNou(b, baza);
  // Limbă scrisă neobișnuit, cum o dă Chrome pe calculatoarele GitHub: exportul nu se oprește din cauza ei
  await cx.addInitScript(() => Object.defineProperty(navigator, 'language', { get: () => 'en-US@posix' }));
  await cx.clock.setFixedTime(new Date(2026, 11, 20, 12, 0));
  const p = await deschide(cx, adresa, {}, erori);
  const e = (ce, primit, asteptat) => ok(ce, JSON.stringify(primit) === JSON.stringify(asteptat), { primit, asteptat });
  const pauza = () => p.waitForTimeout(400);
  // Datele aduse chiar din bază, ca să treacă prin aceeași citire ca în aplicație
  const adu = async () => { await p.evaluate(async () => { const d = await executaActiuneSupabase('getTotBazaDeDate', {}); DB.incasari = d.incasari; incLuna = { an: 2026, luna: 11 }; filtreazaIstoricIncasariInstant(); }); };
  await p.evaluate(() => { window.incarcaBazaDateSilencios = incarcaBazaDateSilencios = async () => { const d = await executaActiuneSupabase('getTotBazaDeDate', {}); DB.incasari = d.incasari; filtreazaIstoricIncasariInstant(); }; document.getElementById('navBtnIncasari').click(); });
  await adu();
  const lista = () => p.evaluate(() => [[...document.querySelectorAll('#incCifre .orar-cifra')].slice(0, 2).map(x => [...x.children].map(y => y.textContent).join(' ').replace(/\s+/g, ' ').trim()), [...document.querySelectorAll('#incasariLista .prog-row')].map(x => [x.querySelector('.prog-sub').textContent, x.querySelector('.inc-suma').textContent, x.classList.contains('plata-anulata')])]);
  const deschidePlata = i => p.evaluate(i => document.querySelectorAll('#incasariLista .prog-row')[i].click(), i);
  const butoane = () => p.evaluate(() => [...document.querySelectorAll('#editIncActiuni button')].map(x => x.textContent));
  const toast = () => p.evaluate(() => document.getElementById('customToast').innerText.replace(/\s+/g, ' ').trim());
  const confirma = () => p.evaluate(() => document.getElementById('modalBtnConfirm').click());
  const cifre0 = (await lista())[0];

  // Rambursare parțială
  await deschidePlata(2); await pauza();
  e('plata deschisă are cele două acțiuni', await butoane(), ['Rambursează', 'Anulează plata']);
  await p.evaluate(() => document.querySelector('#editIncActiuni button').click()); await pauza();
  e('rambursarea pornește de la toată suma, cu metoda plății și ziua de azi', await p.evaluate(() => [document.getElementById('rambSuma').value, document.querySelector('#rambMetode .activ').textContent, document.getElementById('rambData').value]), ['450', 'Cash', '2026-12-20']);
  const salveaza = async suma => { await p.evaluate(s => { document.getElementById('rambSuma').value = s; document.querySelector('#fisaScurta .incasare-salveaza').click(); }, suma); await pauza(); };
  for (const [s, text] of [['', 'Scrie suma'], ['0', 'Scrie suma'], ['-5', 'Scrie suma'], ['450,01', 'Cel mult 450,00 RON']]) { await salveaza(s); ok(`suma „${s}” nu pleacă`, !trimise.length && (await toast()).startsWith(text), [trimise, await toast()]); }
  await p.evaluate(() => [...document.querySelectorAll('#rambMetode button')].find(x => x.dataset.metoda === 'Card').click());
  pierdut = true;
  await salveaza('150,25');
  ok('răspuns pierdut: fereastra rămâne, cu butonul activ', await p.evaluate(() => !!document.getElementById('rambSuma') && !document.querySelector('#fisaScurta .incasare-salveaza').disabled));
  await salveaza('150,25');
  const { cheie, user_id, ...trimis } = trimise[0][1];
  e('ce pleacă spre bază', trimis, { data: '20.12.2026', clienta: "Ana O'Exemplu", suma: '-150.25', moneda: 'RON', metoda: 'Card', tip: '8 sedinte', luna: 'Decembrie', client_id: 'c1', rambursare_la: 1 });
  e('reluată, aceeași cheie: se scrie o singură dată', [trimise.length, trimise[1][1].cheie === cheie, randuri.filter(x => x.rambursare_la).length], [2, true, 1]);
  await adu();
  const dupa = await lista();
  e('rambursarea apare în ziua ei și se scade, fără să fie numărată ca plată', [cifre0, dupa[0], dupa[1][0]], [['621 RON', '3 plăți'], ['470 RON', '3 plăți'], ['Rambursare · 8 ședințe · Card', '−150.25 RON', false]]);
  await deschidePlata(3); await pauza();
  e('plata rambursată parțial: se mai poate rambursa, nu și anula', [await butoane(), await p.evaluate(() => document.querySelector('#editIncActiuni p').textContent)], [['Rambursează'], 'Rambursat: 150,25 din 450,00 RON. Rambursările apar separat, în ziua lor.']);
  await p.evaluate(() => document.querySelector('#editIncActiuni button').click()); await pauza();
  e('a doua rambursare propune restul', await p.evaluate(() => document.getElementById('rambSuma').value), '299.75');
  refuz = 'peste_plata';
  await salveaza('299.75');
  ok('refuzul bazei se spune pe înțeles', (await toast()).startsWith('Suma e mai mare decât a rămas'), await toast());
  await p.evaluate(() => inchideFisaScurta()); await pauza();
  // Corectarea sumei sub cât s-a rambursat: refuzată de bază
  await deschidePlata(3); await pauza();
  refuz = 'are_rambursari';
  await p.evaluate(() => { document.getElementById('editIncSuma').value = '100'; salveazaModificareIncasare(true); }); await pauza();
  ok('corectarea refuzată de bază', (await toast()).startsWith('Plata are o rambursare') && await p.evaluate(() => document.getElementById('modalEditareIncasareBackdrop').style.display === 'flex'), await toast());
  await p.evaluate(() => inchideModalEditareIncasare()); await pauza();

  // Rambursarea se anulează
  await deschidePlata(0); await pauza();
  ok('rambursarea se vede, nu se editează', await p.evaluate(() => document.querySelector('#fisaScurta h3').textContent === 'Rambursare' && document.getElementById('fisaScurta').innerText.includes('450 RON')), await p.evaluate(() => document.getElementById('fisaScurta')?.innerText));
  await p.evaluate(() => document.querySelector('#fisaScurta .obiectiv-sterge').click()); await pauza(); await confirma(); await pauza();
  await adu();
  e('rambursarea anulată nu se mai scade', [(await lista())[0], (await lista())[1][0]], [['621 RON', '3 plăți'], ['Rambursare anulată · 8 ședințe · Card', '−150.25 RON', true]]);

  // Anularea plății
  reia(); await adu(); trimise = [];
  await deschidePlata(0); await pauza();
  await p.evaluate(() => document.querySelector('#editIncActiuni .obiectiv-sterge').click()); await pauza();
  ok('anularea întreabă întâi', !trimise.length && await p.evaluate(() => document.getElementById('modalText').innerText.startsWith("Ana O'Exemplu, 70 RON.")), trimise);
  await confirma(); await pauza();
  ok('se trimite doar anularea', trimise.length === 1 && trimise[0][0] === 'PATCH' && Object.keys(trimise[0][1]).join() === 'anulata_la', trimise);
  e('tăiată în listă, scoasă din total', [(await lista())[0], (await lista())[1][0]], [['551 RON', '2 plăți'], ['Anulată · Ședință individuală · Cash', '70 RON', true]]);
  ok('„Pune la loc” în mesaj', /Plată anulată Pune la loc/.test(await toast()), await toast());
  await p.evaluate(() => { document.querySelector('#customToast button').click(); }); await pauza();
  e('pusă la loc', [(await lista())[0], randuri[2].anulata_la], [['621 RON', '3 plăți'], null]);

  // Plata abonamentului de acum: întreabă dacă a rămas neplătit; cu altă plată mai nouă pentru el, nu
  await deschidePlata(2); await pauza();
  await p.evaluate(() => document.querySelector('#editIncActiuni .obiectiv-sterge').click()); await pauza(); await confirma(); await pauza();
  ok('altă plată mai nouă pentru același abonament: fără întrebare', await p.evaluate(() => getComputedStyle(document.getElementById('customModalBackdrop')).display === 'none' || document.getElementById('modalTitle').innerText !== 'Abonamentul clientului'));
  await deschidePlata(1); await pauza();
  await p.evaluate(() => document.querySelector('#editIncActiuni .obiectiv-sterge').click()); await pauza(); await confirma(); await pauza();
  e('singura plată a abonamentului: întreabă', await p.evaluate(() => [document.getElementById('modalTitle').innerText, document.getElementById('modalBtnAlt').innerText, document.getElementById('modalBtnConfirm').innerText]), ['Abonamentul clientului', 'E plătit', 'Neplătit']);
  await confirma(); await pauza();
  e('marcat neplătit, fără altă schimbare la client', trimise.filter(x => x[0] === 'cliente').map(x => x[1]), [{ platit: false }]);
  // Anulata deschisă din listă
  await deschidePlata(2); await pauza();
  ok('plata anulată se deschide cu „Pune la loc”', await p.evaluate(() => document.querySelector('#fisaScurta .fisa-scurta-actiune-principala').textContent === 'Pune la loc' && document.getElementById('fisaScurta').innerText.includes('20 dec. 2026')));
  await p.evaluate(() => inchideFisaScurta()); await pauza();

  // Raportul și istoricul din fișă
  randuri = [plata(1, '02.12.2026', '450'), plata(2, '03.12.2026', '100', { metoda: 'Card' }), plata(3, '04.12.2026', '70', { anulata_la: '2026-12-05T10:00:00Z', document: 'Chitanța 8' }), plata(4, '10.12.2026', '-150.25', { rambursare_la: 1 }), plata(5, '11.12.2026', '-50', { rambursare_la: 1, anulata_la: '2026-12-12T10:00:00Z' })];
  await adu();
  await p.evaluate(() => { trimiteSauDescarcaFisier = async blob => { window.fisier = new TextDecoder().decode(await blob.arrayBuffer()); }; deschideRaportIncasari(); }); await pauza();
  const text = await p.evaluate(() => document.getElementById('raportIncCorp').innerText.replace(/\s+/g, ' '));
  ok('raportul: totalul cu rambursarea scăzută, anulatele spuse separat', ['399,75 RON', 'Cash 1 plată 299,75', 'Rambursat: 150,25 RON, scăzut din totaluri.', 'Anulate, neincluse în totaluri: 2 plăți.'].every(x => text.includes(x)) && !text.includes('De verificat'), text);
  const xls = await p.evaluate(async () => { document.querySelector('#fisaScurta .raport-inc-actiuni button').click(); for (let k = 0; k < 40 && !window.fisier; k++) await new Promise(r => setTimeout(r, 50)); return window.fisier; });
  e('Excel: foaia plăților anulate', [...xls.matchAll(/<sheet name="([^"]+)"/g)].map(x => x[1]), ['Rezumat', 'Plăți', 'Registru', 'Anulate']);
  ok('Excel: rambursarea cu minus, numită', xls.includes('Rambursare · 8 ședințe') && xls.includes('<v>-150.25</v>') && xls.includes('Chitanța 8'), 0);
  const csv = await p.evaluate(async () => new TextDecoder().decode(await csvRaportInc().arrayBuffer()).split('\r\n'));
  ok('CSV: fără anulate, suma negativă rămâne număr', csv.length === 4 + (csv[csv.length - 1] === '' ? 1 : 0) && csv.some(x => /Rambursare · 8 ședințe[;,]Cash[;,]Numerar[;,]-150[.,]25[;,]/.test(x)), csv);
  await p.evaluate(() => { inchideFisaScurta(); currentLang = 'en'; filtreazaIstoricIncasariInstant(); });
  e('în engleză', (await lista())[1].slice(0, 2).map(x => x[0].split(' · ')[0]), ['Refund cancelled', 'Refund']);
  ok('fără erori în pagină', !erori.length, erori);
});
