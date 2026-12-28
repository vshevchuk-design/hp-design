// Composition check for hp-design prototypes: how the controls of a page sit
// together, and whether they travel while the window is resized. Runs in a page
// served from the repo root, like ../mobile-qa/probe.js.
//
//   const cp = await import('/.claude/skills/composition/probe.js?v=' + Date.now())
//   await cp.start({ pages: ['advisor-progress-reports-app'] })
//   cp.report()                          // again until it says DONE
//   cp.map('advisor-progress-reports-app')   // the lines of controls at every layout
import { ACTIVE, DIR, listPages, still } from '../mobile-qa/probe.js';

// The only widths where the layout may change (PROJECT-INSTRUCTIONS). Anything
// else is wrapping by accident: the controls move because they ran out of room.
const BREAKS = [1280, 1024, 768, 560]; // 1280: a second line for a full toolbar
const FROM = 1600, TO = 360, STEP = 16;
const LIMITS = { controls: 8, lines: 3, phoneLines: 5, contentAt: 0.45, wide: 640 };
const VIEW = 900;

const CONTROL = 'button,select,input:not([type=hidden]),textarea,a[class*="btn"],[role="combobox"],[role="switch"]';
// One unit = one thing the eye sees: a tab strip, a chip, a search field, a select
const GROUP = '[role="tablist"],.seg,.utabs,.tabs,.chips,.search,.inline-set,.pager,.pages,[role="radiogroup"],nav';
const CONTENT = 'table,[class*="cal"],[class*="week"],[class*="sched"],.mcards,.tablewrap,.empty,.skel,.recharts-responsive-container,.dl,form,[data-content]';
// A card, a form block or a list row also ends the zone of page controls
const BLOCK = '.card,.panel,article,fieldset,li,[class*="card"],[class*="tile"]';
const OVERLAY = '.mk,.menu,.listbox,.popover,.sheet,.dlg,.toast,[role="dialog"],[role="menu"],[role="listbox"],dialog';

let run = null;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const name = (e) => (e.getAttribute('aria-label') || e.placeholder || e.querySelector('input')?.placeholder || e.textContent || e.className || e.tagName).toString().trim().replace(/\s+/g, ' ').slice(0, 26);

function units(doc) {
  const win = doc.defaultView;
  const seen = (e) => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && !e.closest(OVERLAY) && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }); };
  const main = doc.querySelector('main') || doc.body;
  let content = [...main.querySelectorAll(CONTENT + ',' + BLOCK)].filter((e) => seen(e) && e.getBoundingClientRect().height > 30)[0];
  // a toolbar that sits inside the card, above its table, still counts as page controls
  const inner = content && content.matches(BLOCK) && [...content.querySelectorAll(CONTENT)].filter(seen)[0];
  if (inner && inner.matches('table,.mcards,.tablewrap')) content = inner;
  const top = content ? content.getBoundingClientRect().top + win.scrollY : null;
  const set = new Map();
  for (const c of doc.querySelectorAll(CONTROL)) {
    if (!seen(c) || c.closest('.savebar,.actionbar,footer,[class*="footbar"]')) continue;
    if (c.matches('.info,.infob,.iconbtn--info,[aria-label^="What "],[aria-label^="About "],[aria-label^="How "]') || c.getBoundingClientRect().height <= 24 && !c.closest('[class*="chip"]')) continue; // help marks are not controls of the page
    // a row of filter chips is one thing and may wrap
    let chip = c.closest('[class*="chip"]');
    while (chip?.parentElement?.closest('[class*="chip"]') && !chip.parentElement.matches('.chips') && chip.parentElement.querySelectorAll('button,a').length < 3) chip = chip.parentElement.closest('[class*="chip"]');
    const row = chip && chip.parentElement.querySelectorAll('[class*="chip"]').length > 1 && chip.parentElement;
    const u = c.closest(GROUP) || row || c;
    if (set.has(u) || (content && content.contains(u))) continue;
    const r = u.getBoundingClientRect();
    set.set(u, { el: u, name: name(u), bar: !main.contains(u), x: r.left, y: r.top + win.scrollY, r: r.right, b: r.bottom + win.scrollY, w: r.width, h: r.height, primary: c.matches('.btn--primary') });
  }
  const all = [...set.values()];
  return { all, above: all.filter((u) => !u.bar && (top === null || u.b <= top + 4)), top };
}

// Units that overlap vertically are on one line
function lines(list) {
  const out = [];
  for (const u of [...list].sort((a, b) => a.y - b.y || a.x - b.x)) {
    const l = out.find((o) => u.y < o.b - 4 && u.b > o.y + 4);
    if (l) { l.items.push(u); l.y = Math.min(l.y, u.y); l.b = Math.max(l.b, u.b); } else out.push({ y: u.y, b: u.b, items: [u] });
  }
  out.forEach((l) => l.items.sort((a, b) => a.x - b.x));
  return out;
}
const shape = (ls) => ls.map((l) => l.items.map((u) => u.name).join(' · ')).join('  /  ');
const nearBreak = (hi, lo) => BREAKS.some((b) => lo < b && hi >= b - 1);

async function checkPage(page, opts) {
  const res = { page, found: [], maps: [], states: 0, error: null };
  const add = (level, rule, text, state = '', w = 0) => {
    let f = res.found.find((x) => x.rule === rule && x.text === text);
    if (!f) res.found.push(f = { level, rule, text, states: new Set(), widths: new Set() });
    if (state) f.states.add(state); if (w) f.widths.add(w);
  };
  const frame = document.createElement('iframe');
  frame.style.cssText = `position:fixed;left:0;top:0;width:${FROM}px;height:${VIEW}px;border:0;opacity:.01;pointer-events:none;z-index:-1`;
  document.body.append(frame);
  try {
    await new Promise((ok, no) => { frame.onload = ok; setTimeout(() => no(new Error('did not load')), 20000); frame.src = page.startsWith('/') ? page : `${DIR}${page}.html`; });
    const doc = frame.contentDocument;
    await doc.fonts.ready; await sleep(250); still(doc);
    const buttons = [...doc.querySelectorAll('.mk button')];
    const states = buttons.length ? buttons.map((b, i) => ({ i, label: b.textContent.trim() })) : [{ i: -1, label: 'as opened' }];
    res.states = states.length;
    const open = async (s) => { if (s.i >= 0) { doc.querySelectorAll('.mk button')[s.i].click(); await sleep(90); } };

    // 1. Resize sweep, in every screen that has its own set of controls
    const swept = new Set();
    for (const s of states) {
      frame.style.width = '1440px'; await sleep(30); await open(s);
      const key = units(doc).above.map((u) => u.name).join('|');
      if (swept.has(key) || !key) continue;
      swept.add(key);
      if (swept.size > opts.screens) { res.skipped = (res.skipped || 0) + 1; continue; }
      let prev = null, travel = [];
      const map = [];
      for (let w = FROM; w >= TO; w -= STEP) {
        frame.style.width = w + 'px'; await sleep(0); frame.contentWindow.dispatchEvent(new Event('resize'));
        const u = units(doc), ls = lines(u.above), sh = shape(ls);
        if (prev && sh !== prev.sh) {
          const was = new Map(prev.ls.flatMap((l, i) => l.items.map((x) => [x.name, i])));
          const moved = ls.flatMap((l, i) => l.items.filter((x) => was.has(x.name) && was.get(x.name) !== i).map((x) => x.name));
          const appeared = u.above.length !== prev.count;
          if (!nearBreak(prev.w, w) && w >= 560 && moved.length) travel.push({ w, n: ls.length, was: prev.ls.length, moved });
          map.push({ w, n: ls.length, sh, appeared });
        } else if (!prev) map.push({ w, n: ls.length, sh });
        for (const l of ls) {
          if (l.items.length === 1 && prev?.ls.some((o) => o.items.length > 1 && o.items.some((x) => x.name === l.items[0].name)) && ls.length > 1 && w >= 768 && prev && prev.sh !== sh && !nearBreak(prev.w, w)) add('FAIL', 'left alone on a line', `"${l.items[0].name}" drops to its own line`, s.label, w);
          const hs = [...new Set(l.items.map((x) => Math.round(x.h)))];
          if (hs.length > 1 && Math.max(...hs) - Math.min(...hs) > 1 && Math.max(...hs) - Math.min(...hs) < 12) add('LOOK', 'heights differ on one line', `${l.items.map((x) => `"${x.name}" ${Math.round(x.h)}`).join(', ')}`, s.label);
        }
        for (const x of u.above) if (w >= 1024 && x.w > LIMITS.wide && x.el.matches('.search,select,.select,input')) add('LOOK', 'stretched control', `"${x.name}" is ${Math.round(x.w)}px wide`, s.label, w);
        prev = { w, ls, sh, count: u.above.length };
      }
      res.maps.push({ state: s.label, map });
      if (travel.length) add('FAIL', 'controls travel while resizing', `outside our breakpoints at ${travel.map((t) => `${t.w} (${t.was}→${t.n} lines, moves ${t.moved.slice(0, 3).map((m) => `"${m}"`).join(', ')}${t.moved.length > 3 ? ` +${t.moved.length - 3}` : ''})`).join('; ')}`, s.label);
      const counts = map.filter((m) => m.w >= 768 && !m.appeared).map((m) => m.n);
      if (counts.some((n, i) => i > 1 && n < counts[i - 1] && counts[i - 1] > counts[i - 2])) add('FAIL', 'lines jump back and forth', `${counts.join(' → ')} lines while the window only gets narrower`, s.label);
    }

    // 2. The pile above the content, and left edges, in every state
    for (const w of [1440, 1280, 1024, 768, 390]) {
      frame.style.width = w + 'px'; await sleep(40);
      let base = null;
      for (const s of states) {
        await open(s);
        const u = units(doc), ls = lines(u.above);
        const inView = u.all.filter((x) => x.y < VIEW && x.primary);
        if (inView.length > 1 && w === 1280) add('LOOK', 'several primary buttons', inView.map((x) => `"${x.name}"`).join(', '), s.label);
        if (u.top !== null) {
          const mk = doc.querySelector('.mk')?.getBoundingClientRect().height || 0;
          const at = (u.top - mk) / VIEW;
          // user's rule: tabs, search and filters take two rows at most on a phone
          if (w < 768) { const FI = '.search,.select,.seg,.mf-btn,.tf,[class*="chip"]'; const fl = lines(u.above.filter((x) => (x.el.matches(FI) || x.el.querySelector(FI)) && !x.el.closest('.dlg,.sheet') && !/^Sort/.test(x.name) && !x.el.closest('.secpick, .section-pick') && x.name !== doc.querySelector('h1,main h2')?.textContent.trim())); if (fl.length > 2) add('FAIL', 'filters take more than two rows on a phone', `${fl.length} rows: ${shape(fl).slice(0, 160)}`, s.label, w); }
          if (u.above.length > LIMITS.controls || ls.length > (w < 768 ? LIMITS.phoneLines : LIMITS.lines)) add('FAIL', 'pile of controls above the content', `${u.above.length} controls on ${ls.length} line${ls.length > 1 ? 's' : ''}: ${shape(ls).slice(0, 160)}`, s.label, w);
          else if (at > LIMITS.contentAt && u.above.length > 2) add('LOOK', 'content starts low', `at ${Math.round(at * 100)}% of a ${VIEW}px screen`, s.label, w);
          // 3. Same screen, other state: the content must not jump
          if (!base) base = { s, u, at: u.top - mk };
          else {
            const same = u.above.filter((x) => base.u.above.some((y) => y.name === x.name)).length;
            const shift = Math.round(u.top - mk - base.at);
            if (w >= 1024 && same && same >= base.u.above.length * 0.7 && Math.abs(shift) > 8) add('LOOK', 'content jumps between states', `${shift > 0 ? 'down' : 'up'} ${Math.abs(shift)}px after "${base.s.label}"`, s.label, w);
          }
        }
        if (w >= 1024) {
          const xs = ls.map((l) => Math.round(l.items[0].x)); const lo = Math.min(...xs);
          ls.forEach((l, i) => { const d = xs[i] - lo; if (d > 1 && d < 12) add('LOOK', 'left edges almost line up', `"${l.items[0].name}" is ${d}px off`, s.label, w); });
        }
      }
    }
  } catch (e) { res.error = e.message; } finally { frame.remove(); }
  return res;
}

export async function start({ pages = ACTIVE, screens = 6 } = {}) {
  const { names, unmatched } = await listPages(pages.filter((p) => !p.startsWith('/')));
  names.push(...pages.filter((p) => p.startsWith('/')));
  const me = run = { total: names.length, done: [], unmatched, t: Date.now(), ended: null };
  const queue = [...names];
  Promise.all(Array.from({ length: 3 }, async () => { while (queue.length) me.done.push(await checkPage(queue.shift(), { screens })); })).then(() => { me.ended = Date.now(); });
  return `started: ${names.length} page(s)${unmatched.length ? `; NO MATCH: ${unmatched.join(', ')}` : ''}`;
}
export function map(page) {
  const p = run?.done.find((x) => x.page === page);
  if (!p) return 'not checked yet';
  return p.maps.map((m) => `${m.state}\n` + m.map.map((x) => `  from ${x.w} down: ${x.n} line(s): ${x.sh}`).join('\n')).join('\n');
}
export function report({ perRule = 4 } = {}) {
  if (!run) return 'nothing started';
  if (!run.ended) return `RUNNING ${run.done.length}/${run.total}`;
  const out = [`DONE ${run.total} page(s), ${Math.round((run.ended - run.t) / 1000)}s`], clean = [];
  if (run.unmatched.length) out.push(`NOT CHECKED (no such page): ${run.unmatched.join(', ')}`);
  for (const p of run.done.sort((a, b) => a.page.localeCompare(b.page))) {
    if (p.error) { out.push(`\n${p.page}: NOT CHECKED (${p.error})`); continue; }
    if (!p.found.length) { clean.push(p.page + (p.maps.length ? '' : ' (no controls above the content)')); continue; }
    out.push(`\n${p.page} (${p.states} states${p.skipped ? `, ${p.skipped} screens NOT resized` : ''})`);
    const rules = [...new Set(p.found.sort((a, b) => a.level.localeCompare(b.level)).map((f) => f.rule))];
    for (const r of rules) {
      const fs = p.found.filter((f) => f.rule === r);
      fs.slice(0, perRule).forEach((f) => out.push(`  ${f.level} ${r}: ${f.text} [${[f.widths.size ? 'at ' + [...f.widths].sort((a, b) => b - a).join('/') : '', p.states > 1 ? [...f.states].slice(0, 3).join(', ') + (f.states.size > 3 ? ` +${f.states.size - 3}` : '') : ''].filter(Boolean).join('; ')}]`));
      if (fs.length > perRule) out.push(`       ... ${fs.length - perRule} more like this`);
    }
  }
  if (clean.length) out.push(`\nNO FINDINGS: ${clean.join('; ')}`);
  return out.join('\n');
}
