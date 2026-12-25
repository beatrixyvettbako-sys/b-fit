// Raportarea și blocarea: în conversație (ambele roluri) și în comunitate, regulile acceptate, aplicația fără tabelele noi
const { bazaDeProba, deschide, ruleaza, contextNou } = require('./comun');
ruleaza('siguranta', async ({ b, ok, adresa }) => {
  // Tabelele noi și comunitatea, peste baza de probă; `fara` = scriptul din bază încă nerulat
  const pregateste = async ({ fara = false } = {}) => {
    const baza = bazaDeProba(), t = { blocari_client: [], comunitate_blocari: [], comunitate_membri: [], comunitate_activitati: [] }, rapoarte = [], vechi = baza.raspunde;
    baza.raspunde = async r => {
      const q = r.request(), u = new URL(q.url()), nume = u.pathname.split('/').pop(), met = q.method();
      const da = (corp, status = 200) => r.fulfill({ status, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }, contentType: 'application/json', body: JSON.stringify(corp) });
      if (met === 'OPTIONS' || baza.mod === 'picat') return vechi(r);
      if (fara && ['blocari_client', 'comunitate_blocari', 'trimite_raport'].includes(nume)) return da({ code: 'PGRST205', message: 'lipsă' }, 404);
      if (nume === 'trimite_raport') { rapoarte.push(q.postDataJSON()); return da('ok'); }
      if (nume === 'mesaje' && met === 'POST' && t.blocari_client.some(x => x.fel !== 'comunitate' && [].concat(q.postDataJSON()).some(m => m.client_id === x.client_id))) return da({ code: 'P0001', message: 'conversatie_blocata' }, 400);
      if (!t[nume]) return vechi(r);
      const filtre = [...u.searchParams].filter(([, v]) => v.startsWith('eq.'));
      const prins = x => filtre.every(([c, v]) => x[c] === undefined || 'eq.' + x[c] === v);
      if (met === 'POST') { const x = [].concat(q.postDataJSON()); t[nume].push(...x); return da(/object/.test(q.headers().accept) ? { auth_user_id: 'u1', ...x[0] } : x, 201); }
      if (met === 'DELETE') { t[nume] = t[nume].filter(x => !prins(x)); return da([]); }
      return da(t[nume].filter(prins));
    };
    return { baza, t, rapoarte };
  };
  const erori = [];
  const pagina = async (x, optiuni) => deschide(await contextNou(b, x.baza), adresa, optiuni, erori);
  const vizibil = (p, s) => p.evaluate(s => [...document.querySelectorAll(s)].some(e => e.offsetParent !== null || getComputedStyle(e).position === 'fixed' && e.offsetHeight > 0), s);
  const conversatia = p => p.evaluate(() => deschideMesaje('c1', rolUtilizator === 'clienta' ? 'u9' : 'u1', 'Exemplu'));
  const apasa = async (p, s) => { await p.click(s); await p.waitForTimeout(350); };

  await Promise.all(['antrenor', 'clienta'].map(async rol => {
    const x = await pregateste(), ce = s => `${rol}: ${s}`, celalalt = rol === 'antrenor' ? 'client' : 'antrenor';
    x.baza.mesaje.push({ id: 7, client_id: 'c1', user_id: rol === 'antrenor' ? 'u1' : 'u9', autor: celalalt, text: 'urât', tip: 'text', citit: true, created_at: new Date().toISOString() });
    const p = await pagina(x, { rol });
    await conversatia(p);
    ok(ce('conversația normală se poate scrie'), await vizibil(p, '#panouMesaje .mesaje-scrie') && !await vizibil(p, '#mesajBlocat'));

    await p.evaluate(() => actiuniMesaj(0));
    ok(ce('mesajul primit are Raportează, nu și Șterge'), await vizibil(p, '.actiune-raporteaza') && !await vizibil(p, '.actiune-sterge'));
    await apasa(p, '.actiune-raporteaza');
    ok(ce('fără motiv nu se trimite'), await p.isDisabled('#btnTrimiteRaport'));
    await p.click('[data-motiv=hartuire]'); await p.fill('#raportDetalii', 'detalii'); await apasa(p, '#btnTrimiteRaport');
    ok(ce('raportul pleacă o dată, cu mesajul și motivul'), JSON.stringify(x.rapoarte) === JSON.stringify([{ p_fel: 'mesaj', p_tinta: '7', p_motiv: 'hartuire', p_detalii: 'detalii' }]), x.rapoarte);
    await apasa(p, '#modalBtnConfirm');
    ok(ce('blocată din raport: fără câmp de scris, cu Deblochează'), x.t.blocari_client.length === 1 && x.t.blocari_client[0].fel === 'mesaje_' + (rol === 'antrenor' ? 'antrenor' : 'client') && !await vizibil(p, '#panouMesaje .mesaje-scrie') && await vizibil(p, '#mesajBlocat button'), x.t.blocari_client);
    await p.evaluate(() => adaugaMesajDeTrimis({ text: 'nu' })); await p.waitForTimeout(300);
    await p.evaluate(() => actiuniMesaj(0));
    ok(ce('blocată: nu pleacă nimic, fără Răspunde și reacții, raportul rămâne'), x.baza.mesaje.length === 1 && !await vizibil(p, '.actiune-raspunde') && !await vizibil(p, '.mesaj-reactii-alege') && await vizibil(p, '.actiune-raporteaza'));
    await p.evaluate(() => inchideFisaScurta());
    await apasa(p, '#mesajBlocat button');
    ok(ce('deblocată, se scrie din nou'), !x.t.blocari_client.length && await vizibil(p, '#panouMesaje .mesaje-scrie'));

    // Celălalt blochează cât timp conversația e deschisă
    x.t.blocari_client.push({ client_id: 'c1', user_id: 'u', fel: 'mesaje_' + celalalt });
    await p.evaluate(() => adaugaMesajDeTrimis({ text: 'târziu' })); await p.waitForTimeout(600);
    ok(ce('blocată de celălalt: mesajul nu ajunge și bara apare, fără Deblochează'), x.baza.mesaje.length === 1 && await vizibil(p, '#mesajBlocat') && !await vizibil(p, '#mesajBlocat button'));

    const y = await pregateste(), p2 = await pagina(y, { rol, reguli: '' });
    await p2.evaluate(() => { supabaseClient.auth.updateUser = async ({ data }) => ({ data: { user: { ...utilizatorCurent, user_metadata: { ...utilizatorCurent.user_metadata, ...data } } } }); });
    await conversatia(p2);
    const inainte = await vizibil(p2, '#panouMesaje .mesaje-scrie') || await vizibil(p2, '.mesaje-sugestii');
    await apasa(p2, '#mesajBlocat button');
    ok(ce('primul mesaj doar după acceptarea regulilor'), !inainte && await vizibil(p2, '#panouMesaje .mesaje-scrie'));

    const z = await pregateste({ fara: true }), p3 = await pagina(z, { rol });
    await conversatia(p3); await p3.evaluate(() => adaugaMesajDeTrimis({ text: 'merge' })); await p3.waitForTimeout(400);
    ok(ce('fără tabelele noi: mesajele merg, fără opțiuni care nu funcționează'), z.baza.mesaje.length === 1 && await p3.evaluate(() => { deschideOptiuniChat(); const x = document.querySelector('#fisaScurta').textContent; return !/Bloch/.test(x) && /Șterge/.test(x); }));
  }));

  const azi = new Date().toISOString().slice(0, 10);
  const membru = (client_id, auth_user_id, nume_afisat) => ({ client_id, user_id: 'u9', auth_user_id, nume_afisat, created_at: '2026-10-01', arata_sala: true, arata_plan: true, arata_proprii: true, arata_detalii: false, in_clasament: true, in_provocari: true });
  const activ = (id, client_id, auth_user_id) => ({ id, user_id: 'u9', client_id, auth_user_id, data: azi, tip: 'sala', titlu: 'Picioare', detalii: '', sursa: id, created_at: azi, ascuns: false, muschi: '', corp: '' });

  // Client: blochează și deblochează un membru
  const c = await pregateste();
  c.t.comunitate_membri.push(membru('c1', 'u1', 'Ana'), membru('c2', 'u2', 'Dan'));
  c.t.comunitate_activitati.push(activ('a1', 'c1', 'u1'), activ('a2', 'c2', 'u2'));
  const pc = await pagina(c, { rol: 'clienta' });
  await pc.evaluate(async () => { await incarcaMembruComunitate(); deschideProfilMembru('c1'); });
  ok('comunitate: pe profilul propriu nu apar opțiunile', !await vizibil(pc, '.comunitate-optiuni'));
  await pc.evaluate(() => deschideProfilMembru('c2'));
  await apasa(pc, '.comunitate-optiuni'); await apasa(pc, '#fisaScurta .foaie-optiuni button:first-child');
  await pc.click('[data-motiv=fals]'); await apasa(pc, '#btnTrimiteRaport'); await apasa(pc, '#modalBtnConfirm');
  ok('comunitate: raportat, apoi blocat și dispărut pe loc', c.rapoarte[0]?.p_fel === 'membru' && c.rapoarte[0].p_tinta === 'c2' && c.t.comunitate_blocari[0]?.blocat === 'u2' && !/Dan/.test(await pc.innerText('#clientaContinut')), [c.rapoarte, c.t.comunitate_blocari]);
  await pc.evaluate(() => deschideConfComunitate());
  await apasa(pc, '#fisaScurta .setare-notificare button');
  ok('comunitate: deblocat din Confidențialitate, apare din nou', !c.t.comunitate_blocari.length && /Dan/.test(await pc.innerText('#clientaContinut')));

  // Client: intrarea cere regulile, iar cel scos nu mai vede formularul
  const i = await pregateste(), pi = await pagina(i, { rol: 'clienta', reguli: '' });
  await pi.evaluate(() => { supabaseClient.auth.updateUser = async ({ data }) => ({ data: { user: { ...utilizatorCurent, user_metadata: { ...utilizatorCurent.user_metadata, ...data } } } }); });
  await pi.evaluate(() => { comunitate.membru = null; randeazaComunitate(); });
  await apasa(pi, '.ciclu-intro .fisa-scurta-actiune-principala');
  const fara = i.t.comunitate_membri.length;
  await pi.check('#comunitateReguli'); await apasa(pi, '.ciclu-intro .fisa-scurta-actiune-principala');
  ok('comunitate: intrarea doar cu regulile bifate', fara === 0 && i.t.comunitate_membri.length === 1, [fara, i.t.comunitate_membri]);
  i.t.comunitate_membri = []; i.t.blocari_client.push({ client_id: 'c1', user_id: 'u9', fel: 'comunitate' });
  await pi.evaluate(async () => { await incarcaMembruComunitate(); randeazaComunitate(); });
  ok('comunitate: cel scos vede de ce, fără formular', !await vizibil(pi, '#comunitateNume') && /te-a scos/.test(await pi.innerText('#clientaContinut')));

  // Antrenor: scoate un membru și îi permite să revină; anunțul ocolește conversația blocată
  const a = await pregateste();
  a.t.comunitate_membri.push({ ...membru('c1', 'x1', 'Ana'), user_id: 'u1' }, { ...membru('c2', 'x2', 'Porecla'), user_id: 'u1' });
  const pa = await pagina(a, {});
  await pa.evaluate(async () => { deschideMeniuLateral?.(); await deschideComunitateAntrenor(); deschideMembriComunitate(); });
  ok('antrenor: lângă numele afișat se vede clientul', /Porecla\s+Dan Exemplu/.test(await pa.innerText('#fisaScurta')), await pa.innerText('#fisaScurta'));
  await pa.evaluate(() => scoateDinComunitate('c2')); await apasa(pa, '#modalBtnConfirm');
  ok('antrenor: scos, cu interdicția notată', a.t.comunitate_membri.length === 1 && a.t.blocari_client[0]?.fel === 'comunitate', a.t);
  await pa.evaluate(() => deschideMembriComunitate()); await apasa(pa, '#fisaScurta .lista-titlu + .lista-sticla button');
  ok('antrenor: îi permite să revină', !a.t.blocari_client.length);
  a.t.blocari_client.push({ client_id: 'c1', user_id: 'u1', fel: 'mesaje_client' });
  await pa.evaluate(async () => { deschideConversatii(); await incarcaConversatii(); deschideAnuntMesaj(); selectieMesaj = new Set(['c1', 'c2']); document.getElementById('mesajNouText').value = 'anunț'; await trimiteMesajNou(); });
  await pa.waitForTimeout(300);
  ok('antrenor: anunțul ajunge la ceilalți, nu la cel blocat', a.baza.mesaje.map(m => m.client_id).join() === 'c2', a.baza.mesaje);

  // Alerta la un raport nou, la clopoțel: ce s-a raportat și motivul, fără legătură spre alt ecran
  const alerta = await pa.evaluate(() => {
    notificari = [['mesaj', 'hartuire'], ['membru', 'necunoscut']].map(([fel, motiv], i) => ({ id: 'n' + i, tip: 'raport_nou', date: { fel, motiv }, created_at: new Date().toISOString() }));
    randeazaNotificari();
    return [...document.querySelectorAll('#notificariContinut .notificare')].map(e => [e.querySelector('b').textContent, e.querySelector('.notificare-text > span').textContent, e.disabled, !!e.querySelector('.nf-rosu')].join('|'));
  });
  ok('alerta raportului: tipul și motivul', alerta.join() === 'Mesaj raportat|Motiv: hărțuire. Raportul întreg e în Supabase.|true|true,Membru raportat|Motiv: altceva. Raportul întreg e în Supabase.|true|true', alerta);
  ok('fără erori în pagină', !erori.length, erori);
});
