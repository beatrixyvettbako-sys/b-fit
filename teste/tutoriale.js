// Antrenor nou („Cum lucrezi?”, „Primii pași”, client nou dintr-un loc din Orar, ecranele goale) și fiecare tutorial, pas cu pas:
// cade dacă un buton luminat s-a mutat sau dacă exercițiul salvează ceva
const { bazaDeProba, deschide, ruleaza, contextNou } = require('./comun');
const ACUM = new Date().toISOString();

ruleaza('tutoriale', async ({ b, ok, adresa }) => {
  const pagina = async (optiuni, { ecran = { width: 390, height: 800 }, gol = true } = {}) => {
    const baza = bazaDeProba(), scrise = [], erori = [], c = await contextNou(b, baza, ecran);
    // Tot ce ar scrie în bază (contul, unde se ține ce tutoriale s-au făcut, nu contează)
    c.on('request', r => { if (/rest\/v1/.test(r.url()) && !['GET', 'HEAD', 'OPTIONS'].includes(r.method())) scrise.push(`${r.method()} ${new URL(r.url()).pathname}`); });
    const p = await deschide(c, adresa, optiuni, erori);
    p.setDefaultTimeout(5000);
    await p.evaluate(gol => {
      incarcaBazaDateSilencios = () => { window.incarcari = (window.incarcari || 0) + 1; };
      incarcareAplicata = 1;
      window.apeluri = [];
      if (gol) Object.assign(DB, { clienti: [], incasari: [], prezente: [], orarSloturi: [], progActive: [], progHold: [] });
      populeazaSelectoriCliente();
      randeazaOrarInstant();
      randeazaProgramariInstant();
      filtreazaIstoricIncasariInstant();
      randeazaListaClienteFisa();
    }, gol);
    return { p, c, scrise, erori };
  };
  const text = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); return e && e.getClientRects().length ? e.innerText : ''; }, sel);
  const apare = (p, sel) => p.waitForSelector(sel, { state: 'visible' }).then(() => true, () => false);

  // ---- Fiecare tutorial, pe lățimi, teme și limbi diferite ----
  const variante = [[360, 'light', 'ro'], [390, 'dark', 'en'], [448, 'light', 'en'], [1280, 'dark', 'ro']];
  await Promise.all(variante.map(async ([width, tema, limba]) => {
    const { p, c, scrise, erori } = await pagina({ tema, limba, creat: ACUM }, { ecran: { width, height: 800 } });
    for (const [id, pasi] of await p.evaluate(() => TUTORIALE.map(x => [x.id, x.pasi.length]))) {
      const nume = `${id} · ${width} · ${tema} · ${limba}`;
      const inainte = await p.evaluate(() => JSON.stringify([DB, localStorage.getItem('BFIT_DB_LOCAL')]));
      await p.evaluate(id => { deschideMeniuLateral(); navigheazaSubMeniu('tutoriale'); document.querySelector(`#tutorialeLista [onclick*="'${id}'"]`).click(); }, id);
      const probleme = [];
      for (let i = 0; i < pasi; i++) {
        await p.waitForTimeout(600); // fereastra care urcă de jos
        const m = await p.evaluate(i => {
          if (!tutorial || tutorial.pas !== i) return { pas: tutorial && tutorial.pas };
          const el = tintaTutorial(), r = el.getBoundingClientRect(), h = tutorial.bula.getBoundingClientRect(), fel = el.matches('input') ? 'scrie' : el.matches('select') ? 'alege' : 'atinge';
          el.setAttribute('data-tinta', i);
          const buton = el.matches('button') ? el : el.querySelector('button'), rb = (buton || el).getBoundingClientRect();
          const deasupra = document.elementFromPoint(rb.left + rb.width / 2, rb.top + rb.height / 2);
          return { pas: i, fel, x: rb.left + rb.width / 2, y: rb.top + rb.height / 2,
            tintaVizibila: !!deasupra && el.contains(deasupra), bulaInEcran: h.top >= 0 && h.bottom <= innerHeight && h.left >= 0 && h.right <= innerWidth,
            faraSuprapunere: r.height > innerHeight / 2 || h.top >= r.bottom || h.bottom <= r.top, lat: document.documentElement.scrollWidth - innerWidth > 1 };
        }, i);
        if (m.pas !== i || !m.tintaVizibila || !m.bulaInEcran || !m.faraSuprapunere || m.lat) { probleme.push({ i, ...m }); if (m.pas !== i) break; }
        if (!i) {
          // Altceva decât butonul luminat nu răspunde
          await p.mouse.click(width - 30, 790);
          await p.evaluate(() => document.getElementById('navBtnProg').click());
          if (await p.evaluate(() => tipTabCurent === 'prog')) probleme.push('bara de jos răspunde în timpul tutorialului');
        }
        if (m.fel === 'scrie') { await p.mouse.click(m.x, m.y); await p.keyboard.type('Alex'); }
        else if (m.fel === 'alege') await p.selectOption(`[data-tinta="${i}"]`, { index: 3 });
        else await p.mouse.click(m.x, m.y);
      }
      const final = await apare(p, '#fisaScurta .tutorial-final');
      await p.waitForTimeout(100);
      const dupa = await p.evaluate(() => JSON.stringify([DB, localStorage.getItem('BFIT_DB_LOCAL')]));
      const stare = await p.evaluate(id => ({
        facut: stareTutoriale().facute.includes(id), ramase: document.querySelectorAll('.tutorial-gaura, .tutorial-bula').length,
        exemplu: [...document.querySelectorAll('input')].some(i => /alex/i.test(i.value)), foi: [...document.querySelectorAll('.incasare-foaie')].some(f => !f.hidden && f.getClientRects().length)
      }), id);
      ok(`tutorialul ${nume}: toți pașii, pe butoanele reale`, final && !probleme.length && !erori.length, { probleme, erori });
      ok(`tutorialul ${nume}: nu rămâne și nu se salvează nimic`, dupa === inainte && !scrise.length && stare.facut && !stare.ramase && !stare.exemplu && !stare.foi, { scrise, stare, egal: dupa === inainte });
      await p.evaluate(() => inchideFisaScurta());
      await p.waitForTimeout(100);
    }
    await c.close();
  }));

  await Promise.all([
  // ---- Închis la mijloc și date noi sosite în timpul tutorialului ----
  async () => {
    const { p, c, scrise, erori } = await pagina({}, { gol: false });
    await p.evaluate(() => pornesteTutorial('programeaza'));
    await p.waitForTimeout(200);
    const loc = await p.evaluate(() => tintaTutorial().id);
    await p.click('#' + loc);
    await p.keyboard.type('Alex');
    await p.waitForTimeout(200);
    const laPas2 = await p.evaluate(() => tutorial.pas);
    await p.keyboard.press('Escape');
    await p.waitForTimeout(600);
    ok('închis la mijloc: locul e iar gol, nimic salvat', laPas2 === 1 && !scrise.length && !erori.length && await p.evaluate(loc => !tutorial && !document.getElementById(loc).value && !document.getElementById('clientNouFundal') && DB.clienti.length === 2, loc), { laPas2, scrise, erori });
    await p.evaluate(() => { pornesteTutorial('plata'); });
    ok('„Înapoi” de pe telefon închide tutorialul', await p.evaluate(() => { const pas = pasInapoiTelefon(); pas(); return !tutorial && !document.querySelector('.tutorial-bula'); }));
    await p.evaluate(() => { deschideMeniuLateral(); navigheazaSubMeniu('tutoriale'); });
    await p.fill('#tutorialeCauta', 'plata');
    ok('căutarea în tutoriale, fără diacritice', await p.evaluate(() => document.querySelectorAll('#tutorialeLista button').length === 1));
    await c.close();
  },

  // ---- Propunerea: o singură dată, doar pe ecranele nefolosite ----
  async () => {
    const { p, c } = await pagina({ creat: ACUM });
    await p.click('#navBtnFisa');
    const prima = await text(p, '.tutorial-propunere');
    await p.click('#navBtnProg');
    const plecat = await text(p, '.tutorial-propunere');
    await p.click('#navBtnFisa');
    ok('propunerea apare o singură dată', /Adaugă un client/.test(prima) && !plecat && !await text(p, '.tutorial-propunere'), { prima, plecat });
    await c.close();
    const vechi = await pagina({}, { gol: false });
    for (const nav of ['navBtnFisa', 'navBtnIncasari', 'navBtnOrar']) {
      await vechi.p.click('#' + nav);
      await vechi.p.waitForTimeout(100);
    }
    ok('contul vechi, cu date: fără propuneri de client și plată, fără „Primii pași”', await vechi.p.evaluate(() => {
      const { propuse } = stareTutoriale();
      return !propuse.includes('client') && !propuse.includes('plata') && document.getElementById('primiiPasi').hidden;
    }));
    await vechi.c.close();
  },

  // ---- „Cum lucrezi?” și „Primii pași” ----
  async () => {
    const { p, c, erori } = await pagina({ creat: ACUM });
    await p.evaluate(() => { utilizatorCurent.user_metadata.termeni = { v: TERMENI_VERSIUNE }; confirmaRolContNou(); });
    await p.click('#modalBtnConfirm');
    const intrebare = await apare(p, '.cum-lucrezi');
    await p.waitForTimeout(500);
    await p.click('.cum-lucrezi [data-valoare="da"]');
    await p.click('.cum-lucrezi .incasare-salveaza');
    ok('„Cum lucrezi?”: răspunsurile ajung în setările orarului', intrebare && await p.evaluate(() => setariOrar.locuri === 1 && setariOrar.weekend === true), await p.evaluate(() => setariOrar));
    await p.waitForTimeout(400);
    ok('„Primii pași” pe Orar, de sus, fără saltul la ora curentă', /0 din 3/.test(await text(p, '#primiiPasi')) && await p.evaluate(() => { autoScrollLaOraCurenta(); return window.scrollY === 0; }));
    await p.click('.primii-pasi-rand.urmator');
    ok('pasul 1 deschide „Client nou” peste Orar', await apare(p, '#nouNumeClienta') && await p.evaluate(() => document.getElementById('nouClientLoc').hidden));
    await p.evaluate(() => inchideClientNou());
    await p.waitForTimeout(400);
    const dupa = await p.evaluate(() => {
      const card = () => document.getElementById('primiiPasi');
      DB.clienti = [{ id: 'c1', row: 1, nume: 'Ana Exemplu', tipAbonament: '-', incluse: 0, efectuate: 0, ramase: 0, status: 'Activ' }];
      randeazaOrarInstant();
      const unu = card().innerText;
      DB.orarSloturi = [{ row: 1, ziRaw: `${getSaptamanaCheie()}_${ziCurentaCheie}`, ora: '08:00', clienta: 'Ana Exemplu', antrenament: '', slotIndex: 0 }];
      randeazaOrarInstant();
      const doi = card().innerText;
      arataInvitatiaClientului();
      const r = document.getElementById('fisaEmailInvitatie').getBoundingClientRect(), invitatie = r.height > 0 && r.top > 0 && r.bottom < innerHeight;
      DB.clienti[0].emailInvitatie = 'ana@example.com';
      randeazaOrarInstant();
      return { unu, doi, invitatie, ascuns: card().hidden, inCont: utilizatorCurent.user_metadata.primii_pasi };
    });
    ok('pașii se bifează din date și cardul dispare la final', /1 din 3/.test(dupa.unu) && /2 din 3/.test(dupa.doi) && /Ana își vede/.test(dupa.doi) && dupa.invitatie && dupa.ascuns && dupa.inCont === 'facuti' && !erori.length, { ...dupa, erori });
    await c.close();
  },

  // ---- Nume necunoscut scris pe un loc: client nou și programat dintr-o salvare ----
  ...[true, false].map(gol => async () => {
    const { p, c, erori } = await pagina({ creat: gol ? ACUM : '2026-01-01' }, { gol });
    await p.evaluate(() => { callBackend = (nume, date, gata) => { window.apeluri.push([nume, date]); if (gata) setTimeout(() => gata({ success: true, row: 1 }), 0); }; });
    const camp = await p.evaluate(() => { const i = campLocLiber(); i.scrollIntoView({ block: 'center' }); return { id: i.id, ora: i.closest('.hour-block').dataset.ora }; });
    await p.click('#' + camp.id);
    await p.keyboard.type('Ion Nou');
    await p.waitForTimeout(700);
    const inTimpulScrierii = await p.evaluate(() => !!document.getElementById('clientNouFundal'));
    await p.keyboard.press('Enter');
    const deschisa = await apare(p, '#nouClientLoc');
    const stare = await p.evaluate(() => ({ nume: document.getElementById('nouNumeClienta').value, loc: document.getElementById('nouClientLoc').innerText, buton: document.getElementById('saveClientDirectBtn').innerText }));
    ok(`loc din Orar, nume necunoscut (${gol ? 'cont nou' : 'cont vechi'}): „Client nou” cu numele și ora`, !inTimpulScrierii && deschisa && stare.nume === 'Ion Nou' && stare.loc.includes(camp.ora) && stare.buton === 'Salvează și programează', { inTimpulScrierii, ...stare });
    await p.evaluate(() => inchideClientNou());
    await p.waitForTimeout(400);
    ok('  renunțat: locul revine gol, nimic salvat', await p.evaluate(id => !document.getElementById(id).value && !window.apeluri.length && !document.getElementById('nouNumeClienta').value, camp.id));
    await p.click('#' + camp.id);
    await p.keyboard.type('Ion Nou');
    await p.keyboard.press('Enter');
    await apare(p, '#nouClientLoc');
    await p.waitForTimeout(500);
    await p.click('#saveClientDirectBtn');
    await p.waitForTimeout(400);
    const apeluri = await p.evaluate(() => window.apeluri);
    ok('  salvat: clientul, apoi locul lui', apeluri.map(x => x[0]).join() === 'adaugaClientaDirect,salveazaSlotAuto' && apeluri[1][1].clienta === 'Ion Nou' && apeluri[1][1].ora === camp.ora && !erori.length, { apeluri, erori });
    await c.close();
  }),

  // ---- Ecranele goale ----
  ...[['ro', 'light'], ['en', 'dark']].map(([limba, tema]) => async () => {
    const { p, c, erori } = await pagina({ creat: ACUM, limba, tema }, { ecran: { width: 360, height: 800 } });
    const gasite = [];
    for (const nav of ['navBtnProg', 'navBtnFisa', 'navBtnIncasari']) {
      await p.click('#' + nav);
      await p.waitForTimeout(200);
      gasite.push(await p.evaluate(() => { const e = [...document.querySelectorAll('.ecran-gol')].find(x => x.checkVisibility({ contentVisibilityAuto: true }) && !x.closest('details:not([open])')); return e ? { titlu: e.querySelector('h4').innerText, rupt: [...e.querySelectorAll('button')].some(x => x.scrollWidth > x.clientWidth + 1) } : null; }));
    }
    ok(`ecranele goale au explicație și buton (${limba})`, gasite.every(x => x && !x.rupt) && !erori.length, { gasite, erori });
    await c.close();
  })
  ].map(proba => proba()));
});
