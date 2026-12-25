// Fără browser: sintaxa, aceeași versiune peste tot, fișierele din cache există în repo, fără BOM
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
const ACASA = path.join(__dirname, '..'), RADACINA = process.env.RADACINA || ACASA;
const cale = f => fs.existsSync(path.join(RADACINA, f)) ? path.join(RADACINA, f) : path.join(ACASA, f), text = f => fs.readFileSync(cale(f), 'utf8');
let gresite = 0;
const ok = (ce, bine, detalii) => { if (!bine) gresite++; console.log(`${bine ? 'ok    ' : 'GREȘIT'} ${ce}${bine ? '' : ' → ' + JSON.stringify(detalii)}`); };

for (const f of ['app.js', 'sabloane.js', 'corp.js', 'sw.js']) {
  let eroare = '';
  try { execFileSync(process.execPath, ['--check', cale(f)], { stdio: 'pipe' }); } catch (e) { eroare = String(e.stderr).slice(0, 300); }
  ok(`sintaxa din ${f}`, !eroare, eroare);
}
for (const f of ['index.html', 'style.css', 'app.js', 'sw.js']) ok(`${f} fără BOM`, text(f).charCodeAt(0) !== 0xFEFF);

const html = text('index.html'), sw = text('sw.js');
const versiuni = [/bfit-cache-v(\d+)/.exec(sw)?.[1], ...['style.css', 'app.js', 'sabloane.js', 'corp.js'].map(f => new RegExp(f.replace('.', '\\.') + '\\?v=fitFinal(\\d+)').exec(html)?.[1])];
ok('aceeași versiune în sw.js și index.html', versiuni.every(v => v && v === versiuni[0]), versiuni);

const urmarite = new Set(execFileSync('git', ['ls-files'], { cwd: ACASA }).toString().split('\n').map(s => s.trim()));
const cerute = [.../ASSETS_TO_CACHE = \[([\s\S]*?)\]/.exec(sw)[1].matchAll(/'\.\/([^']+)'/g)].map(m => m[1])
  .concat([...html.matchAll(/<script[^>]+src="([^"?:]+)/g)].map(m => m[1]));
ok('fișierele cerute la pornire sunt în repo', cerute.every(f => urmarite.has(f)), cerute.filter(f => !urmarite.has(f)));
ok('CNAME', text('CNAME').trim() === 'app.beatrixyvett.com');

const iduri = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]), duble = iduri.filter((x, i) => iduri.indexOf(x) !== i);
ok('fără ID-uri duble în index.html', !duble.length, duble);
console.log(gresite ? `fișiere: ${gresite} greșite` : 'fișiere: totul bine');
process.exit(gresite ? 1 : 0);
