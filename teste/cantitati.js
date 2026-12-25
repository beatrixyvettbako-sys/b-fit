// Greutățile și cantitățile scrise cu virgulă rămân zecimale: câmpul numeric din Chrome sărea virgula („70,5” → 705)
const { bazaDeProba, deschide, ruleaza, contextNou } = require('./comun');
ruleaza('cantități', async ({ b, ok, adresa }) => {
  const erori = [], cx = await contextNou(b, bazaDeProba()), p = await deschide(cx, adresa, {}, erori);
  await p.evaluate(() => {
    window.scrise = [];
    // Baza de probă a paginii: ține minte ce s-ar scrie
    const lant = () => new Proxy(function () {}, { get: (_, k) => k === 'then' ? g => g({ data: { kg: 1 }, error: null }) : ['insert', 'upsert', 'update'].includes(k) ? d => { scrise.push([].concat(d)[0]); return lant(); } : () => lant() });
    supabaseClient.from = lant;
    incarcaDateAdaptive = async () => null; redeseneazaAdaptiv = incarcaProgresFisa = randeazaPlanAlim = recalculeazaTintePlan = salveazaCiornaCheckin = salveazaCiornaInscriere = () => {};
    clientaFisaCurenta = () => DB.clienti[0];
    dateClienta.fisa = { ...DB.clienti[0], user_id: 'u1' };
    utilizatorCurent = utilizatorCurent || { id: 'u1' };
    const d = document.createElement('div');
    d.id = 'proba';
    d.style.cssText = 'position:fixed;inset:0;z-index:999999;background:#fff;overflow:auto';
    document.body.append(d);
  });
  // html: ce desenează câmpul; camp: selectorul; rezultat: ce s-ar salva
  const CAMPURI = [
    ['greutatea de azi', () => htmlAdaptiv({ greutati: [] }, {}, 168, false), '#greutateAzi', () => { salveazaGreutateAzi(document.createElement('button')); return scrise.pop()?.kg; }],
    ['cântărirea la sală', () => { deschideCantarire(); const z = document.getElementById('obiectivFoaieContinut'), h = z.innerHTML; z.innerHTML = ''; return h; }, '#inputGreutateSala', () => { adaugaGreutateSala(); return scrise.pop()?.greutate; }],
    ['greutatea țintă', () => { progresParti = { tinta: null, cantariri: { puncte: [] } }; deschideTintaGreutate(); const z = document.getElementById('obiectivFoaieContinut'), h = z.innerHTML; z.innerHTML = ''; return h; }, '#inputObiectivKg', () => { salveazaObiectiv(); return scrise.pop()?.obiectiv?.kg; }],
    ['check-in', () => { checkinFormular = {}; return htmlCheckinClienta(); }, '#checkinQ_greutate input', () => lipsaCheckin([0])?.id === 'greutate' ? undefined : parseFloat(String(checkinFormular.greutate).replace(',', '.'))],
    ['fișa de înscriere', () => { stareInscriere.r = {}; return htmlIntrebareInscriere({ id: 'greutate', tip: 'numar', min: 30, max: 250, ro: 'x', en: 'x' }); }, '#insc_greutate', () => numarInInterval({ min: 30, max: 250 }, stareInscriere.r.greutate || '') ? Number(stareInscriere.r.greutate) : undefined],
    ['profilul planului', () => { planAlim.gen = { profil: {} }; return htmlProfilCampuri({}, 'schimbaProfilGen'); }, '.antr-pers-campuri label:nth-child(3) input', () => { const x = problemeProfilPlan(planAlim.gen.profil).some(y => y && y[0] === 'greutate'); return x ? undefined : parseFloat(String(planAlim.gen.profil.greutate).replace(',', '.')); }]
  ];
  for (const [nume, html, camp, rezultat] of CAMPURI) {
    const iesit = [];
    for (const scris of ['70,5', '70.5', '70', 'abc', '705']) {
      await p.evaluate(h => { document.getElementById('proba').innerHTML = (0, eval)('(' + h + ')')(); }, html.toString());
      const c = p.locator('#proba ' + camp);
      await c.fill(''); await c.focus(); await p.keyboard.type(scris); await c.blur();
      iesit.push(await p.evaluate(r => (0, eval)('(' + r + ')')() ?? null, rezultat.toString()));
    }
    ok(nume, JSON.stringify(iesit) === '[70.5,70.5,70,null,null]', iesit);
  }

  // Cantitățile: 7,5 g la un aliment, 1,5 bucăți, 37,5 g la verificarea unui produs
  const cantitate = async (html, camp, scris, rezultat) => {
    await p.evaluate(h => { document.getElementById('proba').innerHTML = (0, eval)('(' + h + ')')(); }, html.toString());
    const c = p.locator('#proba ' + camp);
    await c.fill(''); await c.focus(); await p.keyboard.type(scris); await c.blur();
    return p.evaluate(r => (0, eval)('(' + r + ')')(), rezultat.toString());
  };
  const plan = unitate => `() => { const i = { nume: 'Unt', cantitate_g: 100, kcal: 700, proteine: 1, carbo: 1, grasimi: 80${unitate} }; planAlim.plan = { continut: { mese: [{ variante: [{ ingrediente: [i] }] }] } }; return htmlIngrEditorPlan(i, 0, 0, 0, null); }`;
  const grame = () => varPlan(0, 0).ingrediente[0].cantitate_g;
  ok('grame în plan', await cantitate(plan(''), '.plan-alim-grame input', '7,5', grame) === 7.5);
  ok('bucăți în plan', await cantitate(plan(", unitate: { nume: 'buc', g: 60 }"), '.plan-alim-grame input', '1,5', grame) === 90);
  ok('grame la verificarea unui produs', await cantitate(() => { verificare.produs = { nume: 'X', kcal: 100, proteine: 1, carbo: 1, grasimi: 1 }; verificare.alta = true; setTimeout(randeazaCantitateVerificare); return '<div id="verificaCantitate"></div>'; }, '#verificaGrame', '37,5', () => verificare.grame) === 37.5);

  // Ce s-a scris se vede la fel în editor, la client și în PDF; gramele întregi și bucățile rămân ca înainte
  const afisat = await p.evaluate(() => {
    const ing = (g, unitate = null) => ({ nume: 'Unt', aliment: 'Unt', cantitate_g: g, unitate, kcal: 700, proteine: 1, carbo: 1, grasimi: 80 });
    const varianta = { titlu: 'Proba', ingrediente: [ing(7.5), ing(100), ing(90, { nume: 'felii', g: 60 })], preparare: '' };
    const plan = { id: 'x', nume: 'Proba', continut: { profil: {}, tinte: { kcal: 1900, proteine: 120, carbo: 200, grasimi: 60 }, mese: [{ masa: 'pranz', tip: 'pranz', nume: 'Prânz', procent: 100, variante: [varianta] }] } };
    planAlim.plan = plan;
    const camp = i => { const d = document.createElement('div'); d.innerHTML = htmlIngrEditorPlan(varianta.ingrediente[i], 0, 0, i, null); return d.querySelector('input').value; };
    const pdf = JSON.stringify(construiestePdfPlanAlim(plan, 'Ana', '#335c8f', null));
    return { camp: [camp(0), camp(1), camp(2)], text: varianta.ingrediente.map(textCantitatePlan), pdf: ['7,5 g', '100 g', '1,5 felii (90 g)'].map(x => pdf.includes('Unt — ' + x)),
      client: ['7,5 g', '100 g', '1,5 felii (90 g)'].every(x => htmlMasaPlanAlim(plan, plan.continut.mese[0], varianta, '', false).includes('Unt — ' + x)),
      import: parseazaPlanAlimText('PRÂNZ\nVarianta 1: Proba\n- 7,5 g Unt\n- 100 g Orez').continut?.mese?.[0]?.variante?.[0]?.ingrediente?.map(i => i.cant?.grame ?? i.cantitate_g) };
  });
  ok('7,5 g se vede 7,5 în editor, la client și în PDF', JSON.stringify(afisat) === JSON.stringify({ camp: ['7,5', '100', '1,5'], text: ['7,5 g', '100 g', '1,5 felii (90 g)'], pdf: [true, true, true], client: true, import: [7.5, 100] }), afisat);

  const ramase = await p.evaluate(() => fetch('app.js').then(r => r.text()).then(t => (t.match(/type="number" inputmode="decimal"/g) || []).length));
  ok('niciun câmp zecimal de tip number', ramase === 0, ramase);
  ok('fără erori în pagină', !erori.length, erori);
});
