// Plata nouă: abonamentul și plata pleacă într-o singură cerere, iar o plată reluată după net picat nu se scrie de două ori
const { bazaDeProba, deschide, ruleaza, contextNou } = require('./comun');
ruleaza('plata nouă', async ({ b, ok, adresa }) => {
  const e = (ce, primit, asteptat) => ok(ce, JSON.stringify(primit) === JSON.stringify(asteptat), { primit, asteptat });
  // Fusul din America: ziua aleasă rămâne ziua salvată
  await Promise.all(['Europe/Bucharest', 'America/Los_Angeles'].map(async fus => {
    const erori = [], baza = bazaDeProba(), restul = baza.raspunde, antete = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
    const json = (r, status, corp) => r.fulfill({ status, headers: antete, contentType: 'application/json', body: JSON.stringify(corp) });
    let clienti = [], plati = [], cereri = [], directe = [], net = 'ok';
    // Ca funcția din bază: tot sau nimic, iar aceeași cheie a doua oară nu schimbă nimic
    const scrie = ({ p_client, p_nume, p_abonament: a, p_plata: x }) => {
      if (x && plati.some(i => i.cheie === x.cheie)) return;
      let c = clienti.find(i => i.row === p_client);
      if (!c) clienti.push(c = { row: clienti.length + 1, id: 'cli_' + (clienti.length + 1), nume: p_nume, user_id: 'u1' });
      if (a) Object.assign(c, { tipAbonament: a.tip, incluse: a.sedinte, efectuate: 0, ramase: a.sedinte, dataStart: a.start, dataExpirare: a.expira, status: 'Activ' });
      c.platit = !!x;
      if (x) plati.push({ row: plati.length + 1, clienta: c.nume, client_id: c.id, user_id: 'u1', anulata_la: null, rambursare_la: null, ...x });
    };
    baza.raspunde = async r => {
      const q = r.request(), u = new URL(q.url()), ce = u.pathname.split('/').pop();
      if (q.method() === 'OPTIONS' || !['inregistreaza_abonament', 'incasari', 'cliente'].includes(ce)) return restul(r);
      if (net === 'picat') return r.abort('internetdisconnected');
      if (ce === 'inregistreaza_abonament') {
        const corp = q.postDataJSON();
        cereri.push(corp);
        if (net === 'refuz') return json(r, 400, { code: 'P0001', message: 'CLIENT_INEXISTENT' });
        scrie(corp);
        if (net === 'raspuns pierdut') return r.abort('connectionreset');
        return json(r, 200, null);
      }
      if (q.method() !== 'GET') { directe.push([q.method(), ce]); return json(r, 200, []); }
      const cheie = u.searchParams.get('cheie'), nume = u.searchParams.get('nume');
      if (ce === 'incasari') return json(r, 200, cheie ? plati.filter(x => 'eq.' + x.cheie === cheie) : plati);
      return json(r, 200, nume ? clienti.filter(x => nume.toLowerCase().includes(x.nume.toLowerCase())) : clienti);
    };
    const cx = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', reducedMotion: 'reduce', timezoneId: fus });
    await cx.route(/supabase\.co|workers\.dev/, r => baza.raspunde(r));
    const p = await deschide(cx, adresa, {}, erori);
    await p.evaluate(() => { DB.clienti = []; DB.incasari = []; incarcaBazaDateSilencios = async () => {}; intreabaSumaNeobisnuita = () => false; document.getElementById('navBtnIncasari').click(); });
    const completeaza = (nume, suma) => p.evaluate(async ([nume, suma]) => {
      deschideIncasareNoua();
      await new Promise(r => setTimeout(r, 400));
      const pune = (id, v) => { const s = document.getElementById(id); s.value = v; s.dispatchEvent(new Event('change')); };
      document.getElementById('incasareNume').value = nume;
      pune('incasareTip', '8 sedinte');
      const preset = document.getElementById('selectSumaPreset');
      preset.value = 'custom'; preset.dispatchEvent(new Event('change'));
      document.getElementById('incasareSumaCustom').value = suma;
      pune('incasareMetoda', 'Cash');
      document.getElementById('incasareDataPlata').value = '2026-12-20';
      document.getElementById('incasareDataStart').value = '2026-12-21';
    }, [nume, suma]);
    // Fără waitForFunction: politica de securitate a paginii îl oprește. Fără net, Supabase reîncearcă singur câteva secunde
    const gata = golit => p.evaluate(async golit => { for (let k = 0; k < 400 && (esteIncasareInCurs || (golit && document.getElementById('incasareNume').value)); k++) await new Promise(r => setTimeout(r, 50)); if (esteIncasareInCurs) throw new Error('salvarea nu s-a terminat'); }, golit);
    const salveaza = async (deDouaOri = false) => {
      await p.evaluate(d => { salveazaIncasare(); if (d) salveazaIncasare(); }, deDouaOri);
      await gata();
    };
    const mesaj = () => p.evaluate(() => document.getElementById('customToast').innerText.replace(/\s+/g, ' ').trim());
    const numar = () => [clienti.length, plati.length];

    await completeaza('Ion Exemplu', '450');
    net = 'picat';
    await salveaza();
    e(`${fus} · fără net: nimic scris`, [numar(), cereri.length], [[0, 0], 0]);
    ok(`${fus} · mesajul spune că se poate apăsa din nou`, (await mesaj()).startsWith('Plata nu e confirmată.'), await mesaj());
    net = 'refuz';
    await salveaza();
    e(`${fus} · refuzată de bază: nimic scris`, [numar(), cereri.length, directe], [[0, 0], 1, []]);
    net = 'raspuns pierdut';
    await salveaza();
    e(`${fus} · răspuns pierdut: s-au scris amândouă`, numar(), [1, 1]);
    const trimise = cereri.length;
    net = 'ok';
    await salveaza();
    e(`${fus} · reluată: recunoscută, fără întrebare și fără a doua scriere`, [numar(), cereri.length - trimise, await p.evaluate(() => getComputedStyle(document.getElementById('customModalBackdrop')).display)], [[1, 1], 0, 'none']);
    e(`${fus} · aceeași cheie la fiecare încercare`, new Set(cereri.map(x => x.p_plata.cheie)).size, 1);
    const { cheie, ...plata } = cereri[0].p_plata;
    e(`${fus} · ce pleacă spre bază`, [cereri[0].p_client, cereri[0].p_nume, cereri[0].p_abonament, plata], [null, 'Ion Exemplu', { tip: '8 sedinte', sedinte: 8, start: '21.12.2026', expira: '20.01.2027' },
      { data: '20.12.2026', luna: 'Decembrie', suma: '450', moneda: 'RON', metoda: 'Cash', document: '', tip: '8 sedinte' }]);

    // Abonament activ: întreabă, iar „Doar plata” nu atinge abonamentul
    clienti[0].dataExpirare = await p.evaluate(() => formateazaDataRoLocal(new Date(Date.now() + 20 * 864e5)));
    clienti[0].efectuate = 3; clienti[0].ramase = 5;
    await completeaza('Ion Exemplu', '100');
    await salveaza();
    e(`${fus} · abonament activ: întâi întreabă`, [numar(), await p.evaluate(() => document.getElementById('modalTitle').innerText)], [[1, 1], 'Abonament activ']);
    await p.evaluate(() => { document.getElementById('modalBtnAlt').click(); });
    await gata(true);
    e(`${fus} · doar plata: abonamentul rămâne, cheia e alta`, [numar(), cereri.at(-1).p_abonament, clienti[0].efectuate, cereri.at(-1).p_client, cereri.at(-1).p_plata.cheie !== cheie], [[1, 2], null, 3, 1, true]);

    // Apăsare dublă
    await completeaza('Maria Exemplu', '200');
    const inainte = cereri.length;
    await salveaza(true);
    e(`${fus} · apăsare dublă: o singură cerere`, [cereri.length - inainte, numar()], [1, [2, 3]]);

    // Activat din fișă, fără plată
    await p.evaluate(() => new Promise(gata => callBackend('inregistreazaAbonament', { nume: 'Dana Exemplu', tip: '8 sedinte', mod: 'fara_plata' }, gata, gata)));
    e(`${fus} · fără plată: doar abonamentul, pornește la prima ședință`, [numar(), cereri.at(-1).p_plata, cereri.at(-1).p_abonament.start, clienti[2].platit], [[3, 3], null, '-', false]);
    e(`${fus} · nicio scriere în afara funcției`, directe, []);
    ok(`${fus} · fără erori în pagină`, !erori.length, erori);
    await cx.close();
  }));
});
