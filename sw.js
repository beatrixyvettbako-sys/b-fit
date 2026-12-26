const CACHE_NAME = 'bfit-cache-v332';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './sabloane.js',
  './corp.js',
  './vendor/supabase-2.118.0.js',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-blue.png',
  './icon-petrol.png',
  './icon-mov.png',
  './icon-red.png',
  './icon-orange.png',
  './icon-green.png',
  './icon-graphite.png'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // cache: 'reload' ocolește cache-ul HTTP (GitHub Pages: max-age=600), ca să nu salvăm o versiune veche
      return cache.addAll(ASSETS_TO_CACHE.map((url) => new Request(url, { cache: 'reload' })));
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Notificări push: mesajul vine criptat de la Worker-ul B-Fit, cu titlul și textul deja compuse
// Ca în WhatsApp: o singură notificare pe conversație (și pe tip, la rest), cu textele una sub alta.
// Pe Android, iconița mare a unei notificări singure stă în dreapta, iar a uneia dintr-un grup în stânga, ca avatarul din WhatsApp.
// De aceea avatarul (la mesaje) sau sigla (la rest) apar abia când telefonul e pe cale să le grupeze, iar până atunci iconița e transparentă:
// fără ea, Android pune prima literă a domeniului („A” de la app.beatrixyvett.com). Pe calculator rămân avatarul și sigla.
const E_ANDROID = /Android/i.test(self.navigator.userAgent);
const E_SAFARI = /AppleWebKit(?!.*Chrome)/.test(self.navigator.userAgent); // iPhone, iPad și Safari pe Mac: iconița e mereu a aplicației
const PRAG_GRUP = 2; // de la câte notificări le strânge Android 16 într-un grup (config_autoGroupAtCount)
const PAUZA_GRUP = 1500; // le grupează la 3 secunde după ce apar; una schimbată după aceea iese din grup pentru alte 3 secunde
// Notificările din Chrome se grupează singure abia de la Android 16; pe cele mai vechi, avatarul ar rămâne în dreapta
const grupeazaSingur = async () => {
  const v = self.navigator.userAgentData && await self.navigator.userAgentData.getHighEntropyValues(['platformVersion']).catch(() => null);
  return parseInt(v && v.platformVersion, 10) >= 16;
};
const SIGLA = './icon-192.png';
const FARA_ICONITA = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgAQMAAADYVuV7AAAAA1BMVEUAAACnej3aAAAAAXRSTlMAQObYZgAAABJJREFUeNpjYBgFo2AUjILhCQAE4AAB+I3MKgAAAABJRU5ErkJggg==';

const iconitaMare = async (titlu, tag, poza) => {
  if (E_SAFARI) return SIGLA;
  const desen = tag.startsWith('chat-') ? avatarRotund(titlu, poza) : E_ANDROID ? avatarRotund('', SIGLA) : null;
  return await Promise.resolve(desen).catch(() => null) || SIGLA;
};
const arataNotificare = (titlu, o) => self.registration.showNotification(titlu, { badge: './badge-96.png', ...o });
const puneIconita = async (n) => {
  const icon = await iconitaMare(n.title, n.tag, n.data.poza);
  const acum = (await self.registration.getNotifications({ tag: n.tag }))[0];
  if (!acum || acum.data.iconita || acum.timestamp !== n.timestamp) return; // între timp ștearsă, schimbată deja sau cu un mesaj nou
  await arataNotificare(n.title, { icon, body: n.body, tag: n.tag, silent: true, timestamp: n.timestamp, data: { ...n.data, iconita: true } });
};

self.addEventListener('push', (event) => {
  let m = {};
  try { m = event.data ? event.data.json() : {}; } catch (e) {}
  event.waitUntil((async () => {
    const chat = m.tip === 'mesaj_nou';
    const tag = chat ? 'chat-' + (m.titlu || '') : 'tip-' + (m.tip || '');
    const anterioara = (await self.registration.getNotifications({ tag }))[0];
    if (E_SAFARI && anterioara) anterioara.close(); // Safari nu o înlocuiește pe cea cu același tag: ar rămâne amândouă, cu mesajele repetate
    const linii = [m.corp || ''].concat((anterioara && anterioara.data && anterioara.data.linii) || []).slice(0, 6); // cel nou primul: strânsă, notificarea arată doar primul rând
    const titlu = m.titlu || 'B-Fit';
    const icon = E_ANDROID ? FARA_ICONITA : await iconitaMare(titlu, tag, m.poza);
    await arataNotificare(titlu, { icon, body: linii.join('\n'), tag, renotify: true, data: { url: m.url || './', linii, poza: m.poza, iconita: !E_ANDROID } });
    // Pe Android, iconițele se pun chiar înainte ca telefonul să grupeze notificările, fără sunet, și doar la cele rămase pe ecran
    if (!E_ANDROID || !await grupeazaSingur()) return;
    if (m.poza) fetch(m.poza).then((r) => r.blob()).catch(() => {}); // poza ajunge în cache până e nevoie de ea
    await new Promise((gata) => setTimeout(gata, PAUZA_GRUP));
    const acum = await self.registration.getNotifications();
    if (acum.length < PRAG_GRUP) return;
    await Promise.all(acum.filter((n) => n.data && !n.data.iconita).map(puneIconita));
  })());
});

// Poza de profil tăiată rotund; fără poză (sau fără rețea), cercul în culoarea aplicației cu inițialele („Ana Pop” → „AP”).
// Rezultatul e o imagine data: pentru notificare
async function avatarRotund(nume, poza) {
  if (typeof OffscreenCanvas === 'undefined') return null;
  const latura = 192;
  const canvas = new OffscreenCanvas(latura, latura);
  const ctx = canvas.getContext('2d', { willReadFrequently: true }); // fără placa video: cu aplicația în fundal, desenul ieșea gol
  ctx.beginPath();
  ctx.arc(latura / 2, latura / 2, latura / 2, 0, Math.PI * 2);
  const imagine = poza && await fetch(poza, { signal: AbortSignal.timeout(4000) })
    .then((r) => r.ok ? r.blob() : null).then((b) => b && createImageBitmap(b)).catch(() => null);
  if (imagine) {
    ctx.clip();
    ctx.drawImage(imagine, 0, 0, latura, latura);
  } else {
    const initiale = (nume || '').trim().split(/\s+/).slice(0, 2).map((p) => p.charAt(0)).join('').toUpperCase();
    if (!initiale) return null;
    ctx.fillStyle = '#335c8f';
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = `700 ${initiale.length > 1 ? 76 : 92}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initiale, latura / 2, latura / 2 + 4);
  }
  const octeti = new Uint8Array(await (await canvas.convertToBlob({ type: 'image/png' })).arrayBuffer());
  let binar = '';
  for (let i = 0; i < octeti.length; i += 0x8000) binar += String.fromCharCode.apply(null, octeti.subarray(i, i + 0x8000));
  return 'data:image/png;base64,' + btoa(binar);
}

// Atingerea notificării: aplicația deschisă trece în prim-plan cu panoul de notificări; altfel se deschide
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = new URL((event.notification.data && event.notification.data.url) || './', self.registration.scope).href;
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ferestre) => {
    const deschisa = ferestre.find((f) => f.url.startsWith(self.registration.scope));
    if (deschisa) {
      deschisa.postMessage({ tip: 'deschide-notificari' });
      return deschisa.focus();
    }
    return self.clients.openWindow(url);
  }));
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Cererile către backend-ul Supabase și către Worker-ul pozelor (R2) merg exclusiv prin rețea
  if (url.hostname.includes('supabase.co') || url.hostname.endsWith('workers.dev')) {
    event.respondWith(fetch(event.request));
    return;
  }

  // Pagina (index.html): întâi rețeaua, ca o versiune nouă publicată să apară de la prima deschidere;
  // copia din cache rămâne doar pentru offline
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request, { cache: 'no-cache' })
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseToCache));
          }
          return networkResponse;
        })
        .catch(() => caches.match(event.request).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  // Strategie Stale-While-Revalidate pentru resursele statice (GitHub Pages);
  // no-cache = verifică mereu cu serverul în loc să folosească o copie HTTP de până la 10 minute
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request, { cache: 'no-cache' })
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && (networkResponse.type === 'basic' || networkResponse.type === 'cors')) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          // Fallback offline silențios dacă lipsește conexiunea
        });

      return cachedResponse || fetchPromise;
    })
  );
});