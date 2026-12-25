// Măsurătorile la antrenor (fișă › Progres › Greutate): lista pe coloane, notarea, diferența pe loc, doar ce s-a schimbat ajunge în bază.
// POZE=<folder> salvează și capturi
const { bazaDeProba, deschide, ruleaza, contextNou } = require('./comun');
const zi = n => { const d = new Date(Date.now() + n * 864e5); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const LISTA = [{ data: zi(-40), valori: { talie: 82, sold: 102, brat: 28.5, grasime: 27 } }, { data: zi(-20), valori: { talie: 80, brat: 28.5, masura_mea: 40 } }, { data: zi(-3), valori: { talie: 79, sold: 99, brat: 28.5 } }];
const CAZURI = { plin: { lista: LISTA }, azi: { lista: LISTA.concat({ data: zi(0), valori: { talie: 78.5, gat: 35 } }), tema: 'light' }, gol: { lista: [] }, engleza: { lista: LISTA, limba: 'en', tema: 'light' } };
ruleaza('măsurători', async ({ b, ok, adresa }) => {
  await Promise.all(Object.entries(CAZURI).map(async ([nume, c]) => {
    const erori = [], baza = bazaDeProba(), trimise = [];
    let raspuns = 200;
    const raspunde = r => {
      const q = r.request(), t = new URL(q.url()).pathname.split('/').pop(), json = (status, x) => r.fulfill({ status, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, contentType: 'application/json', body: JSON.stringify(x) });
      if (t === 'noteaza_masuratori' && q.method() === 'POST') { trimise.push(q.postDataJSON()); return json(raspuns, raspuns === 200 ? null : { message: 'x' }); }
      if (q.method() === 'GET' && t === 'masuratori') return json(200, c.lista);
      if (q.method() === 'GET' && t === 'setari_nutritie') return json(200, [{ client_id: 'c1', jurnal: { masuri: [{ cod: 'masura_mea', nume: 'Coapsă stângă, sus de tot' }] } }]);
      return baza.raspunde(r);
    };
    const p = await deschide(await contextNou(b, { raspunde }), adresa, { limba: c.limba, tema: c.tema || 'dark' }, erori);
    await p.evaluate(async () => { comutaTab('tabFisa'); deschideClientaDinLista('Ana Exemplu'); await deschideFoaieProgres('greutate'); });
    await p.waitForTimeout(500);
    const lista = await p.evaluate(() => [...document.querySelectorAll('#foaieProgresCorp .masuri-fisa > *')].map(r => [...r.children].map(x => x.innerText.replace(/\s+/g, ' ').trim())));
    if (nume === 'gol') ok('gol · mesajul și butonul', !lista.length && await p.evaluate(() => /Nicio măsurătoare încă/.test(document.getElementById('foaieProgresCorp').innerText)) && await p.locator('.masuri-adauga').count() === 1);
    if (nume === 'plin') ok('plin · lista', lista.length === 6 && lista[1].join('|') === 'Talie|−3|79' && lista[2].join('|') === 'Șold|−3|99' && lista[3].join('|') === 'Braț|la fel|28,5' && /^Grăsime, % \d+ \S+\|–\|27$/.test(lista[4].join('|')), lista);
    if (nume === 'engleza') ok('engleza · lista', lista[1].join('|') === 'Waist|−3|79' && lista[3].join('|') === 'Arm|same|28.5', lista);
    const masoara = async (unde, zona) => {
      for (const width of [360, 390, 448, 1280]) {
        await p.setViewportSize({ width, height: 900 });
        await p.waitForTimeout(150);
        const rau = await p.evaluate(z => { const r = [...document.querySelectorAll(z + ' .masuri-fisa > :not(.masuri-cap)')], h = r.map(x => Math.round(x.getBoundingClientRect().height)); return { inaltimi: [...new Set(h)], lat: r.filter(x => x.scrollWidth > x.clientWidth + 1).length, pagina: document.documentElement.scrollWidth - innerWidth, buton: [...document.querySelectorAll(z + ' .masuri-adauga')].some(x => x.offsetHeight > 46) }; }, zona);
        ok(`${nume} · ${unde} ${width}`, rau.inaltimi.length <= 1 && !rau.lat && rau.pagina <= 0 && !rau.buton, rau);
        if (process.env.POZE && width < 400) { await p.evaluate(z => document.querySelector(z + ' .masuri-fisa')?.scrollIntoView({ block: 'center' }), zona); await p.screenshot({ path: `${process.env.POZE}/mas_${nume}_${unde}_${width}.png` }); }
      }
    };
    await masoara('lista', '#foaieProgresCorp');
    await p.evaluate(() => deschideMasuriFisa());
    await p.waitForTimeout(400);
    if (nume === 'plin') await p.fill('#masura_talie', '78');
    await masoara('notare', '#obiectivFoaieContinut');
    const camp = k => p.locator('#masura_' + k), anterior = k => p.evaluate(x => document.getElementById('masura_' + x).previousElementSibling.textContent, k), salveaza = async () => { await p.evaluate(() => salveazaMasuriFisa(document.querySelector('#obiectivFoaieContinut .jz-lat'))); await p.waitForTimeout(300); };
    if (nume === 'plin') {
      ok('plin · diferența pe loc', await anterior('talie') === '−1' && await anterior('sold') === '99' && await anterior('gat') === '–', [await anterior('talie'), await anterior('sold')]);
      await camp('talie').fill('');
      ok('plin · golit, revine cifra anterioară', await anterior('talie') === '79');
      await salveaza();
      ok('plin · gol nu se trimite', !trimise.length);
      for (const [scris, ramane] of [['abc', ''], ['7a8', '78'], ['78,55', '78,5'], ['7,8,5', '7,8'], ['-78.5cm', '78.5'], ['1234', '123']]) {
        await camp('talie').fill('');
        await camp('talie').pressSequentially(scris);
        ok(`plin · scris „${scris}”`, await camp('talie').inputValue() === ramane, await camp('talie').inputValue());
      }
      await camp('talie').fill('78');
      await camp('talie').press('ArrowLeft');
      await camp('talie').pressSequentially('x1');
      ok('plin · litera din mijloc nu mută cursorul', await camp('talie').inputValue() === '718', await camp('talie').inputValue());
      await camp('talie').fill('7');
      await salveaza();
      ok('plin · cifra imposibilă nu se trimite', !trimise.length);
      await camp('talie').fill('78,5');
      await camp('gat').fill('34');
      raspuns = 500;
      await salveaza();
      ok('plin · fără salvare, fereastra rămâne cu cifrele', await camp('talie').isVisible() && await camp('talie').inputValue() === '78,5');
      raspuns = 200; trimise.length = 0;
      await salveaza();
      ok('plin · salvat', trimise.length === 1 && JSON.stringify(trimise[0]) === JSON.stringify({ p_client_id: 'c1', p_data: zi(0), p_valori: { talie: 78.5, gat: 34 } }) && !await camp('talie').isVisible(), trimise);
    }
    if (nume === 'azi') {
      ok('azi · cifrele de azi sunt în câmpuri', await camp('talie').inputValue() === '78,5' && await camp('gat').inputValue() === '35' && await camp('sold').inputValue() === '');
      await camp('gat').fill('');
      await camp('sold').fill('98');
      await salveaza();
      ok('azi · doar ce s-a schimbat', trimise.length === 1 && JSON.stringify(trimise[0].p_valori) === '{"sold":98,"gat":null}', trimise);
    }
    ok(`${nume} · fără erori`, !erori.length, erori);
    await p.close();
  }));
});
