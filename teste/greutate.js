// Fereastra Greutate din fișa clientului: toate cântăririle la un loc, cea greșită semnalată, ritmul față de țintă, ștergerea și ținta nouă.
// POZE=<folder> salvează și capturi
const { bazaDeProba, deschide, ruleaza, contextNou } = require('./comun');
const zi = n => { const d = new Date(Date.now() + n * 864e5); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
// O cântărire la 2 zile, de la `kg`, cu `peSapt` pe săptămână și câte 0,4 în sus și în jos
const acasa = (zile, kg, peSapt) => Array.from({ length: Math.floor(zile / 2) + 1 }, (_, i) => ({ data: zi(i * 2 - zile), kg: Math.round((kg + peSapt * i * 2 / 7 + (i % 2 ? 0.4 : -0.4)) * 10) / 10 }));
const TALIE = [[-40, 82], [-20, 80], [-1, 79]].map(([z, talie]) => ({ data: zi(z), valori: { talie, sold: talie + 20 } }));
const CAZURI = {
  scade: { zilnic: acasa(56, 74, -0.5), sala: [{ id: 7, data: zi(-4), greutate: 70.2 }, { id: 8, data: zi(-9), greutate: 45 }], talie: TALIE, tinta: { kg: 68, data: zi(60) },
    are: ['În ritm: la −0,', '45 kg pe', 'Talie', 'ritmul de acum, −0,', 'ritmul cerut de termen, −0,', 'Săptămâna asta', 'Săptămâna trecută', 'din ultimele 5 săptămâni spre țintă', 'în ritmul cerut'], sapt: { randuri: 5, cerut: 5 }, placa: 'Cântărire de verificat', spre: true, linii: ['cerut', 'viitor'], azi: true },
  sta: { zilnic: acasa(56, 72, 0), talie: TALIE, tinta: { kg: 68, data: null }, are: ['dar talia a scăzut cu 3 cm'], placa: 'Stă pe loc' },
  creste: { zilnic: acasa(56, 60, 0.3), tinta: { kg: 65, data: zi(20) }, are: ['+0,', 'după termenul din', 'ritmul cerut de termen, +'], placa: 'Ajunge după termen', spre: true, linii: ['cerut', 'viitor'], azi: true },
  invers: { zilnic: acasa(56, 70, 0.4), tinta: { kg: 65, data: null }, are: ['Merge invers față de țintă'], placa: 'Invers față de țintă', linii: [], azi: true },
  departe: { zilnic: acasa(56, 90, -0.6), tinta: { kg: 70, data: null }, are: ['ținta 70 kg'], placa: 'Spre 70 kg, în ', linii: ['viitor'], azi: true },
  atinsa: { zilnic: acasa(56, 70, -0.5), tinta: { kg: 67, data: zi(30) }, are: ['Ținta de 67 kg e atinsă'], placa: 'A ajuns la 67 kg', linii: [], azi: true },
  pauze: { zilnic: [[-56, 74], [-42, 73.4], [new Date().getDay() ? -41 : -43, 73.4], [-14, 72], [-7, 71.6], [0, 71.5]].map(([z, kg]) => ({ data: zi(z), kg })), tinta: { kg: 68, data: zi(60) }, are: ['O săptămână fără cântăriri', '3 săptămâni fără cântăriri', 'din ultimele 4 săptămâni cu cântăriri spre țintă'], placa: '', linii: ['cerut', 'viitor'], azi: true, sapt: { randuri: 5, cerut: 4 } },
  ozi: { zilnic: [{ data: zi(0), kg: 70 }], sala: [{ id: 9, data: zi(0), greutate: 70.6 }], are: ['Prea puține cântăriri'], placa: '' },
  vechi: { zilnic: acasa(20, 70, -0.5).map((x, i) => ({ ...x, data: zi(-60 + i * 2) })), sapt: { cerut: 0 }, are: ['Ultima cântărire e din', 'Pune o țintă', 'săptămâni fără cântăriri'], placa: 'din', linii: [], azi: false },
  engleza: { limba: 'en', zilnic: acasa(56, 74, -0.5), sala: [{ id: 8, data: zi(-9), greutate: 45 }], talie: TALIE, tinta: { kg: 68, data: zi(60) }, are: ['On pace: at −0,'.replace(',', '.'), 'looks like a mistake', 'Measurements', 'today’s trend', 'current pace, −0.', 'pace the deadline needs', 'This week', 'of the last 5 weeks toward the target'], sapt: { randuri: 5, cerut: 5 }, placa: 'Weigh-in to check', spre: true, linii: ['cerut', 'viitor'], azi: true },
  suta: { zilnic: acasa(20, 101, -0.5), are: ['Pune o țintă'], placa: 'pe săptămână', linii: [], azi: true },
  lung: { zilnic: acasa(400, 90, -0.3), are: ['tendința'], placa: 'pe săptămână' },
  una: { zilnic: [{ data: zi(0), kg: 70 }], are: ['Graficul apare de la a doua cântărire', 'cântărirea din'], placa: '' },
  gol: { zilnic: [], are: ['Nicio cântărire încă', 'Adaugă cântărire'], placa: 'Adaugă prima cântărire' }
};
ruleaza('greutate', async ({ b, ok, adresa }) => {
  await Promise.all(Object.entries(CAZURI).map(async ([nume, c], nr) => {
    const erori = [], baza = bazaDeProba(), tabele = { greutate_zilnica: c.zilnic, greutati: c.sala || [], masuratori: c.talie || [] }, scrise = [];
    const raspunde = async r => {
      const q = r.request(), t = new URL(q.url()).pathname.split('/').pop();
      if (q.method() !== 'GET' && q.method() !== 'OPTIONS') scrise.push([q.method(), t, q.url().split('?')[1], q.postData()]);
      if (q.method() === 'DELETE' && t === 'greutati') tabele.greutati = tabele.greutati.filter(x => !q.url().includes('id=eq.' + x.id));
      if (q.method() !== 'GET' || !tabele[t]) return baza.raspunde(r);
      return r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify(tabele[t]) });
    };
    const p = await deschide(await contextNou(b, { raspunde }), adresa, { limba: c.limba, tema: nr % 2 ? 'light' : 'dark' }, erori);
    await p.evaluate(async t => {
      DB.clienti[0].obiectiv = t;
      comutaTab('tabFisa'); deschideClientaDinLista('Ana Exemplu');
      await deschideFoaieProgres('greutate');
    }, c.tinta || null);
    await p.waitForTimeout(500);
    const text = () => p.evaluate(() => document.getElementById('foaieProgresCorp').innerText), t = await text();
    ok(`${nume} · textele`, c.are.every(x => t.includes(x)) && !/NaN|undefined|null/.test(t), t.slice(0, 900));
    const placa = await p.evaluate(() => { const e = [...document.querySelectorAll('.progres-placa')].find(x => /Greutate|Weight/.test(x.textContent)); return [e.textContent, !!e.querySelector('em')]; });
    ok(`${nume} · placa`, placa[0].includes(c.placa) && !/NaN|undefined/.test(placa[0]), placa);
    if (c.spre) ok(`${nume} · verde spre țintă`, await p.evaluate(() => !!document.querySelector('.greutate-cap .spre')));
    if (c.linii) {
      const g = await p.evaluate(() => { const s = document.querySelector('.greutate-grafic'), v = s.viewBox.baseVal; return { linii: [...s.querySelectorAll('.cerut, .viitor')].map(x => x.getAttribute('class')), azi: [...s.querySelectorAll('text')].some(x => /^(azi|today)$/.test(x.textContent)), rand: document.getElementById('greutateAleasa').innerText,
        afara: [...s.querySelectorAll('text, circle, path:not(.umbra)')].filter(e => { const b = e.getBBox(); return b.x < 0 || b.y < 0 || b.x + b.width > v.width + 1 || b.y + b.height > v.height + 1; }).length }; });
      ok(`${nume} · graficul`, g.linii.join() === c.linii.join() && g.azi === c.azi && !g.rand && !g.afara, g);
    }
    if (c.sapt) {
      // Barele și ritmul cerut stau la aceeași scară, în locul lor, iar lungimea lor urmează cifra din dreapta
      const s = await p.evaluate(() => { const r = [...document.querySelectorAll('.greutate-sapt')], e = r.map(x => { const i = x.querySelector('i'); return i && [parseFloat(i.style.width) / Math.abs(parseFloat(x.querySelector('b').firstChild.textContent.replace('−', '-').replace(',', '.'))), parseFloat(i.style.left), parseFloat(i.style.left) + parseFloat(i.style.width)]; }).filter(Boolean);
        return { randuri: r.length, cerut: document.querySelectorAll('.greutate-bara u').length, scari: e.map(x => x[0]), afara: e.some(x => x[1] < 0 || x[2] > 100) }; });
      ok(`${nume} · săptămânile`, (!c.sapt.randuri || s.randuri === c.sapt.randuri) && s.cerut === c.sapt.cerut && !s.afara && Math.max(...s.scari) - Math.min(...s.scari) < 2, s);
    }
    for (const width of [360, 390, 448, 1280]) {
      await p.setViewportSize({ width, height: 1500 });
      await p.waitForTimeout(150);
      const rau = await p.evaluate(() => { const c = document.getElementById('foaieProgresCorp'); return [[...c.querySelectorAll('.greutate-sapt > span')].some(x => x.offsetHeight > 42 || x.scrollWidth > x.clientWidth + 1) && 'rând rupt', new Set([...c.querySelectorAll('.greutate-bara')].map(x => { const b = x.getBoundingClientRect(); return `${b.left.toFixed(1)} ${b.width.toFixed(1)}`; })).size > 1 && 'bare decalate', c.scrollWidth > c.clientWidth && 'lat', ...[...c.querySelectorAll('button')].filter(x => x.scrollWidth > x.clientWidth + 1 || (x.classList.contains('istoric-toate') && x.offsetHeight > 50)).map(x => x.innerText)].filter(Boolean); });
      ok(`${nume} · ${width}`, !rau.length, rau);
      if (process.env.POZE && (width === 390 || nume === 'scade' || nume === 'engleza')) await p.screenshot({ path: `${process.env.POZE}/greu_${nume}_${width}.png` });
    }
    if (nume === 'lung') {
      // Puncte doar la 1 lună; pe perioade lungi rămâne linia, iar atingerea arată cântărirea cea mai apropiată
      await p.setViewportSize({ width: 390, height: 900 });
      for (const luni of [1, 3, 0]) {
        await p.evaluate(l => alegeInGreutate('luni', l), luni);
        const buline = await p.locator('.greutate-grafic .cantarire').count();
        ok(`${nume} · ${luni || 'tot'} · punctele`, luni === 1 ? buline >= 15 : !buline, buline);
        const cutie = await p.locator('.greutate-grafic').boundingBox();
        await p.mouse.click(cutie.x + cutie.width * 0.5, cutie.y + 100);
        ok(`${nume} · ${luni || 'tot'} · atingerea`, await p.locator('#greutateSemn circle').count() === 1 && /\d kg/.test(await p.locator('#greutateAleasa').innerText()));
        if (process.env.POZE) await p.screenshot({ path: `${process.env.POZE}/greu_lung_${luni}.png` });
      }
    }
    if (nume === 'scade') {
      await p.setViewportSize({ width: 390, height: 1500 });
      ok('45 kg rămâne în afara graficului', await p.evaluate(() => progresParti.cantariri.puncte.every(x => x.kg > 60) && progresParti.cantariri.suspecte.length === 1));
      const cutie = await p.locator('.greutate-grafic').boundingBox();
      await p.mouse.click(cutie.x + 60, cutie.y + 40);
      ok('cântărirea atinsă', (await p.locator('#greutateAleasa').innerText()).includes('notată de client') && await p.locator('#greutateSemn circle').count() === 1 && / kg\s*\d+ \S+$/.test((await p.locator('#greutateSemn').textContent()).trim()));
      if (process.env.POZE) await p.screenshot({ path: `${process.env.POZE}/greu_atins.png` });
      ok('aceeași zi, o singură tendință', await p.evaluate(() => { const q = progresParti.cantariri.puncte, s = q.find(x => x.sursa === 'sala'), a = q.filter(x => x.iso === s.iso); return a.length === 2 && a[0].trend === a[1].trend; }));
      await p.evaluate(() => deschideTintaGreutate());
      await p.fill('#inputObiectivKg', '66');
      const ritm = await p.locator('#ritmTinta').innerText();
      ok('ținta nouă spune ritmul', /Înseamnă −0,\d kg pe săptămână\.\s+Acum merge cu −0,\d/.test(ritm), ritm);
      await p.waitForTimeout(400);
      if (process.env.POZE) await p.screenshot({ path: `${process.env.POZE}/greu_tinta.png` });
      await p.evaluate(() => salveazaObiectiv());
      await p.waitForTimeout(500);
      ok('ținta salvată', scrise.some(x => x[1] === 'cliente' && /"kg":66/.test(x[3])) && await p.evaluate(() => [...document.querySelectorAll('.greutate-grafic .tinta-kg')].some(x => x.textContent === '66')), scrise);
      await p.evaluate(() => deschideCantarire());
      await p.fill('#inputGreutateSala', '70,3');
      await p.evaluate(() => adaugaGreutateSala());
      await p.waitForTimeout(400);
      ok('cântărirea salvată', scrise.some(x => x[1] === 'greutati' && /70\.3/.test(x[3])), scrise);
      await p.locator('button:has-text("E corectă")').click();
      await p.waitForTimeout(500);
      ok('cea confirmată intră în grafic', await p.evaluate(() => progresParti.cantariri.puncte.some(x => x.kg === 45) && !progresParti.cantariri.suspecte.length));
    }
    ok(`${nume} · fără erori`, !erori.length, erori);
    await p.close();
  }));
});
