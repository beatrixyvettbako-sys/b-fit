// Ecranele principale, ca antrenor și client, pe 360 / 390 / 448 / desktop, ambele teme: se deschid fără erori și fără derulare laterală
const { bazaDeProba, deschide, ruleaza, contextNou } = require('./comun');
const LATIMI = [360, 390, 448, 1280];
const ECRANE = {
  antrenor: { Orar: "document.getElementById('navBtnOrar').click()", Confirmari: "document.getElementById('navBtnProg').click()", Clienti: "document.getElementById('navBtnFisa').click()", Incasari: "document.getElementById('navBtnIncasari').click()", Mesaje: 'deschideConversatii()' },
  clienta: { Acasa: "clientaTab('acasa')", Programari: "clientaTab('orar')", Nutritie: "clientaTab('nutritie')", Progres: "clientaTab('fisa')" }
};
ruleaza('ecrane', async ({ b, ok, adresa }) => {
  await Promise.all(Object.keys(ECRANE).map(async rol => {
    for (const tema of ['light', 'dark']) {
      const erori = [], p = await deschide(await contextNou(b, bazaDeProba()), adresa, { rol, tema, limba: tema === 'dark' ? 'en' : 'ro' }, erori);
      for (const [nume, cod] of Object.entries(ECRANE[rol])) {
        await p.evaluate(cod);
        await p.waitForTimeout(500);
        const late = [];
        let elemente = 0;
        for (const width of LATIMI) {
          await p.setViewportSize({ width, height: 844 });
          await p.waitForTimeout(150);
          const m = await p.evaluate(() => ({ lat: [document.documentElement, ...document.querySelectorAll('.clienta-app')].some(e => (e === document.documentElement || e.offsetWidth) && e.scrollWidth - e.clientWidth > 1), n: [...document.querySelectorAll('button')].filter(e => e.offsetWidth).length }));
          if (m.lat) late.push(width);
          elemente = m.n;
        }
        ok(`${rol} · ${nume} · ${tema}`, !late.length && elemente > 3 && !erori.length, { late, elemente, erori });
      }
      await p.close();
    }
  }));
});
