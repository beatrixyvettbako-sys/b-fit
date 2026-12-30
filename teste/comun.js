// Pentru testele din folder: servește aplicația local și răspunde în locul Supabase și al Worker-ului (fără date reale, fără internet).
// Motorul: „chromium” (implicit) sau „webkit”. RADACINA=<folder> testează altă copie a aplicației
const http = require('http'), fs = require('fs'), path = require('path');
const playwright = require('playwright');
const ACASA = path.join(__dirname, '..');
const RADACINA = process.env.RADACINA || ACASA;
const TIPURI = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const citeste = f => fs.readFileSync(fs.existsSync(path.join(RADACINA, f)) ? path.join(RADACINA, f) : path.join(ACASA, f));

function serveste() {
  return new Promise(gata => {
    const s = http.createServer((q, r) => {
      const f = path.normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/^[\\/]+/, '') || 'index.html';
      try { const corp = citeste(f); r.writeHead(200, { 'Content-Type': (TIPURI[path.extname(f)] || 'application/octet-stream') + '; charset=utf-8' }); r.end(corp); } catch (e) { r.writeHead(404); r.end(); }
    }).listen(0, '127.0.0.1', () => gata(s));
  });
}

// Baza de probă: tabelul mesaje cu cheia unică (client_id, cheie); restul tabelelor, goale. `mod` spune ce pățește rețeaua
function bazaDeProba() {
  const b = { mod: 'ok', mesaje: [], urcari: [], scrieri: 0 };
  const antete = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  const json = (r, status, corp) => r.fulfill({ status, headers: antete, contentType: 'application/json', body: JSON.stringify(corp) });
  let id = 1;
  b.raspunde = async r => {
    const q = r.request(), u = new URL(q.url());
    if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: antete });
    if (b.mod === 'picat') return r.abort('internetdisconnected');
    if (u.pathname.endsWith('/chat-poza')) {
      if (q.method() !== 'PUT') return json(r, 200, {});
      const p = u.searchParams.get('p');
      if (b.mesaje.some(m => JSON.stringify(m.context || {}).includes(p))) return json(r, 403, {});
      b.urcari.push(p);
      if (b.mod === 'cadeDupaFisier') b.mod = 'picat';
      return json(r, 200, { ok: true });
    }
    if (!u.pathname.endsWith('/rest/v1/mesaje')) return json(r, 200, []);
    if (q.method() !== 'POST') {
      const egal = c => !u.searchParams.get(c) || (m => 'eq.' + m[c] === u.searchParams.get(c));
      const filtre = ['client_id', 'cheie'].map(egal).filter(f => f !== true);
      return json(r, 200, b.mesaje.filter(m => filtre.every(f => f(m))).reverse());
    }
    b.scrieri++;
    if (b.mod === 'agatat') return; // fără niciun răspuns
    if (b.mod === '500') return json(r, 500, { message: 'x' });
    if (b.mod === 'lent') await new Promise(z => setTimeout(z, 300));
    const randuri = [].concat(q.postDataJSON()), noi = [];
    if (randuri.some(m => m.text === 'interzis')) return json(r, 403, { code: '42501', message: 'rls' });
    for (const m of randuri) if (!b.mesaje.some(x => x.client_id === m.client_id && x.cheie === m.cheie)) {
      noi.push({ id: id++, citit: false, tip: 'text', context: null, created_at: new Date().toISOString(), ...m });
      b.mesaje.push(noi[noi.length - 1]);
    }
    if (b.mod === 'raspunsPierdut') { b.mod = 'ok'; return r.abort('connectionreset'); }
    json(r, 201, noi);
  };
  return b;
}

// Pagina deschisă, trecută de conectare, cu doi clienți inventați
async function deschide(context, adresa, { rol = 'antrenor', cont = 'u1', limba = 'ro', tema = 'light', creat = '2026-01-01', reguli = '2026-01-01' } = {}, erori = []) {
  const p = await context.newPage();
  p.on('pageerror', e => erori.push(e.message));
  await p.addInitScript(([l, t]) => { localStorage.setItem('beatrix_lang', l); localStorage.setItem('beatrix_theme', t); localStorage.setItem('BFIT_NOUTATI_VAZUT', '99999'); }, [limba, tema]);
  await p.goto(adresa + '/index.html');
  await p.waitForTimeout(800);
  await p.evaluate(([rol, cont, creat, reguli]) => {
    document.documentElement.classList.remove('app-pornire');
    document.body.classList.remove('no-scroll');
    document.querySelectorAll('body > [id^=auth]').forEach(e => e.classList.add('auth-hidden'));
    document.querySelector('.invitatie-instalare')?.remove();
    supabaseClient.auth.getSession = async () => ({ data: { session: { access_token: 'x', user: { id: cont } } } });
    supabaseClient.auth.signOut = async () => ({});
    dezaboneazaPush = async () => {};
    clientAreNotificari = async () => true;
    const zi = z => formateazaDataRoLocal(new Date(Date.now() + z * 864e5));
    DB.clienti = [['c1', 'Ana Exemplu'], ['c2', 'Dan Exemplu']].map(([id, nume], i) => ({ id, row: i + 1, nume, contConectat: true, tipAbonament: '8 sedinte', incluse: 8, efectuate: 2, ramase: 6, dataStart: zi(-10), dataExpirare: zi(20), status: 'Activ' }));
    DB.incasari = [{ row: 1, data: zi(0), clienta: 'Ana Exemplu', client_id: 'c1', suma: '70.50', metoda: 'Cash', tip: '8 sedinte', luna: '' }];
    rolUtilizator = rol;
    if (rol === 'clienta') {
      document.documentElement.setAttribute('data-rol', 'clienta');
      dateClienta.fisa = { ...DB.clienti[0], user_id: 'u9', auth_user_id: cont };
      document.getElementById('clientaScreen').classList.remove('auth-hidden');
      document.getElementById('clientaNav').style.display = 'flex';
    }
    actualizeazaDateProfilUI({ id: cont, email: 'proba@example.com', created_at: creat, user_metadata: { full_name: 'Proba', reguli_acceptate: reguli } });
  }, [rol, cont, creat, reguli]);
  await p.waitForTimeout(400);
  return p;
}

// Rulează un test: fiecare `ok(nume, condiție, detalii)` apare în listă; la prima greșeală ieșirea e 1
async function ruleaza(nume, test) {
  const motor = process.argv[2] || 'chromium', server = await serveste();
  const b = await playwright[motor].launch(motor === 'chromium' && process.env.CANAL ? { channel: process.env.CANAL } : {});
  let gresite = 0;
  // ::error:: arată greșeala și în rezumatul rulării de pe GitHub
  const ok = (ce, bine, detalii) => { if (!bine) gresite++; if (!bine && process.env.GITHUB_ACTIONS) console.log(`::error title=${nume} (${motor})::${ce} → ${JSON.stringify(detalii)}`); console.log(`${bine ? 'ok    ' : 'GREȘIT'} ${ce}${bine ? '' : ' → ' + JSON.stringify(detalii)}`); };
  try { await test({ b, ok, adresa: `http://127.0.0.1:${server.address().port}`, motor }); } catch (e) { ok(nume + ' a mers până la capăt', false, e.message.slice(0, 400)); }
  await b.close();
  server.close();
  console.log(`${nume} (${motor}): ${gresite ? gresite + ' greșite' : 'totul bine'}`);
  process.exit(gresite ? 1 : 0);
}

const contextNou = async (b, baza, ecran = { width: 390, height: 844 }) => {
  const c = await b.newContext({ viewport: ecran, serviceWorkers: 'block', reducedMotion: 'reduce' });
  await c.route(/supabase\.co|workers\.dev/, baza.raspunde);
  return c;
};

module.exports = { ACASA, RADACINA, citeste, bazaDeProba, deschide, ruleaza, contextNou };
