// Acceptarea termenilor după conectare: apare o dată, cere ambele bife, se salvează în cont și nu revine; paginile legale au ancorele cerute.
// POZE=<folder> păstrează și capturi
const { ruleaza, contextNou, bazaDeProba, deschide, citeste } = require('./comun');

ruleaza('termeni', async ({ b, ok, adresa, motor }) => {
  const termeni = String(citeste('termeni.html')), politica = String(citeste('confidentialitate.html')), app = String(citeste('app.js'));
  const versiune = app.match(/TERMENI_VERSIUNE = '(.+?)'/)[1], [a, l, z] = versiune.split('-').map(Number);
  const luni = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
  ok('versiunea din aplicație e data din pagină', termeni.includes(`Ultima actualizare: ${z} ${luni[l - 1]} ${a}`), versiune);
  const id = s => [...s.matchAll(/ id="([^"]+)"/g)].map(m => m[1]), idT = id(termeni), idP = id(politica);
  const rupte = [termeni, politica].flatMap((s, i) => [...s.matchAll(/href="(termeni\.html|confidentialitate\.html)?#([^"]+)"/g)]
    .filter(m => !((m[1] ? m[1][0] === 't' : i === 0) ? idT : idP).includes(m[2])).map(m => m[0]));
  ok('linkurile din paginile legale duc undeva', !rupte.length, rupte);

  for (const [rol, limba, tema, latime] of [['antrenor', 'ro', 'light', 360], ['antrenor', 'en', 'dark', 390], ['clienta', 'ro', 'dark', 360], ['clienta', 'en', 'light', 448], ['antrenor', 'ro', 'light', 1280]]) {
    const erori = [], c = await contextNou(b, bazaDeProba(), { width: latime, height: 740 }), p = await deschide(c, adresa, { rol, limba, tema }, erori);
    const nume = `${rol} ${limba} ${latime}`;
    await p.evaluate(() => {
      window.cont = { ...utilizatorCurent };
      supabaseClient.auth.getUser = async () => ({ data: { user: window.cont } });
      supabaseClient.auth.updateUser = async ({ data }) => ({ data: { user: window.cont = { ...window.cont, user_metadata: { ...window.cont.user_metadata, ...data } } } });
      return cereTermenii();
    });
    await p.waitForTimeout(350);
    const s = await p.evaluate(() => {
      const e = document.getElementById('termeniScreen'), bt = e && [...e.querySelectorAll('button')];
      return { apare: !!e, lat: document.documentElement.scrollWidth > innerWidth || (e && e.scrollWidth > e.clientWidth), rupt: bt && bt.some(x => x.scrollWidth > x.clientWidth + 1),
        sus: !!e && e.contains(document.elementFromPoint(innerWidth / 2, innerHeight / 2)), ancore: e ? [...e.querySelectorAll('a')].map(x => x.getAttribute('href')) : [], inapoi: pasInapoiTelefon() === null };
    });
    ok(`${nume}: ecranul apare peste tot, fără tăieturi`, s.apare && s.sus && !s.lat && !s.rupt && s.inapoi, s);
    const lipsa = s.ancore.filter(h => h.includes('#') && !(h[0] === 't' ? idT : idP).includes(h.split('#')[1]));
    ok(`${nume}: linkurile spre puncte există`, s.ancore.length === (rol === 'antrenor' ? 8 : 6) && !lipsa.length, { lipsa, ancore: s.ancore });
    if (process.env.POZE) await p.screenshot({ path: `${process.env.POZE}/termeni-${motor}-${rol}-${limba}-${latime}.png` });
    await p.check('#termeniAccept');
    await p.click('#termeniScreen .auth-submit');
    ok(`${nume}: o singură bifă nu ajunge`, await p.evaluate(() => !!document.getElementById('termeniScreen') && !window.cont.user_metadata.termeni));
    await p.check('#termeniExpres');
    await p.click('#termeniScreen .auth-submit');
    await p.waitForTimeout(200);
    const dupa = await p.evaluate(async () => { await cereTermenii(); return { inchis: !document.getElementById('termeniScreen'), salvat: window.cont.user_metadata.termeni }; });
    ok(`${nume}: se salvează și nu mai apare`, dupa.inchis && dupa.salvat.v === versiune && !!dupa.salvat.la && !erori.length, { dupa, erori });
    await p.evaluate(() => { utilizatorCurent = { ...utilizatorCurent, user_metadata: {} }; supabaseClient.auth.getUser = async () => ({ error: { message: 'retea' } }); return cereTermenii(); });
    ok(`${nume}: fără internet nu blochează`, await p.evaluate(() => !document.getElementById('termeniScreen')));
    await c.close();
  }
  for (const pagina of ['termeni', 'confidentialitate']) for (const latime of [360, 390, 448, 1280]) {
    const p = await b.newPage({ viewport: { width: latime, height: 800 } });
    await p.goto(`${adresa}/${pagina}.html`);
    ok(`${pagina}.html ${latime}: fără derulare laterală`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if (process.env.POZE && latime === 360) await p.screenshot({ path: `${process.env.POZE}/${pagina}-${motor}.png` });
    await p.close();
  }
});
