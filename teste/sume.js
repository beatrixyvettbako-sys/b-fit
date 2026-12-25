// Suma scrisă cu tastatura ajunge la salvare exact cum a fost gândită; ce e neclar se oprește, ce e neobișnuit se confirmă
const { bazaDeProba, deschide, ruleaza, contextNou } = require('./comun');
const SCRISE = [['70.50', '70.50'], ['70,50', '70.50'], ['70,5', '70.50'], ['450', '450'], ['1.250', '1250'], ['1,250', '1250'], ['1.250,50', '1250.50'], ['1,250.50', '1250.50'],
  ["1'250.50", '1250.50'], ['28 000', '28000'], ['1.250.000', '1250000'], ['0', '0'], ['007', '7'], ['70,', '70'], ['70 lei', '70'], ['0,99', '0.99'],
  ['', ''], ['abc', ''], ['-5', ''], ['1e5', ''], ['70,505', '70505'], ['70.5.5', ''], ['1.25.000', ''], ['0.125', ''], ['1.2345', ''], ['999999999', '']];
ruleaza('sume', async ({ b, ok, adresa }) => {
  for (const limba of ['ro', 'en']) {
    const erori = [], cx = await contextNou(b, bazaDeProba()), p = await deschide(cx, adresa, { limba }, erori);
    await p.evaluate(() => {
      window.trimise = []; window.raspunsuri = [];
      callBackend = (ce, date, gata) => { trimise.push([ce, date]); setTimeout(() => gata(raspunsuri.shift() || { success: true }), 0); };
      incarcaBazaDateSilencios = () => {};
      document.getElementById('navBtnIncasari').click();
    });
    const deschis = () => p.evaluate(() => { const m = document.getElementById('customModalBackdrop'); return m.classList.contains('deschis') ? document.getElementById('modalText').innerText : ''; });
    const trimise = () => p.evaluate(() => trimise.splice(0));
    const pauza = () => p.waitForTimeout(60);
    const plataNoua = async (tip, suma) => {
      await p.evaluate(tip => {
        deschideIncasareNoua();
        const pune = (id, v) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('change')); };
        document.getElementById('incasareNume').value = 'Dan Exemplu';
        pune('incasareTip', tip); autoSelecteazaSuma(); pune('incasareMetoda', 'Cash');
        pune('selectSumaPreset', 'custom');
        document.getElementById('incasareSumaCustom').value = '';
      }, tip);
      await p.focus('#incasareSumaCustom');
      await p.keyboard.type(suma);
    };
    const salveaza = async () => { await p.evaluate(() => document.getElementById('submitAbonamentBtn').click()); await pauza(); };

    const gresite = [];
    await plataNoua('8 sedinte', '');
    for (const [scris, asteptat] of SCRISE) {
      await p.fill('#incasareSumaCustom', '');
      await p.focus('#incasareSumaCustom');
      await p.keyboard.type(scris);
      const r = await p.evaluate(() => [getSumaSelectata(), document.querySelector('#incasareSumaCustom').closest('.incasare-suma').nextElementSibling.classList.contains('neclara')]);
      if (r[0] !== asteptat || r[1] !== (asteptat === '' && scris !== '')) gresite.push([scris, r]);
    }
    ok(`${limba}: suma tastată`, !gresite.length, gresite);

    await p.fill('#incasareSumaCustom', '70.5.5');
    await salveaza();
    ok(`${limba}: suma neclară nu se salvează`, !(await trimise()).length && !(await deschis()));

    await plataNoua('8 sedinte', '400,50');
    await salveaza();
    let t = await trimise();
    ok(`${limba}: reducerea obișnuită trece fără întrebare`, t.length === 1 && t[0][1].suma === '400.50', t);

    await plataNoua('8 sedinte', '4500');
    await salveaza();
    const intrebare = await deschis();
    ok(`${limba}: suma de 10 ori mai mare întreabă`, /4500 RON/.test(intrebare) && /450 RON/.test(intrebare) && !(await trimise()).length, intrebare);
    await p.click('#modalBtnCancel'); await pauza();
    ok(`${limba}: Renunță nu salvează și păstrează suma`, !(await trimise()).length && await p.evaluate(() => document.getElementById('incasareSumaCustom').value === '4500'));
    // Confirmată, apoi abonament activ, apoi plata picată: întrebarea despre sumă nu se repetă, suma rămâne aceeași
    await p.evaluate(() => raspunsuri.push({ refuz: 'confirma_abonament_activ' }, { refuz: 'plata_nesalvata' }));
    await salveaza();
    await p.click('#modalBtnConfirm'); await pauza();
    await p.click('#modalBtnAlt'); await pauza();
    await p.click('#modalBtnConfirm'); await pauza();
    t = await trimise();
    ok(`${limba}: confirmarea trece prin toate reluările`, t.length === 3 && t.every(x => x[1].suma === '4500') && t[1][1].mod === 'doar_plata' && t[2][1].mod === 'doar_plata' && !(await deschis()), t);

    await plataNoua('8 sedinte', '0');
    await salveaza();
    ok(`${limba}: 0 la ceva plătit întreabă`, !!(await deschis()) && !(await trimise()).length);
    await p.click('#modalBtnCancel'); await pauza();
    await plataNoua('Sedinta Gratuita', '0');
    await salveaza();
    t = await trimise();
    ok(`${limba}: ședința gratuită trece direct`, t.length === 1 && t[0][1].suma === '0', t);

    // Fără preț în Setări: reperul e ultima plată de același tip
    await p.evaluate(() => { setariStudio.abonamente.find(a => a.nume === '10 sedinte').pret = null; DB.incasari.push({ row: 5, data: '01.12.2026', clienta: 'Dan Exemplu', suma: '500', tip: '10 sedinte', metoda: 'Cash' }); });
    await plataNoua('10 sedinte', '5000');
    await salveaza();
    ok(`${limba}: fără preț, compară cu ultima plată`, /500 RON/.test(await deschis()) && !(await trimise()).length);
    await p.click('#modalBtnCancel'); await pauza();
    await p.evaluate(() => inchideIncasareNoua());

    // Editarea: plata veche scrisă cu punct și virgulă se vede (câmpul numeric o golea), neschimbată nu întreabă
    const editeaza = suma => p.evaluate(suma => { const i = { row: 9, data: '01.12.2026', clienta: 'Dan Exemplu', suma, tip: '8 sedinte', metoda: 'Cash' }; DB.incasari = DB.incasari.filter(x => x.row !== 9).concat(i); deschideModalEditareIncasare(encodeURIComponent(JSON.stringify(i))); }, suma);
    const salveazaEdit = async () => { await p.evaluate(() => document.getElementById('editIncSaveBtn').click()); await pauza(); };
    await editeaza('1.250,50 RON');
    await p.fill('#editIncSuma', await p.inputValue('#editIncSuma'));
    await salveazaEdit();
    t = await trimise();
    ok(`${limba}: editarea păstrează 1.250,50`, t.length === 1 && t[0][1].suma === '1250.50', t);
    await editeaza('4500');
    await salveazaEdit();
    ok(`${limba}: suma neobișnuită, neschimbată, nu întreabă la editare`, (await trimise()).length === 1 && !(await deschis()));
    await editeaza('450');
    await p.fill('#editIncSuma', ''); await p.focus('#editIncSuma'); await p.keyboard.type('4500');
    await salveazaEdit();
    ok(`${limba}: suma schimbată întreabă la editare`, !!(await deschis()) && !(await trimise()).length);
    await p.click('#modalBtnConfirm'); await pauza();
    t = await trimise();
    ok(`${limba}: confirmată, se salvează o dată`, t.length === 1 && t[0][1].suma === '4500', t);

    // Prețul din Setări
    const pret = await p.evaluate(() => { deschideFormAbonament(0); const c = document.getElementById('formAbPret'); return c.type; });
    await p.fill('#formAbPret', ''); await p.focus('#formAbPret'); await p.keyboard.type('470,50');
    await p.evaluate(() => salveazaFormAbonament());
    ok(`${limba}: prețul abonamentului cu virgulă`, pret === 'text' && await p.evaluate(() => setariStudio.abonamente[0].pret === 470.5), await p.evaluate(() => setariStudio.abonamente[0].pret));
    await p.evaluate(() => inchideFormAbonament());
    await plataNoua('8 sedinte', '');
    await p.evaluate(() => alegeAltaSumaIncasare());
    const afisat = await p.evaluate(() => [document.getElementById('incasareSumaText').textContent, rezumatAbonament(setariStudio.abonamente[0])]);
    await salveaza();
    t = await trimise();
    ok(`${limba}: plata la prețul cu bani`, t.length === 1 && t[0][1].suma === '470.50' && afisat.every(x => x.startsWith('470.50 RON')), [t, afisat]);
    ok(`${limba}: fără erori în pagină`, !erori.length, erori);
    await cx.close();
  }
});
