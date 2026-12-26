// Fiecare plată își păstrează moneda: totaluri separate, moneda schimbată în Setări nu atinge plățile vechi, corectura din editare
const { bazaDeProba, deschide, ruleaza, contextNou } = require('./comun');
ruleaza('monede', async ({ b, ok, adresa }) => {
  const erori = [], baza = bazaDeProba(), restul = baza.raspunde, trimise = [];
  const plata = (row, data, suma, moneda, x) => ({ row, user_id: 'u1', data, clienta: 'Ana Exemplu', suma, moneda, metoda: 'Cash', tip: '8 sedinte', luna: 'Decembrie', client_id: 'c1', ...x });
  let plati = [plata(5, '16.12.2026', '450', 'RON'), plata(4, '15.12.2026', '70.50', 'RON'), plata(3, '14.12.2026', '90', 'EUR'), plata(2, '10.11.2026', '260', 'RON'), plata(1, '09.11.2026', '1000', 'EUR')];
  baza.raspunde = async r => {
    const q = r.request(), u = new URL(q.url()), ce = u.pathname.split('/').pop();
    if (ce === 'inregistreaza_abonament' && q.method() === 'POST') trimise.push(q.postDataJSON().p_plata);
    if (!['incasari', 'cliente'].includes(ce) || q.method() === 'OPTIONS') return restul(r);
    if (ce === 'incasari' && q.method() !== 'GET') trimise.push([].concat(q.postDataJSON())[0]);
    const client = { row: 1, id: 'c1', user_id: 'u1', nume: 'Ana Exemplu', tipAbonament: '8 sedinte', incluse: 8, efectuate: 2, ramase: 6, status: 'Activ' };
    const corp = q.method() !== 'GET' ? [] : ce === 'cliente' ? [client] : plati;
    return r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify(corp) });
  };
  const cx = await contextNou(b, baza);
  await cx.clock.setFixedTime(new Date(2026, 11, 20, 12, 0));
  const p = await deschide(cx, adresa, {}, erori);
  const e = (ce, primit, asteptat) => ok(ce, JSON.stringify(primit) === JSON.stringify(asteptat), { primit, asteptat });
  const incarca = () => p.evaluate(() => new Promise(gata => { callBackend('getTotBazaDeDate', {}, d => { DB = d; filtreazaIstoricIncasariInstant(); gata(); }); }));
  const cifre = id => p.evaluate(id => [...document.querySelectorAll(`#${id} .orar-cifra`)].map(c => c.querySelector('b').textContent + ' ' + c.querySelector('span').textContent.replace('Nov.', 'Noiembrie')), id);
  const sume = () => p.evaluate(() => [...document.querySelectorAll('#incasariLista .inc-suma')].map(x => x.textContent));
  const moneda = m => p.evaluate(m => seteazaSetariStudio({ moneda: m }, true), m);
  await p.evaluate(() => document.getElementById('navBtnIncasari').click());

  await incarca();
  e('două monede: totaluri separate, comparația pe moneda ei', await cifre('incCifre'), ['521 RON', '90 EUR', '3 plăți', '+100% RON față de Noiembrie']);
  e('fiecare plată cu moneda ei', await sume(), ['450 RON', '70.50 RON', '90 EUR']);
  await moneda('EUR');
  e('moneda schimbată în Setări nu atinge plățile vechi', [await sume(), await cifre('incCifre')], [['450 RON', '70.50 RON', '90 EUR'], ['90 EUR', '521 RON', '3 plăți', '-91% EUR față de Noiembrie']]);

  // Editarea: pastilele monedei doar când diferă de Setări
  const editeaza = i => p.evaluate(async i => {
    document.querySelectorAll('#incasariLista .prog-row')[i].click();
    await new Promise(r => setTimeout(r, 100));
    return [document.getElementById('labelEditIncSuma').innerText, [...document.querySelectorAll('#editIncMonede button')].map(b => b.textContent + (b.classList.contains('active') ? '*' : '')).join()];
  }, i);
  e('plata în moneda din Setări: fără alegere', await editeaza(2), ['Sumă (EUR)', '']);
  e('plata veche: moneda ei, cu cea din Setări alături', await editeaza(0), ['Sumă (RON)', 'RON*,EUR']);
  const salveaza = async () => { trimise.length = 0; await p.evaluate(() => salveazaModificareIncasare()); await p.waitForTimeout(400); return trimise.map(x => [x.suma, x.moneda]); };
  e('salvată fără schimbări, moneda rămâne', await salveaza(), [['450', 'RON']]);
  await editeaza(0);
  await p.evaluate(() => document.querySelectorAll('#editIncMonede button')[1].click());
  e('aleasă cealaltă monedă, se schimbă și eticheta', await p.evaluate(() => [document.getElementById('labelEditIncSuma').innerText, document.querySelector('#editIncMonede .active').textContent]), ['Sumă (EUR)', 'EUR']);
  e('și se salvează așa', await salveaza(), [['450', 'EUR']]);
  await p.evaluate(() => { document.getElementById('modalBtnCancel')?.click(); });

  // Plata nouă pleacă cu moneda afișată
  trimise.length = 0;
  await p.evaluate(() => new Promise(gata => callBackend('inregistreazaAbonament', { nume: 'Ana Exemplu', suma: '450', metoda: 'Cash', tip: '8 sedinte', dataPlata: '2026-12-20', dataStart: '2026-12-20', mod: 'doar_plata' }, gata, gata)));
  e('plata nouă are moneda din Setări', trimise.filter(x => x.suma).map(x => [x.suma, x.moneda]), [['450', 'EUR']]);

  // O singură monedă: ca până acum
  await moneda('RON');
  plati = plati.filter(x => x.moneda === 'RON');
  await incarca();
  e('o singură monedă: cele trei cifre de până acum', await cifre('incCifre'), ['521 RON', '2 plăți', '+100% față de Noiembrie']);
  // Date din telefon, salvate înainte de coloana monedă
  plati = plati.map(({ moneda, ...x }) => x);
  await incarca();
  await editeaza(0);
  e('plată fără monedă: se arată cea din Setări, dar nu se scrie peste bază', [await sume(), (await salveaza())[0]], [['450 RON', '70.50 RON'], ['450', undefined]]);
  await p.evaluate(() => { incLuna = { an: 2025, luna: 0 }; filtreazaIstoricIncasariInstant(); });
  e('lună goală', (await cifre('incCifre')).slice(0, 2), ['0 RON', '0 plăți']);
  ok('fără erori în pagină', !erori.length, erori);
});
