// Salvarea refuzată de bază se vede: mesaj pe ecran, nimic marcat ca făcut și nimic scris pe baza unei citiri eșuate
const { bazaDeProba, deschide, ruleaza, contextNou } = require('./comun');
ruleaza('erori', async ({ b, ok, adresa }) => {
  const baza = bazaDeProba(), restul = baza.raspunde, antete = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  let pica = [], scrise = [];
  // „pica”: metoda și tabelul (sau calea) refuzate, ex. „DELETE cereri_inscriere”
  baza.raspunde = async r => {
    const q = r.request(), cale = new URL(q.url()).pathname, ce = `${q.method()} ${cale.startsWith('/storage') ? 'avatars' : cale.split('/').pop()}`;
    if (q.method() === 'OPTIONS') return restul(r);
    if (pica.includes(ce)) return r.fulfill({ status: 400, headers: antete, contentType: 'application/json', body: '{"code":"42501","message":"refuzat","error":"refuzat","statusCode":"400"}' });
    if (q.method() !== 'GET') scrise.push(ce);
    return restul(r);
  };
  const cx = await contextNou(b, baza), erori = [];
  const e = (ce, primit, asteptat) => ok(ce, JSON.stringify(primit) === JSON.stringify(asteptat), { primit, asteptat });
  const reia = (...x) => { pica = x; scrise = []; };
  const mesaj = p => p.evaluate(() => { const x = document.getElementById('customToast'), t = x.classList.contains('error') ? x.innerText.trim() : ''; x.className = ''; x.innerText = ''; return t; });
  const apeleaza = (p, ce, date) => p.evaluate(([ce, date]) => new Promise(gata => callBackend(ce, date, r => gata(r), () => gata('eroare'))), [ce, date]);
  const confirma = p => p.evaluate(async () => { closeCustomModal(true); await new Promise(r => setTimeout(r, 300)); });

  // ---- Antrenor ----
  let p = await deschide(cx, adresa, {}, erori);
  const loc = { saptamanaCheie: 'W_2026_12_28', zi: 'Luni', ora: '06:00', slotIndex: 0 };
  reia('GET orar');
  e('locul din orar nu s-a putut citi: nu se creează altul', [await apeleaza(p, 'salveazaSlotAuto', { ...loc, row: 5, clienta: '', antrenament: '' }), await apeleaza(p, 'salveazaSlotAuto', { ...loc, clienta: '', antrenament: '' }), scrise], ['eroare', 'eroare', []]);
  e('ora nu s-a putut citi: nu se creează alte locuri', [await apeleaza(p, 'comutaBlocareOra', { ...loc, blocat: true }), scrise], ['eroare', []]);
  reia();
  await apeleaza(p, 'comutaBlocareOra', { ...loc, blocat: true });
  e('ora chiar goală: se creează, ca înainte', scrise, ['POST orar']);

  const cerere = { id: 9, nume: 'Eva Exemplu', telefon: '', email: '', raspunsuri: {}, limba: 'ro', created_at: '2026-12-20T10:00:00Z' };
  await mesaj(p);
  reia('GET cliente');
  e('fișa aleasă nu s-a putut citi: nu se creează alta', [await apeleaza(p, 'acceptaCerereInscriere', { cerere, clientId: 'c1' }), scrise], ['eroare', []]);
  reia('DELETE cereri_inscriere');
  await mesaj(p);
  const buton = await p.evaluate(async cerere => {
    incarcaBazaDateSilencios = async () => {};
    DB.cereri = [cerere];
    const btn = document.createElement('button');
    acceptaCerereInscriere(0, btn);
    await new Promise(r => setTimeout(r, 500));
    return btn.disabled;
  }, cerere);
  e('cererea acceptată care nu se șterge: se spune și se poate reîncerca', [scrise, buton, await mesaj(p)], [['POST cliente'], false, 'Eva Exemplu e în lista de clienți, dar cererea a rămas. Apasă din nou „Acceptă”.']);

  // Fișa: clientul negăsit nu apare ca salvat. Activarea refuzată nu apare ca reușită
  reia();
  await mesaj(p);
  e('fișa unui client negăsit', [await apeleaza(p, 'actualizeazaDateClienta', { numeVechi: 'Nimeni Aici', numeNou: 'Nimeni Aici' }), scrise, await mesaj(p)], ['eroare', [], 'Eroare sincronizare']);
  e('activarea refuzată se spune', await p.evaluate(() => ['gratuita_folosita', 'abonament_activ'].map(x => textRefuzAbonament(x, 'X'))), ['Clientul a beneficiat deja de o ședință gratuită.', 'Clientul are deja un abonament activ.']);

  // Anularea plății: fără abonamentul clientului nu se anulează nimic, ca întrebarea despre el să nu se piardă
  reia('GET cliente');
  e('plata nu se anulează pe jumătate', [await apeleaza(p, 'anuleazaIncasare', { row: 1, anulata: true, client_id: 'c1', tip: 'X', data: '20.12.2026' }), scrise], ['eroare', []]);
  reia();
  await apeleaza(p, 'anuleazaIncasare', { row: 1, anulata: false, client_id: 'c1', tip: 'X', data: '20.12.2026' });
  e('punerea la loc', scrise, ['PATCH incasari']);

  // Linkul planului necreat
  reia('POST planuri_antrenament');
  await mesaj(p);
  await p.evaluate(async () => { planActiv = construiesteSablonPlanDefault(); planActiv.titlu = 'Proba'; await deschideModalSharePlan(); });
  e('linkul planului', await mesaj(p), 'Linkul nu s-a putut crea. Verifică internetul și reîncearcă.');

  // Bifele rămân pe telefon și la o eroare de server, apoi pleacă; ce s-a notat între timp nu se pierde
  const netrimis = () => p.evaluate(() => progresNetrimis());
  await p.evaluate(() => memoreazaProgresNetrimis('p1', [{ s: 0, e: 0, nota: 'veche' }]));
  reia('POST salveaza_progres_plan');
  await p.evaluate(() => trimiteProgresNetrimis());
  e('bifele, la eroare de server', await netrimis(), { p1: [{ s: 0, e: 0, nota: 'veche' }] });
  reia();
  await p.evaluate(() => { const t = trimiteProgresNetrimis(); memoreazaProgresNetrimis('p1', [{ s: 0, e: 0, nota: 'noua' }]); return t; });
  e('bifele notate în timpul trimiterii', await netrimis(), { p1: [{ s: 0, e: 0, nota: 'noua' }] });
  await p.evaluate(() => trimiteProgresNetrimis());
  e('bifele trimise', await netrimis(), {});

  // Pozele: din chat se reiau, a rețetei se șterge înaintea ei
  const coada = () => p.evaluate(() => JSON.parse(localStorage.getItem('BFIT_FISIERE_DE_STERS_' + utilizatorCurent.id) || '[]').map(x => x.f.p));
  reia('DELETE chat-poza');
  await p.evaluate(async () => { supabaseClient.auth.getSession = async () => ({ data: { session: { access_token: 'x' } } }); await stergeFisiereChat({ client: 'c1', p: 'a' }); await stergeFisiereChat({ client: 'c1', p: 'b' }); });
  e('pozele din chat neșterse se țin minte', await coada(), ['a', 'b']);
  reia();
  await p.evaluate(() => stergeFisiereChat());
  e('și se șterg data viitoare', [await coada(), scrise], [[], ['DELETE chat-poza', 'DELETE chat-poza']]);
  reia('DELETE reteta-poza');
  await mesaj(p);
  await p.evaluate(() => { retete.lista = [{ id: 'r1', nume: 'Supă', detalii: { poza: 5 }, ingrediente: [] }]; randeazaRetete = () => {}; stergeReteta('r1'); });
  await confirma(p);
  e('rețeta rămâne dacă poza nu se șterge', [scrise, await p.evaluate(() => retete.lista.length), await mesaj(p)], [[], 1, 'Poza rețetei nu s-a putut șterge. Verifică internetul și reîncearcă.']);
  reia();
  await p.evaluate(() => { stergeReteta('r1'); });
  await confirma(p);
  e('rețeta și poza ei', [scrise, await p.evaluate(() => retete.lista.length)], [['DELETE reteta-poza', 'DELETE retete'], 0]);

  // Poza de profil: fișierul rămas nu e raportat ca șters
  await p.evaluate(() => { window.actualizari = 0; supabaseClient.auth.updateUser = async () => { actualizari++; return { data: { user: utilizatorCurent }, error: null }; }; });
  reia('DELETE avatars');
  await p.evaluate(() => stergePozaProfil());
  e('poza de profil rămasă', [await p.evaluate(() => actualizari), await mesaj(p)], [0, 'Poza nu s-a putut șterge. Verifică internetul.']);
  reia();
  await p.evaluate(() => stergePozaProfil());
  e('poza ștearsă', [await p.evaluate(() => actualizari), await mesaj(p)], [1, '']);

  // Ieșirea de pe toate dispozitivele: refuzată, rămâne conectat aici; ieșirea simplă închide doar telefonul acesta
  await p.evaluate(() => { supabaseClient.auth.signOut = async o => { sessionStorage.setItem('iesiri', (sessionStorage.getItem('iesiri') || '') + (o ? o.scope : 'implicit') + ' '); return { error: o && o.scope === 'others' && !window.merge ? { message: 'x' } : null }; }; deconectareUtilizator(true); });
  await confirma(p);
  e('celelalte dispozitive rămase conectate', [await p.evaluate(() => [sessionStorage.getItem('iesiri'), document.documentElement.classList.contains('deconectare')]), await mesaj(p)], [['others ', false], 'Celelalte dispozitive au rămas conectate. Verifică internetul și reîncearcă.']);
  await p.evaluate(() => { window.merge = true; window.dezaboneazaPush = async () => {}; deconectareUtilizator(true); });
  await Promise.all([p.waitForNavigation(), p.evaluate(() => { closeCustomModal(true); })]);
  e('apoi închise: întâi celelalte, apoi acesta', await p.evaluate(() => sessionStorage.getItem('iesiri')), 'others others local ');
  await p.close();
  p = await deschide(cx, adresa, {}, erori);
  await p.evaluate(() => { supabaseClient.auth.signOut = async o => { sessionStorage.setItem('iesiri', o ? o.scope : 'implicit'); return { error: null }; }; deconectareUtilizator(); });
  await Promise.all([p.waitForNavigation(), p.evaluate(() => { closeCustomModal(true); })]);
  e('ieșirea simplă: doar de pe telefonul acesta', await p.evaluate(() => sessionStorage.getItem('iesiri')), 'local');
  await p.close();

  // ---- Client: programările, apoi comunitatea ----
  p = await deschide(cx, adresa, { rol: 'clienta' }, erori);
  reia('GET orar');
  e('programările necitite nu apar ca „fără programări”', await p.evaluate(async () => { clientaTabCurent = 'orar'; await randeazaOrarClienta(); return document.getElementById('clientaContinut').innerText; }), 'Nu am putut încărca orarul.');
  await p.evaluate(() => { comunitate.membru = { client_id: 'c1', user_id: 'u9', nume: 'Ana', arata_detalii: true }; comunitate.membri = [comunitate.membru]; comunitate.activitati = [{ id: 4, client_id: 'c1', sursa: 'proprii:7', detalii: '40 min', muschi: '' }]; randeazaComunitate = () => {}; });
  reia('PATCH comunitate_activitati');
  await mesaj(p);
  const comutator = await p.evaluate(async () => { const i = document.createElement('input'); i.type = 'checkbox'; i.checked = false; await seteazaConfComunitate('arata_detalii', false, i); return [i.checked, comunitate.membru.arata_detalii, comunitate.activitati[0].detalii]; });
  e('detaliile publicate nu s-au putut ascunde: comutatorul rămâne pornit', [comutator, scrise, await mesaj(p)], [[true, true, '40 min'], [], 'Nu s-a putut salva. Verifică internetul.']);
  reia('DELETE comunitate_activitati');
  await p.evaluate(() => scoateActivitateComunitate('proprii:7'));
  e('activitatea rămasă în comunitate', [await p.evaluate(() => comunitate.activitati.length), await mesaj(p)], [1, 'Activitatea poate rămâne vizibilă în comunitate. O poți ascunde de acolo.']);
  reia('POST comunitate_activitati');
  await p.evaluate(() => posteazaActivitateComunitate({ tip: 'proprii', data: '2026-12-20', titlu: 'Alergare', sursa: 'proprii:7', ascuns: true }));
  e('„Doar tu” neaplicat', await mesaj(p), 'Antrenamentul e salvat, dar comunitatea nu s-a actualizat. Deschide-l și salvează-l din nou.');
  await p.evaluate(() => posteazaActivitateComunitate({ tip: 'plan', data: '2026-12-20', titlu: 'Ziua 1', sursa: 'plan:1:0:2026-12-20' }));
  e('ziua din plan pleacă din nou la următoarea salvare: fără mesaj', await mesaj(p), '');
  reia('DELETE comunitate_bravo');
  await p.evaluate(() => { iesiComunitate(); });
  await confirma(p);
  e('ieșirea din comunitate oprită de aplauze: rămâne membru', [scrise, await p.evaluate(() => !!comunitate.membru), await mesaj(p)], [[], true, 'Nu s-a putut salva. Verifică internetul.']);
  reia();
  await p.evaluate(() => { iesiComunitate(); });
  await confirma(p);
  e('ieșirea din comunitate', [scrise, await p.evaluate(() => comunitate.membru)], [['DELETE comunitate_bravo', 'DELETE comunitate_membri'], null]);
  ok('fără erori în pagină', !erori.length, erori);
});
