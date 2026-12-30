// Ferestrele de jos: mânerul și titlul rămân sus la derulare, iar de acolo fereastra se trage și se închide oricând.
// POZE=<folder> salvează și capturi
const { bazaDeProba, deschide, ruleaza, contextNou } = require('./comun');
ruleaza('ferestre', async ({ b, ok, adresa }) => {
  await Promise.all([[360, 'light'], [390, 'dark'], [448, 'light'], [1280, 'dark']].map(async ([width, tema]) => {
    const erori = [], p = await deschide(await contextNou(b, bazaDeProba(), { width, height: 800 }), adresa, { tema }, erori);
    await p.evaluate(async () => {
      // O tragere cu degetul: `de` e elementul atins, `dy` cât coboară
      window.trage = async (de, dy) => {
        const r = de.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
        const deget = (tip, yy, sfarsit) => { const e = new Event(tip, { bubbles: true, cancelable: true }), t = [{ clientX: x, clientY: yy }]; e.touches = sfarsit ? [] : t; e.changedTouches = t; de.dispatchEvent(e); };
        deget('touchstart', y);
        for (let i = 1; i <= 8; i++) { await new Promise(r => setTimeout(r, 16)); deget('touchmove', y + dy * i / 8); }
        deget('touchend', y + dy, true);
        await new Promise(r => setTimeout(r, 700));
      };
      comutaTab('tabFisa'); deschideClientaDinLista('Ana Exemplu');
    });
    const inchisa = () => p.evaluate(() => !document.getElementById('foaieProgres').getClientRects().length);
    const pregateste = async () => {
      await p.evaluate(async () => { await deschideFoaieProgres('greutate'); document.getElementById('foaieProgresCorp').insertAdjacentHTML('beforeend', '<div class="lista-sticla" style="height:2500px;padding:14px">Text sub titlu</div>'); });
      await p.waitForTimeout(500);
      ok(`${width} · deschisă de sus, titlul fără fundal`, await p.evaluate(() => !document.getElementById('foaieProgres').matches('.derulata') && !document.getElementById('foaieProgres').scrollTop));
      await p.evaluate(() => { document.getElementById('foaieProgres').scrollTop = 700; });
      await p.waitForSelector('#foaieProgres.derulata', { timeout: 5000 });
    };
    await pregateste();
    if (process.env.POZE) await p.screenshot({ path: `${process.env.POZE}/fer_${width}.png` });
    const s = await p.evaluate(() => { const f = document.getElementById('foaieProgres'), t = document.getElementById('foaieProgresTitlu'), r = t.getBoundingClientRect(), fr = f.getBoundingClientRect();
      return { derulat: f.scrollTop, titlu: Math.round(r.top - fr.top), deasupra: document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === t, fundal: getComputedStyle(t).backgroundColor }; });
    ok(`${width} · titlul rămâne sus`, s.derulat === 700 && s.titlu <= 20 && s.titlu >= 0 && s.deasupra && s.fundal !== 'rgba(0, 0, 0, 0)', s);
    await p.mouse.move(width / 2, 500);
    await p.mouse.wheel(60, 0);
    await p.waitForTimeout(200);
    const lateral = await p.evaluate(() => { const f = document.getElementById('foaieProgres'); return { mutata: f.scrollLeft, inPlus: f.scrollWidth - f.clientWidth }; });
    ok(`${width} · fără derulare laterală`, !lateral.mutata && !lateral.inPlus, lateral);
    await p.evaluate(() => trage(document.querySelector('#foaieProgresCorp > :last-child'), 200));
    ok(`${width} · din conținut, derulată, nu se închide`, !await inchisa());
    await p.evaluate(() => trage(document.getElementById('foaieProgresTitlu'), 200));
    ok(`${width} · de pe titlu se închide`, await inchisa());
    await pregateste();
    await p.evaluate(() => trage(document.querySelector('#foaieProgres > .fisa-scurta-maner'), 200));
    ok(`${width} · de pe mâner se închide`, await inchisa());
    // O listă care derulează separat în fereastră (Noutăți): în jos se întoarce ea, fereastra nu se închide
    const lista = await p.evaluate(async () => {
      const f = document.getElementById('cardNoutati'), l = document.getElementById('noutatiPopupLista'), deschisa = () => !!f.getClientRects().length;
      l.innerHTML = '<div style="height:2500px">x</div>';
      deschideFoaieCuFundal(document.getElementById('modalNoutatiBackdrop'), f);
      l.scrollTop = 600;
      const derulata = l.scrollTop;
      await trage(l, 200);
      const ramane = deschisa();
      l.scrollTop = 0;
      await trage(l, 200);
      return { derulata, ramane, inchisa: !deschisa() };
    });
    ok(`${width} · lista din fereastră`, lista.derulata === 600 && lista.ramane && lista.inchisa, lista);
    // Ferestrele din conversații: la fel, de pe titlu
    await p.evaluate(() => { const f = deschideFoaieChat('<h3 class="incasare-foaie-titlu">Titlu</h3><div style="height:2500px;flex-shrink:0">x</div>', ''); f.scrollTop = 600; });
    await p.waitForSelector('#fisaScurta.derulata', { timeout: 5000 });
    const chat = await p.evaluate(async () => {
      const f = document.getElementById('fisaScurta'), t = f.querySelector('.incasare-foaie-titlu'), sus = Math.round(t.getBoundingClientRect().top - f.getBoundingClientRect().top), x = getComputedStyle(f).overflowX;
      await trage(t, 200);
      return { sus, x, inchisa: !document.getElementById('fisaScurta') };
    });
    ok(`${width} · fereastra din conversații`, chat.sus >= 0 && chat.sus <= 20 && chat.x === 'hidden' && chat.inchisa, chat);
    // Toate ferestrele din pagină: derulate, mânerul și titlul stau în locul lor
    const rele = await p.evaluate(() => [...document.querySelectorAll('.incasare-foaie')].filter(f => {
      document.body.appendChild(f); f.hidden = false; f.style.cssText = 'display:flex;animation:none';
      f.insertAdjacentHTML('beforeend', '<div style="height:3000px;flex-shrink:0"></div>'); f.scrollTop = 900;
      const sus = f.getBoundingClientRect().top, rau = f.scrollTop !== 900 || [...f.querySelectorAll(':scope > .fisa-scurta-maner, :scope > .incasare-foaie-titlu')].some(e => e.getBoundingClientRect().top - sus > 20 || e.getBoundingClientRect().top < sus);
      f.remove(); return rau;
    }).map(f => f.id));
    ok(`${width} · toate ferestrele`, !rele.length, rele);
    ok(`${width} · fără erori`, !erori.length, erori);
    await p.close();
  }));
});
