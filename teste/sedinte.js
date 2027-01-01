// Programarea, bifarea și anularea din Orar, pe ecran: clientul scris pe un loc se salvează, iar ședința scade o singură dată și se întoarce la anulare.
// Baza de probă numără ca funcțiile SQL bifeaza_prezenta și anuleaza_slot: dacă regula lor se schimbă, se schimbă și aici
const { deschide, ruleaza, contextNou } = require('./comun');
const ZI = 'W_2026_12_14_Miercuri', AZI = '16.12.2026';

function bazaSedinte() {
  const client = (row, nume, x) => ({ row, id: 'cli_' + row, user_id: 'u1', nume, tipAbonament: '8 sedinte', incluse: 8, efectuate: 2, ramase: 6, dataStart: '01.12.2026', dataExpirare: '31.12.2026', status: 'Activ', inghetare: null, ...x });
  const loc = (row, ora, slotIndex, c) => ({ row, user_id: 'u1', ziRaw: ZI, ora, slotIndex, clienta: c ? c.nume : '', client_id: c ? c.id : '', antrenament: '', blocat: false, bifat: false });
  const cliente = [
    client(1, 'Ana Exemplu'), client(2, 'Dan Exemplu'),
    client(3, 'Mara Ultima', { efectuate: 7, ramase: 1 }),
    client(4, 'Radu Nou', { efectuate: 0, ramase: 8, dataStart: '-', dataExpirare: '-' }),
    client(5, 'Ioana Pauza', { status: 'Inghetat', dataExpirare: '-', inghetare: { de_la: '06.12.2026', exp: '20.12.2026' } })
  ];
  const b = { mod: 'ok', cereri: 0, cliente, prezente: [],
    orar: [loc(1, '09:00', 0, cliente[0]), loc(2, '09:00', 1, cliente[1]), loc(3, '10:00', 0, cliente[2]), loc(4, '11:00', 0, cliente[3]), loc(5, '12:00', 0, cliente[4]), { ...loc(6, '09:00', 0, cliente[0]), ziRaw: 'W_2026_12_14_Joi' }] };
  const nume = x => (x || '').trim().toLowerCase();
  const functii = {
    bifeaza_prezenta(p) {
      const s = b.orar.find(x => x.row === p.p_row), c = cliente.find(x => x.row === p.p_client), numarat = s.bifat && nume(s.clienta) === nume(p.p_clienta);
      Object.assign(s, { clienta: p.p_clienta, antrenament: p.p_antrenament, bifat: true, client_id: c ? c.id : '' });
      if (!b.prezente.some(x => x.data === p.p_data && x.ora === p.p_ora && x.client_id === s.client_id)) b.prezente.push({ row: 100 + b.cereri, user_id: 'u1', data: p.p_data, zi: p.p_zi, ora: p.p_ora, clienta: p.p_clienta, antrenament: p.p_antrenament, client_id: s.client_id });
      if (!c || numarat) return;
      c.ramase = Math.max(0, c.incluse - ++c.efectuate);
      if (c.dataStart === '-') { c.dataStart = p.p_data; c.dataExpirare = p.p_exp_start; } else if (c.status === 'Inghetat') c.dataExpirare = p.p_exp_reluare;
      if (c.status === 'Inghetat') { c.status = 'Activ'; c.inghetare = null; }
      if (!c.ramase) c.status = 'Finalizat';
    },
    anuleaza_slot(p) {
      const s = b.orar.find(x => x.row === p.p_row), c = cliente.find(x => x.row === p.p_client), era = { ...s };
      Object.assign(s, { bifat: false }, p.p_doar_prezenta ? {} : { clienta: '', antrenament: '', client_id: '' });
      if (!era.bifat || !era.clienta) return;
      b.prezente = b.prezente.filter(x => !(x.data === p.p_data && x.ora === p.p_ora && x.client_id === era.client_id));
      if (!c) return;
      c.efectuate = Math.max(0, c.efectuate - 1);
      c.ramase = c.incluse - c.efectuate;
      c.status = 'Activ';
      if (p.p_abonament && !c.efectuate && c.dataStart === p.p_data) c.dataStart = c.dataExpirare = '-';
    }
  };
  const antete = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  b.raspunde = async r => {
    const q = r.request(), u = new URL(q.url()), ce = u.pathname.split('/').pop();
    if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: antete });
    if (b.mod === 'picat') return r.abort('internetdisconnected');
    const json = x => r.fulfill({ status: 200, headers: antete, contentType: 'application/json', body: JSON.stringify(x) });
    if (functii[ce]) {
      b.cereri++;
      functii[ce](q.postDataJSON());
      if (b.mod === 'raspunsPierdut') { b.mod = 'ok'; return r.abort('connectionreset'); }
      return r.fulfill({ status: 204, headers: antete });
    }
    if (q.method() === 'PATCH' && ce === 'orar') {
      const s = b.orar.find(x => 'eq.' + x.row === u.searchParams.get('row'));
      return json(s ? [Object.assign(s, q.postDataJSON())] : []);
    }
    if (q.method() !== 'GET' || !['cliente', 'orar', 'prezente'].includes(ce)) return json([]);
    const filtre = [...u.searchParams].filter(([, v]) => v.startsWith('eq.'));
    const randuri = b[ce].filter(x => filtre.every(([k, v]) => String(x[k]) === v.slice(3)));
    return json(/vnd\.pgrst\.object/.test(q.headers().accept || '') ? randuri[0] || null : randuri);
  };
  return b;
}

ruleaza('ședințe', async ({ b, ok, adresa }) => {
  const erori = [], baza = bazaSedinte(), cx = await contextNou(b, baza);
  await cx.clock.setFixedTime(new Date(2026, 11, 16, 13, 0)); // miercuri, ca testul să meargă la fel în orice zi
  const p = await deschide(cx, adresa, {}, erori);
  // Așteaptă până se termină cererile și reîncărcarea de după ele
  let ultima = 0, inLucru = 0;
  p.on('request', () => { inLucru++; ultima = Date.now(); });
  for (const e of ['requestfinished', 'requestfailed']) p.on(e, () => { inLucru--; ultima = Date.now(); });
  const linistit = async () => { ultima = Date.now(); for (let i = 0; i < 150 && (inLucru > 0 || Date.now() - ultima < 350); i++) await p.waitForTimeout(50); };
  await p.evaluate(() => { document.getElementById('navBtnOrar').click(); incarcaBazaDateSilencios(); });
  await linistit();

  const c = i => { const x = baza.cliente[i]; return [x.efectuate, x.ramase, x.status].join('/'); };
  const s = i => [baza.orar[i].clienta, baza.orar[i].bifat].join('/');
  const prezente = i => baza.prezente.filter(x => x.client_id === baza.cliente[i].id && x.data === AZI).length;
  const ecran = (loc, i) => p.evaluate(([loc, id]) => { const f = DB.clienti.find(x => x.id === id); return [document.getElementById('btn_save_' + loc).classList.contains('btn-save-check-bifat') ? 'verde' : 'gol', document.getElementById('cli_' + loc).value, f.ramase].join('/'); }, [loc, baza.cliente[i].id]);
  const apasa = async (loc, buton = 'save') => { await p.locator(`#btn_${buton}_${loc}`).click(); };
  const raspunde = async da => { await p.locator(da ? '#modalBtnConfirm' : '#modalBtnCancel').click(); };
  const e = (ce, primit, asteptat) => ok(ce, JSON.stringify(primit) === JSON.stringify(asteptat), { primit, asteptat });

  e('la început: 6 ședințe rămase', [c(0), await ecran('0900_0', 0)], ['2/6/Activ', 'gol/Ana Exemplu/6']);

  await apasa('0900_0'); await linistit();
  e('bifarea scade o ședință și scrie prezența', [c(0), s(0), prezente(0), await ecran('0900_0', 0)], ['3/5/Activ', 'Ana Exemplu/true', 1, 'verde/Ana Exemplu/5']);

  await apasa('0900_0'); await raspunde(false); await linistit();
  e('anularea la care se renunță nu schimbă nimic', [c(0), s(0), prezente(0)], ['3/5/Activ', 'Ana Exemplu/true', 1]);

  await apasa('0900_0'); await raspunde(true); await linistit();
  e('anularea prezenței întoarce ședința, clientul rămâne pe loc', [c(0), s(0), prezente(0), await ecran('0900_0', 0)], ['2/6/Activ', 'Ana Exemplu/false', 0, 'gol/Ana Exemplu/6']);

  const inainte = baza.cereri;
  await p.evaluate(() => { for (let i = 0; i < 3; i++) bifeazaPrezentaSlot(ziCurentaCheie, '09:00', 0); });
  await linistit();
  e('trei apăsări repezi: o singură ședință, o singură cerere', [c(0), prezente(0), baza.cereri - inainte], ['3/5/Activ', 1, 1]);

  await apasa('0900_0', 'clear'); await raspunde(true); await linistit();
  e('golirea unui loc bifat întoarce ședința', [c(0), s(0), prezente(0)], ['2/6/Activ', '/false', 0]);

  await apasa('0900_1', 'clear'); await raspunde(true); await linistit();
  e('golirea unui loc nebifat nu umblă la ședințe', [c(1), s(1)], ['2/6/Activ', '/false']);

  await apasa('1000_0'); await linistit();
  e('ultima ședință încheie abonamentul', [c(2), await ecran('1000_0', 2)], ['8/0/Finalizat', 'verde/Mara Ultima/0']);
  await apasa('1000_0'); await raspunde(true); await linistit();
  e('anulată, abonamentul e din nou activ', c(2), '7/1/Activ');

  const date = i => [baza.cliente[i].dataStart, baza.cliente[i].dataExpirare].join(' → ');
  await apasa('1100_0'); await linistit();
  e('prima ședință pornește abonamentul, 30 de zile', [c(3), date(3)], ['1/7/Activ', AZI + ' → 15.01.2027']);
  await apasa('1100_0'); await raspunde(true); await linistit();
  e('anulată, abonamentul așteaptă din nou prima ședință', [c(3), date(3)], ['0/8/Activ', '- → -']);

  await apasa('1200_0'); await linistit();
  e('abonamentul înghețat se reia, cu cele 10 zile de pauză', [c(4), baza.cliente[4].dataExpirare], ['3/5/Activ', '30.12.2026']);

  // Toată ora: doi clienți deodată
  const reincarca = async () => { await p.evaluate(() => incarcaBazaDateSilencios()); await linistit(); };
  Object.assign(baza.orar[0], { clienta: 'Ana Exemplu', client_id: 'cli_1' });
  Object.assign(baza.orar[1], { clienta: 'Dan Exemplu', client_id: 'cli_2' });
  await reincarca();
  await p.locator('.btn-bifeaza-ora').first().click(); await raspunde(true); await linistit();
  e('„Bifează toți clienții”: câte o ședință fiecare', [c(0), c(1), prezente(0), prezente(1)], ['3/5/Activ', '3/5/Activ', 1, 1]);
  for (const loc of ['0900_0', '0900_1']) { await apasa(loc); await raspunde(true); await linistit(); }
  e('și înapoi, pe rând', [c(0), c(1), baza.prezente.length], ['2/6/Activ', '2/6/Activ', 1]);

  // Rețeaua: prezența rămâne pe telefon și pleacă singură, numărată o dată
  const asteapta = () => p.evaluate(() => toatePrezentele().map(x => [x.actiune, x.payload.clienta, !!x.refuz].join('/')));
  const punct = loc => p.evaluate(loc => document.getElementById('btn_save_' + loc).classList.contains('bifa-netrimisa'), loc);
  const trimite = async () => { await p.evaluate(() => trimitePrezenteNetrimise()); await linistit(); };
  const panaLa = async da => { for (let i = 0; i < 100 && !(await da()); i++) await p.waitForTimeout(200); await linistit(); };
  baza.mod = 'picat';
  await apasa('0900_0'); await panaLa(() => punct('0900_0'));
  e('fără internet: bifa rămâne, cu punct, reținută pe telefon', [(await ecran('0900_0', 0)).split('/')[0], await punct('0900_0'), await asteapta(), c(0), prezente(0)], ['verde', true, ['bifeazaPrezenta/Ana Exemplu/false'], '2/6/Activ', 0]);
  await p.evaluate(() => deconectareUtilizator());
  ok('ieșirea din cont avertizează', /prezențe netrimise/.test(await p.locator('#modalText').innerText()));
  await raspunde(false);
  // Retrimiterea automată (la 30 s) așteaptă până la „pornesc”
  await p.evaluate(async () => { await trimiterePrezente; trimiterePrezente = new Promise(g => { window.pornesc = g; }); });
  baza.mod = 'ok';
  await p.evaluate(() => { DB.orarSloturi.find(s => s.row === 1).bifat = false; incarcaBazaDateSilencios(); }); await linistit();
  e('datele reîncărcate nu șterg bifa reținută', [(await ecran('0900_0', 0)).split('/')[0], c(0)], ['verde', '2/6/Activ']);
  await p.evaluate(() => pornesc()); await trimite(); await trimite();
  e('la revenirea internetului ajunge în bază o singură dată', [c(0), prezente(0), await asteapta(), await punct('0900_0'), await ecran('0900_0', 0)], ['3/5/Activ', 1, [], false, 'verde/Ana Exemplu/5']);
  baza.mod = 'raspunsPierdut';
  await apasa('0900_1'); await linistit();
  e('răspuns pierdut: bifa rămâne și se retrimite', [(await ecran('0900_1', 1)).split('/')[0], (await asteapta()).length], ['verde', 1]);
  await trimite();
  e('retrimisă, tot o singură ședință', [c(1), prezente(1), await asteapta(), await ecran('0900_1', 1)], ['3/5/Activ', 1, [], 'verde/Dan Exemplu/5']);
  baza.mod = 'picat';
  await apasa('0900_1'); await raspunde(true); await panaLa(() => punct('0900_1'));
  e('anulare fără internet: reținută și ea', [c(1), (await ecran('0900_1', 1)).split('/')[0], await asteapta()], ['3/5/Activ', 'gol', ['anuleazaSlot/Dan Exemplu/false']]);
  await apasa('0900_1'); await linistit();
  e('bifat din nou înainte să plece: în ordine', await asteapta(), ['anuleazaSlot/Dan Exemplu/false', 'bifeazaPrezenta/Dan Exemplu/false']);
  baza.mod = 'ok'; await trimite();
  e('ajung amândouă, în ordine', [c(1), s(1), prezente(1), await asteapta()], ['3/5/Activ', 'Dan Exemplu/true', 1, []]);

  // Între timp locul a fost dat altui client: rezervarea lui nu se șterge
  await apasa('0900_1'); await raspunde(true); await linistit();
  baza.mod = 'picat';
  await apasa('0900_1'); await panaLa(() => punct('0900_1'));
  Object.assign(baza.orar[1], { clienta: 'Mara Ultima', client_id: 'cli_3' });
  baza.mod = 'ok'; await trimite();
  e('locul dat între timp altui client rămâne al lui', [s(1), c(1), c(2), await asteapta(), await p.locator('#modalText').innerText()], ['Mara Ultima/false', '2/6/Activ', '7/1/Activ', [], `Dan Exemplu, ${AZI}, 09:00. Locul e acum al altui client: Mara Ultima. Verifică în Orar.`]);
  await raspunde(true); await linistit();
  baza.mod = 'picat';
  await apasa('0900_1'); await panaLa(() => punct('0900_1'));
  baza.mod = 'ok';
  await apasa('0900_1', 'clear'); await raspunde(true); await linistit();
  e('locul golit cu internet: ce aștepta pleacă întâi, apoi se golește', [s(1), c(2), await asteapta()], ['/false', '7/1/Activ', []]);

  // O încărcare pornită mai devreme și sosită mai târziu nu acoperă datele mai noi
  const vechi = await p.evaluate(async () => {
    const bun = executaActiuneSupabase, gata = [];
    executaActiuneSupabase = (a, d) => a === 'getTotBazaDeDate' ? new Promise(g => gata.push(g)) : bun(a, d);
    const cu = ramase => ({ ...structuredClone(DB), clienti: DB.clienti.map((c, i) => i ? c : { ...c, ramase }) });
    const veche = cu(99), noua = cu(5);
    incarcaBazaDateSilencios(); incarcaBazaDateSilencios();
    await new Promise(r => setTimeout(r, 50));
    gata[1](noua); await new Promise(r => setTimeout(r, 50)); gata[0](veche); await new Promise(r => setTimeout(r, 50));
    executaActiuneSupabase = bun;
    return DB.clienti[0].ramase;
  });
  e('datele vechi sosite târziu nu le acoperă pe cele noi', vechi, 5);

  // Locul, golit mai sus, primește alt client, scris de mână
  await p.locator('#cli_0900_1').fill('Dan Exemplu'); await p.waitForTimeout(500); await p.locator('#cli_0900_1').blur(); await linistit();
  e('clientul scris pe un loc liber e programat, legat de fișa lui, fără ședință scăzută', [s(1), baza.orar[1].client_id, c(1), await p.locator('#cli_0900_1').inputValue()], ['Dan Exemplu/false', 'cli_2', '2/6/Activ', 'Dan Exemplu']);

  await p.evaluate(() => schimbaZiInstant('Joi'));
  const cereri = baza.cereri;
  await p.evaluate(() => bifeazaPrezentaSlot(ziCurentaCheie, '09:00', 0)); await linistit();
  e('o zi viitoare nu se poate bifa', [baza.cereri - cereri, s(5), c(0)], [0, 'Ana Exemplu/false', '3/5/Activ']);
  ok('fără erori în pagină', !erori.length, erori);
});
