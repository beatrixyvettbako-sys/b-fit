// Sumele adunate corect și abonamentele de pornire: conturile vechi rămân cum erau, cele noi primesc tipuri fără prețuri
const { bazaDeProba, deschide, ruleaza, contextNou } = require('./comun');
ruleaza('plăți', async ({ b, ok, adresa }) => {
  const erori = [], cx = await contextNou(b, bazaDeProba());
  let p = await deschide(cx, adresa, {}, erori);
  const sume = await p.evaluate(() => ['70.50', '70.5', '400', '400 RON', '1.250,50 RON', '1.250', '1.250.000', '70,50', '1,250.50', '1,250', "1'250.50", '28 000 HUF', '-', '', '0'].map(valoareSuma));
  ok('suma citită ca număr', JSON.stringify(sume) === JSON.stringify([70.5, 70.5, 400, 400, 1250.5, 1250, 1250000, 70.5, 1250.5, 1250, 1250.5, 28000, 0, 0, 0]), sume);
  const vechi = await p.evaluate(() => setariStudio.abonamente.map(a => [a.nume, a.pret, a.sedinte]));
  ok('cont vechi: aceeași listă, cu prețurile ei', vechi.length === 8 && vechi[0][1] === 450 && vechi.some(a => a[0] === '18 trainers (12)' && a[2] === 12), vechi);
  await p.close();

  p = await deschide(cx, adresa, { cont: 'u2', creat: '2027-01-10T10:00:00Z' }, erori);
  const noi = await p.evaluate(() => setariStudio.abonamente.map(a => [a.nume, a.pret]));
  ok('cont nou: tipuri generice, fără prețuri', noi.length === 6 && noi.every(a => a[1] === (/Gratuita/.test(a[0]) ? 0 : null)) && !noi.some(a => /1:1|trainers/.test(a[0])), noi);
  ok('ședințele rămân cele din nume', await p.evaluate(() => [8, 10, 12, 16].every(n => getNrSedinteAbonamentLocal(n + ' sedinte') === n)));
  const plata = await p.evaluate(async () => {
    document.getElementById('navBtnIncasari').click();
    deschideIncasareNoua();
    await new Promise(r => setTimeout(r, 500));
    const alege = v => { const s = document.getElementById('incasareTip'); s.value = v; s.dispatchEvent(new Event('change')); autoSelecteazaSuma(); };
    alege('8 sedinte');
    const camp = document.getElementById('incasareSumaCustom'), o = { deschis: camp.style.display === 'block', gol: getSumaSelectata() === '' };
    camp.value = '70.50';
    o.scrisa = getSumaSelectata();
    alege('Sedinta Gratuita');
    o.gratuita = getSumaSelectata();
    o.nul = /null/.test(document.getElementById('cardInregistrareIncasare').innerText + rezumatAbonament(setariStudio.abonamente[0]));
    return o;
  });
  ok('plata la un tip fără preț: suma se scrie de mână', plata.deschis && plata.gol && plata.scrisa === '70.50' && plata.gratuita === '0' && !plata.nul, plata);
  await p.close();

  // Același telefon, pe rând: contul nou a lăsat lista lui, contul vechi revine la a sa; o listă modificată nu se atinge
  const lista = () => p.evaluate(() => [setariStudio.abonamente.length, setariStudio.abonamente[0].pret].join());
  p = await deschide(cx, adresa, {}, erori);
  const revenita = await lista();
  await p.evaluate(() => seteazaSetariStudio({ abonamente: [{ nume: 'Al meu', pret: 99, sedinte: 5, zile: 20, fel: 'abonament' }] }, true));
  await p.close();
  p = await deschide(cx, adresa, { cont: 'u2', creat: '2027-01-10T10:00:00Z' }, erori);
  const modificata = await lista();
  ok('două conturi pe același telefon', revenita === '8,450' && modificata === '1,99', [revenita, modificata]);
  ok('fără erori în pagină', !erori.length, erori);
});
