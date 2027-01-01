// Conectarea când rețeaua cade cât se citește rolul: clientul nu ajunge niciodată pe ecranul antrenorului.
// POZE=<folder> păstrează și capturi ale mesajului de pe login
const { ruleaza, contextNou } = require('./comun');
const antete = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
const USER = { id: 'u9', aud: 'authenticated', email: 'proba@example.com', created_at: '2026-01-01T00:00:00Z', user_metadata: {}, app_metadata: {}, identities: [] };

// `profil`: rolul din tabel; `legat`: contul tocmai s-a legat de o fișă; `pica`: câte cereri de rol eșuează (pe adresa `unde`)
function baza({ profil = null, legat = false, pica = 0, unde = 'profiles', user = USER }) {
  const b = { pica, cereri: 0, reinnoiri: 0 };
  const json = (r, corp) => r.fulfill({ status: 200, headers: antete, contentType: 'application/json', body: JSON.stringify(corp) });
  b.raspunde = r => {
    const q = r.request(), cale = new URL(q.url()).pathname;
    if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: antete });
    if (cale.endsWith('/token')) b.reinnoiri++;
    if (b.picat) return r.abort('internetdisconnected');
    if (cale.endsWith('/token') && b.respins) return r.fulfill({ status: 400, headers: antete, contentType: 'application/json', body: '{"code":"refresh_token_not_found","error_code":"refresh_token_not_found","msg":"x"}' });
    if (cale.endsWith('/token')) return json(r, { access_token: 'x.e30.x', refresh_token: 'r', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, user });
    if (cale.endsWith('/signup') || cale.endsWith('/resend')) { (b.emailuri ||= []).push(cale.split('/').pop()); return json(r, { ...user, identities: [{ id: 'i' }] }); }
    if (cale.endsWith('/verify')) { b.verificat = q.postDataJSON(); return json(r, { access_token: 'x.e30.x', refresh_token: 'r', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, user }); }
    if (cale.endsWith('/user')) { if (q.method() === 'PUT') Object.assign(user.user_metadata, q.postDataJSON().data); return json(r, user); }
    if (cale.endsWith(unde)) { b.cereri++; if (b.pica-- > 0) return r.abort('internetdisconnected'); }
    if (cale.endsWith('/profiles')) return json(r, profil ? [{ rol: profil }] : []);
    if (cale.endsWith('/leaga_cont_clienta')) return json(r, legat);
    if (cale.endsWith('/stare_cerere_inscriere')) return json(r, null);
    return json(r, []);
  };
  return b;
}

const stare = p => p.evaluate(() => {
  const e = id => { const x = document.getElementById(id); return !!x && x.offsetHeight > 0 && !x.classList.contains('auth-hidden'); };
  const m = document.getElementById('authStatusFeedback');
  return { client: e('clientaScreen'), login: e('authScreenOverlay'), antrenor: !e('authScreenOverlay') && !e('clientaScreen') && !document.documentElement.classList.contains('app-pornire'),
    mesaj: m.offsetHeight > 0 && !!m.querySelector('button'), rol: (localStorage.getItem('BFIT_ROL') || '').split(':')[1] || '', lat: document.documentElement.scrollWidth > innerWidth };
});
const asteapta = async (p, k, ms = 12000) => { const t = Date.now(); let s; do { s = await stare(p); if (s[k]) break; await p.waitForTimeout(100); } while (Date.now() - t < ms); return s; };

ruleaza('conectare', async ({ b, ok, adresa, motor }) => {
  const deschide = async (date, { salvat, tema = 'light', limba = 'ro', noutati = '99999' } = {}) => {
    const server = baza(date), c = await contextNou(b, server, { width: 360, height: 780 }), erori = [];
    await c.addInitScript(([rol, tema, limba, noutati]) => {
      localStorage.setItem('beatrix_theme', tema); localStorage.setItem('beatrix_lang', limba); if (noutati) localStorage.setItem('BFIT_NOUTATI_VAZUT', noutati);
      if (rol) localStorage.setItem('BFIT_ROL', 'u9:' + rol);
    }, [salvat, tema, limba, noutati]);
    const p = await c.newPage();
    // WebKit raportează uneori și cererea tăiată de test ca eroare în pagină
    p.on('pageerror', e => /due to access control checks/.test(e.message) || erori.push(e.message));
    await p.goto(adresa + '/index.html');
    await asteapta(p, 'login');
    return { p, server, erori };
  };
  const intra = p => p.evaluate(() => { authEmail.value = 'proba@example.com'; authPassword.value = 'parola-de-proba'; authSubmitBtn.click(); });
  // Antrenor nou: întâi termenii, apoi rolul (doar la contul Google), apoi „Cum lucrezi?”, o singură dată și fără „Ce e nou” peste ea
  const contNou = async (nume, date) => {
    const user = { ...USER, created_at: new Date().toISOString(), user_metadata: { ...date } };
    const { p, erori } = await deschide({ user }, { noutati: '' });
    const vad = () => p.evaluate(() => ({ termeni: !!document.getElementById('termeniScreen'), rol: customModalBackdrop.classList.contains('deschis'), cum: !!document.querySelector('.cum-lucrezi'), noutati: modalNoutatiBackdrop.style.display === 'flex' }));
    await intra(p);
    await p.waitForSelector('#termeniScreen');
    await p.waitForTimeout(600);
    const laTermeni = await vad();
    await p.evaluate(() => { termeniAccept.checked = termeniExpres.checked = true; });
    await p.click('#termeniScreen .auth-submit');
    await p.waitForTimeout(500);
    const intreabaRolul = (await vad()).rol;
    if (intreabaRolul) await p.click('#modalBtnConfirm');
    await p.waitForSelector('.cum-lucrezi');
    await p.waitForTimeout(1500);
    const dupa = await vad();
    await p.click('.cum-lucrezi .incasare-salveaza');
    await p.waitForTimeout(500);
    await p.evaluate(() => confirmaRolContNou());
    const iar = await vad();
    ok(`cont nou (${nume}): termenii, apoi „Cum lucrezi?”, o singură dată`, !laTermeni.rol && !laTermeni.cum && intreabaRolul === !date.rol_ales && dupa.cum && !dupa.noutati && !iar.cum && !iar.rol && user.user_metadata.cum_lucrezi && !erori.length, { laTermeni, intreabaRolul, dupa, iar, erori });
  };
  const scenarii = [
    () => contNou('email', { rol_ales: 'antrenor' }),
    () => contNou('Google', {}),
    // Cont nou cu email și parolă: codul din emailul de confirmare are unde fi scris
    async () => {
      const user = { ...USER, created_at: new Date().toISOString(), user_metadata: { rol_ales: 'antrenor' } };
      const { p, server, erori } = await deschide({ user });
      await p.evaluate(() => { obtineTokenCaptcha = async () => 'x'; tipModAuth = 'signup'; authEmail.value = 'proba@example.com'; authPassword.value = 'parola-de-proba'; authSubmitBtn.click(); });
      await p.waitForSelector('#authCod', { state: 'visible' });
      const lat = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      if (process.env.POZE) await p.screenshot({ path: `${process.env.POZE}/inscriere-${motor}.png`, fullPage: true });
      await p.evaluate(() => { codEmailTrimisLa = 0; return trimiteMagicLink(); });
      await p.fill('#authCod', '12345678');
      await p.waitForSelector('#termeniScreen');
      ok('înscriere cu email: codul se scrie în aplicație și intră', !lat && server.emailuri.join() === 'signup,resend' && server.verificat.token === '12345678' && (await stare(p)).antrenor && !erori.length, { lat, emailuri: server.emailuri, verificat: server.verificat, erori });
    },
    async () => { const { p, erori } = await deschide({ profil: 'clienta' }); await intra(p); const s = await asteapta(p, 'client'); ok('client, rețea bună', s.client && s.rol === 'clienta' && !erori.length, { s, erori }); },
    async () => { const { p, erori } = await deschide({ profil: 'antrenor' }); await intra(p); const s = await asteapta(p, 'antrenor'); ok('antrenor, rețea bună', s.antrenor && s.rol === 'antrenor' && !erori.length, { s, erori }); },
    async () => { const { p } = await deschide({ profil: 'clienta', pica: 1 }); await intra(p); const s = await asteapta(p, 'client'); ok('o cerere pierdută: intră singur', s.client, s); },
    async () => { const { p } = await deschide({ legat: true, pica: 1, unde: 'leaga_cont_clienta' }); await intra(p); const s = await asteapta(p, 'client'); ok('client invitat, legarea pierdută: intră ca client', s.client && s.rol === 'clienta', s); },
    async () => {
      const { p, server, erori } = await deschide({ profil: 'clienta', pica: 1e6 }, { tema: 'dark' });
      await intra(p);
      await p.waitForTimeout(300);
      // Al doilea semnal de conectare, cum trimite Supabase la întoarcerea în aplicație
      await p.evaluate(() => supabaseClient.auth._notifyAllSubscribers('SIGNED_IN', { user: utilizatorCurent }));
      const inainte = await stare(p), s = await asteapta(p, 'mesaj');
      ok('fără internet: rămâne pe login, cu Reîncearcă', inainte.login && s.mesaj && s.login && !s.rol && !s.lat, { inainte, s });
      if (process.env.POZE) await p.screenshot({ path: `${process.env.POZE}/conectare-${motor}-dark.png` });
      await p.click('#authStatusFeedback button');
      await p.waitForTimeout(300);
      const iar = await asteapta(p, 'mesaj');
      server.pica = 0;
      await p.click('#authStatusFeedback button');
      const f = await asteapta(p, 'client');
      ok('Reîncearcă: întâi iar mesajul, apoi intră', iar.mesaj && f.client && !f.login && !erori.length, { iar, f, erori });
    },
    async () => {
      const { p, server } = await deschide({ profil: 'clienta' }, { limba: 'en' });
      await intra(p);
      await asteapta(p, 'client');
      await p.evaluate(() => localStorage.removeItem('BFIT_ROL'));
      server.pica = 1e6;
      await p.reload();
      const s = await asteapta(p, 'mesaj');
      if (process.env.POZE) { await p.waitForTimeout(700); await p.screenshot({ path: `${process.env.POZE}/conectare-${motor}-light.png` }); }
      server.pica = 0;
      await p.evaluate(() => window.dispatchEvent(new Event('online')));
      const f = await asteapta(p, 'client');
      ok('redeschisă fără internet și fără rol salvat: mesaj, apoi intră singură', s.mesaj && f.client && !f.login, { s, f });
    },
    async () => {
      const { p, server } = await deschide({ profil: 'clienta' }, { salvat: 'clienta' });
      await intra(p);
      await asteapta(p, 'client');
      server.pica = 1e6;
      await p.reload();
      const s = await asteapta(p, 'client');
      ok('rol salvat, fără internet: se deschide direct', s.client && !s.mesaj, s);
    },
    // Redeschisă după mai mult de o oră: sesiunea de pe telefon a expirat și nu se poate reînnoi fără internet
    async () => {
      const { p, server, erori } = await deschide({ profil: 'antrenor' }, { salvat: 'antrenor' });
      await intra(p);
      await asteapta(p, 'antrenor');
      const expira = () => p.evaluate(() => { const k = supabaseClient.auth.storageKey, x = JSON.parse(localStorage.getItem(k)); x.expires_at = Math.floor(Date.now() / 1000) - 7200; localStorage.setItem(k, JSON.stringify(x)); });
      await expira();
      server.picat = true;
      await p.reload();
      const s = await asteapta(p, 'antrenor');
      await p.waitForTimeout(1500);
      const ramas = await stare(p);
      ok('sesiune expirată, fără internet: aplicația se deschide', s.antrenor && ramas.antrenor && !erori.length, { s, ramas, erori });
      server.picat = false;
      const inainte = server.reinnoiri;
      const are = await p.evaluate(async () => { for (let i = 0; i < 60; i++) { if (await areSesiuneValida()) return true; await new Promise(r => setTimeout(r, 500)); } });
      ok('revine internetul: sesiunea se reînnoiește singură', are && server.reinnoiri > inainte && (await stare(p)).antrenor, are);
      await expira();
      server.respins = true;
      await p.reload();
      const f = await asteapta(p, 'login');
      ok('sesiune închisă de pe alt dispozitiv: cere conectarea', f.login && !f.antrenor, f);
    }
  ];
  await Promise.all(scenarii.map(f => f()));
});
