// Mesajele netrimise: nu se pierd, nu se dublează, pleacă singure și în ordine; ieșirea din cont le golește
const { bazaDeProba, deschide, ruleaza, contextNou } = require('./comun');
ruleaza('mesaje', async ({ b, ok, adresa }) => {
  await Promise.all(['antrenor', 'clienta'].map(async rol => {
    const baza = bazaDeProba(), erori = [], cx = await contextNou(b, baza), ce = t => `${rol}: ${t}`;
    let p;
    const porneste = async (optiuni = {}) => { p = await deschide(cx, adresa, { rol, ...optiuni }, erori); };
    const conversatia = () => p.evaluate(() => deschideMesaje('c1', rolUtilizator === 'clienta' ? 'u9' : 'u1', 'Exemplu'));
    const asteapta = (ms = 350) => p.waitForTimeout(ms);
    const scrie = async t => { await p.evaluate(t => adaugaMesajDeTrimis({ text: t }), t); await asteapta(); };
    const vad = () => p.evaluate(() => [...document.querySelectorAll('#mesajeLista .mesaj')].map(e => (e.querySelector('.mesaj-text')?.textContent || 'fișier') + (e.querySelector('.mesaj-stare') ? '|netrimis' : '')));
    const peTelefon = () => p.evaluate(async () => ((await bazaNetrimise('readonly', s => s.getAll())) || []).length);
    const inBaza = () => baza.mesaje.map(m => m.text).join();

    await porneste(); await conversatia(); await scrie('unu');
    ok(ce('un mesaj normal ajunge'), inBaza() === 'unu' && await peTelefon() === 0, inBaza());

    baza.mod = 'raspunsPierdut'; await scrie('doi');
    const marcat = (await vad())[1];
    await p.evaluate(() => trimiteNetrimise()); await asteapta();
    ok(ce('confirmare pierdută, apoi reluat: o singură dată'), marcat === 'doi|netrimis' && inBaza() === 'unu,doi' && (await vad()).join() === 'unu,doi', await vad());

    baza.mod = 'picat'; await scrie('trei');
    await p.evaluate(async () => {
      const c = document.createElement('canvas'); c.width = 40; c.height = 30;
      const poza = await new Promise(r => c.toBlob(r, 'image/jpeg'));
      await alegePozaMesaj({ files: [new File([poza], 'a.jpg', { type: 'image/jpeg' })], value: '' });
      trimiteVocal(new Blob([new Uint8Array(5000)], { type: 'audio/mp4' }), 7, '5'.repeat(30));
    });
    await asteapta(600); await p.close();
    await porneste(); await conversatia(); await asteapta();
    ok(ce('fără internet, aplicația repornită: text, poză și vocal păstrate'), (await vad()).join() === 'trei|netrimis,fișier|netrimis,fișier|netrimis' && await peTelefon() === 3, await vad());
    await p.close();
    baza.mod = 'cadeDupaFisier'; await porneste(); await asteapta(500); await p.close();
    baza.mod = 'ok'; await porneste();
    for (let i = 0; i < 80 && (baza.mesaje.length < 5 || await peTelefon()); i++) await asteapta(100); // pe GitHub, Safari e mult mai lent
    ok(ce('pleacă singure la pornire, în ordine, fiecare fișier urcat o dată'), inBaza() === 'unu,doi,trei,📷,🎤' && baza.urcari.length === 2 && await peTelefon() === 0, [inBaza(), baza.urcari.length]);

    await conversatia(); await scrie('interzis'); await scrie('după');
    const refuzat = (await vad()).includes('interzis|netrimis'), scrieri = baza.scrieri;
    await p.evaluate(() => trimiteNetrimise());
    ok(ce('cel refuzat de server rămâne, restul pleacă'), refuzat && inBaza().endsWith('după') && baza.scrieri === scrieri, await vad());
    await p.evaluate(() => actiuniMesaj(conversatie.mesaje.findIndex(m => m._stare))); await p.click('#modalBtnConfirm'); await asteapta();
    ok(ce('netrimisul se poate șterge'), !(await vad()).some(x => x.startsWith('interzis')) && await peTelefon() === 0, await vad());

    baza.mod = '500'; await scrie('server'); baza.mod = 'ok';
    await p.click('#mesajeLista .mesaj-eroare'); await asteapta();
    ok(ce('atingerea îl retrimite'), inBaza().endsWith('server') && (await vad()).at(-1) === 'server', await vad());

    if (rol === 'antrenor') {
      const inainte = baza.mesaje.length;
      const anunt = () => p.evaluate(async () => {
        deschideMesajNou(); anuntMesaj = true; selectieMesaj = new Set(['c1', 'c2']);
        await trimiteFisierAnunt('voce', new Blob([new Uint8Array(900)], { type: 'audio/mp4' }), { durata: 3 });
      });
      baza.mod = 'raspunsPierdut'; await anunt(); await p.click('#modalBtnConfirm'); await asteapta(600);
      ok(ce('anunț vocal reluat: fiecare client o singură dată, un singur fișier'), baza.mesaje.length === inainte + 2 && baza.urcari.length === 3, [baza.mesaje.length - inainte, baza.urcari.length]);
      baza.mod = 'picat'; await anunt();
      baza.mod = 'ok'; await p.click('#modalBtnConfirm'); await asteapta(600);
      ok(ce('anunț vocal fără internet: înregistrarea se poate retrimite'), baza.mesaje.length === inainte + 4 && baza.urcari.length === 4, [baza.mesaje.length - inainte, baza.urcari.length]);
      await p.evaluate(() => inchidePanouConversatii()); await conversatia();
    }

    baza.mod = 'agatat';
    await p.evaluate(() => { const t = AbortSignal.timeout.bind(AbortSignal); AbortSignal.timeout = () => t(1000); });
    await scrie('agățat'); await asteapta(1200);
    const oprit = (await vad()).at(-1); baza.mod = 'ok'; await p.evaluate(() => trimiteNetrimise()); await asteapta();
    ok(ce('semnal agățat: se oprește și se reia'), oprit === 'agățat|netrimis' && inBaza().endsWith('agățat'), oprit);

    baza.mod = 'picat'; await scrie('final'); await p.close();
    await porneste({ cont: 'altul' });
    const vede = await p.evaluate(() => mesajeNetrimise.length), ramase = await peTelefon(); await p.close();
    ok(ce('alt cont pe același telefon nu le vede'), vede === 0 && ramase === 1, [vede, ramase]);
    baza.mod = 'lent';
    const ferestre = await Promise.all([1, 2].map(() => deschide(cx, adresa, { rol }, erori)));
    p = ferestre[0]; await asteapta(1000); await ferestre[1].close();
    ok(ce('două ferestre deodată: o singură dată'), baza.mesaje.filter(m => m.text === 'final').length === 1, inBaza());

    baza.mod = 'picat'; await conversatia(); await scrie('la ieșire');
    await p.evaluate(() => { inchidePanouMesaje(); deconectareUtilizator(); });
    const text = await p.textContent('#modalText'); baza.mod = 'ok';
    await p.click('#modalBtnConfirm'); await asteapta(1500);
    ok(ce('ieșirea din cont avertizează, le trimite și golește telefonul'), /netrimise/.test(text) && inBaza().endsWith('la ieșire') && await peTelefon() === 0, text);
    ok(ce('fără erori în pagină'), !erori.length, erori);
  }));
});
