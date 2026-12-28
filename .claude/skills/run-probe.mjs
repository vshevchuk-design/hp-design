// Runs a skill's probe.js in headless Chrome, several windows at once, and prints one report.
//   node .claude/skills/run-probe.mjs composition 'analytics-*' advisor-st-notes [--jobs=5]
// --together: all pages in one window and one report (consistency needs this to compare pages with each other).
// Needs the repo root served; the address is taken from PROBE_BASE (default http://localhost:8743).
import http from 'node:http'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const args = process.argv.slice(2), jobs = +(args.find((a) => a.startsWith('--jobs='))?.slice(7) || 5);
const [skill, ...pats] = args.filter((a) => !a.startsWith('--'));
const base = process.env.PROBE_BASE || 'http://localhost:8743', LIMIT = 540000;
const all = [...(await (await fetch(base + '/docs/designs/')).text()).matchAll(/href="([^"/]+)\.html"/g)].map((m) => m[1]);
const skip = new Set(['advisor-settings-app', 'arm-admin-app', 'arm-admin-pages', 'analytics-app', 'advisor-pages-app', 'advisor-pages', 'analytics']);
const pages = [...new Set(pats.flatMap((p) => { const re = new RegExp('^' + p.replace(/\*/g, '.*') + '$'); const hit = all.filter((n) => re.test(n) && (!skip.has(n) || n === p)); if (!hit.length) console.log('NO SUCH PAGE: ' + p); return hit; }))];
const units = args.includes('--together') ? [pages.join(',')] : pages;
const queue = [...units], got = new Map();
const wait = new Map();
const srv = http.createServer((q, s) => { let b = ''; q.on('data', (d) => (b += d)); q.on('end', () => { s.end(); wait.get(q.url.slice(2))?.(b); }); }).listen(0, '127.0.0.1');
await new Promise((r) => srv.on('listening', r)); const port = srv.address().port, t0 = Date.now();
const file = path.resolve(`.claude/skills/.probe-run-${process.pid}.html`);
fs.writeFileSync(file, `<!doctype html><title>probe</title><script type="module">const q=new URLSearchParams(location.search);let t;try{const m=await import('/.claude/skills/'+q.get('s')+'/probe.js?v='+Date.now());await m.start({pages:q.get('p').split(',')});for(;;){t=await m.report();if(!/^RUNNING/.test(t))break;await new Promise(r=>setTimeout(r,300))}}catch(e){t='NOT CHECKED: '+e.message}fetch('http://127.0.0.1:${port}/r'+q.get('i'),{method:'POST',mode:'no-cors',body:t})</script>`);
await Promise.all(Array.from({ length: jobs }, async () => {
  for (let p; (p = queue.shift()); ) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'probe-'));
    const c = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--disable-gpu', '--no-first-run', `--user-data-dir=${dir}`, '--window-size=1600,900', '--remote-debugging-port=0', `${base}/.claude/skills/.probe-run-${process.pid}.html?s=${skill}&i=${units.indexOf(p)}&p=${p}`], { stdio: 'ignore' });
    got.set(p, await new Promise((r) => { wait.set(String(units.indexOf(p)), r); setTimeout(() => r('NOT CHECKED: took too long'), Math.max(20000, Math.min(units.length > 1 ? 180000 : LIMIT, LIMIT - (Date.now() - t0)))); }));
    c.kill(); await new Promise((r) => { c.on('exit', r); setTimeout(r, 2000); }); fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}));
srv.close(); fs.rmSync(file, { force: true });
for (const p of units) console.log(`### ${p.length > 90 ? pages.length + ' pages together' : p}\n${got.get(p).replace(/^DONE.*\n+/, '')}`);
console.log(`\n${pages.length} page(s), ${Math.round((Date.now() - t0) / 1000)}s`); process.exit();
