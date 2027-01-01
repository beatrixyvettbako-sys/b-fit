// Planul de antrenament: clientul cu cont îl deschide și bifează o serie (ajunge în bază, și fără internet), iar linkul se deschide fără cont
const { deschide, ruleaza, contextNou } = require('./comun');
const serii = () => [{ kg: '20', rep: '10' }, { kg: '20', rep: '10' }];
const ex = exercitiu => ({ exercitiu, serii_repetari: '2x10', greutate_kg: '', seturi_finalizate: '', status: '', serii: serii() });
const PLAN = { id: '00000000-0000-4000-8000-000000000001', user_id: 'u9', client_id: 'c1', clienta: 'Ana Exemplu', titlu: 'Plan de probă', subtitlu: '', updated_at: '2026-12-01T10:00:00Z',
  continut_json: { sectiuni_inceput: [], sectiuni_final: [], sesiuni: [{ titlu: 'Picioare', exercitii: [ex('Genuflexiuni'), ex('Fandări')] }, { titlu: 'Spate', exercitii: [ex('Ramat')] }] } };

function bazaPlanuri() {
  const antete = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  const b = { mod: 'ok', progres: [], cerute: [] };
  b.raspunde = async r => {
    const q = r.request(), ce = new URL(q.url()).pathname.split('/').pop();
    if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: antete });
    if (b.mod === 'picat') return r.abort('internetdisconnected');
    const json = x => r.fulfill({ status: 200, headers: antete, contentType: 'application/json', body: JSON.stringify(x) });
    if (ce === 'salveaza_progres_plan') { b.progres.push(q.postDataJSON()); return json(true); }
    if (ce === 'citeste_plan_share') {
      const id = q.postDataJSON().p_id, gasit = id === PLAN.id ? PLAN : null;
      b.cerute.push(id);
      if (!/vnd\.pgrst\.object/.test(q.headers().accept || '')) return json(gasit ? [gasit] : []);
      return gasit ? json(gasit) : r.fulfill({ status: 406, headers: antete, contentType: 'application/json', body: JSON.stringify({ code: 'PGRST116', details: 'The result contains 0 rows', message: 'x' }) });
    }
    return json([]);
  };
  return b;
}

ruleaza('planuri', async ({ b, ok, adresa }) => {
  await Promise.all(['ro', 'en'].map(async limba => {
    const ce = nume => `${limba}: ${nume}`, erori = [], baza = bazaPlanuri(), cx = await contextNou(b, baza);
    const p = await deschide(cx, adresa, { rol: 'clienta', limba }, erori);
    const text = () => p.locator('#clientaContinut').innerText();
    const panaLa = async da => { for (let i = 0; i < 80 && !(await da()); i++) await p.waitForTimeout(100); };
    await p.evaluate(plan => { dateClienta.planuri = [plan]; clientaTab('acasa'); deschidePlanClienta(0); }, PLAN);
    ok(ce('clientul deschide planul: titlul și zilele'), /Plan de probă/.test(await text()) && /Picioare/.test(await text()) && /Spate/.test(await text()), await text());
    await p.evaluate(() => deschideZiClienta(0));
    ok(ce('ziua arată exercițiile ei'), /Genuflexiuni/.test(await text()) && /Fandări/.test(await text()) && !/Ramat/.test(await text()), await text());

    const bife = () => p.locator('#clientaContinut .serie-bifa[aria-pressed="true"]').count();
    const facute = x => x ? x.p_progres.filter(e => (e.serii || []).some(s => s.gata)).map(e => `${e.s}/${e.ex}/${e.serii.filter(s => s.gata).length}`).join() : '';
    await p.locator('#clientaContinut .serie-bifa').first().click(); await panaLa(() => baza.progres.length);
    ok(ce('seria bifată ajunge în bază, la exercițiul ei'), await bife() === 1 && facute(baza.progres.at(-1)) === '0/Genuflexiuni/1' && baza.progres.at(-1).p_id === PLAN.id, [await bife(), facute(baza.progres.at(-1))]);

    const netrimis = () => p.evaluate(() => Object.keys(progresNetrimis()).length), inainte = baza.progres.length;
    baza.mod = 'picat'; await p.locator('#clientaContinut .serie-bifa').nth(1).click(); await panaLa(netrimis);
    ok(ce('fără internet: seria rămâne pe telefon'), await bife() === 2 && await netrimis() === 1 && baza.progres.length === inainte, [await bife(), await netrimis()]);
    baza.mod = 'ok'; await p.evaluate(() => trimiteProgresNetrimis());
    ok(ce('la revenirea internetului se trimite'), await netrimis() === 0 && facute(baza.progres.at(-1)) === '0/Genuflexiuni/2', [await netrimis(), facute(baza.progres.at(-1))]);
    ok(ce('fără erori în pagină'), !erori.length, erori);

    // Linkul trimis de antrenor, fără cont
    const link = async id => {
      const f = await cx.newPage(); f.on('pageerror', e => erori.push(e.message));
      await f.goto(`${adresa}/index.html?plan=${id}`);
      const doc = f.locator('#planDocumentContainer');
      for (let i = 0; i < 80 && !(await doc.innerText()).trim(); i++) await f.waitForTimeout(100);
      return { text: await doc.innerText(), login: await f.locator('#authScreenOverlay').isVisible(), bife: await f.locator('.serie-bifa').count() };
    };
    const bun = await link(PLAN.id), gresit = await link('00000000-0000-4000-8000-000000000009');
    ok(ce('linkul deschide planul fără cont, doar de citit'), /Plan de probă/.test(bun.text) && /Picioare/.test(bun.text) && !bun.login && !bun.bife, bun);
    ok(ce('linkul greșit spune că planul nu există'), (limba === 'ro' ? /nu a fost găsit/ : /was not found/).test(gresit.text) && !/Picioare/.test(gresit.text), gresit);
    ok(ce('linkul, fără erori în pagină'), !erori.length, erori);
  }));
});
