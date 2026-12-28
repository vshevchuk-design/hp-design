// Phone + tablet layout check for hp-design prototypes. Runs inside a browser
// page served from the repo root; loads each prototype in an iframe, walks its
// `.mk` state switcher at every width and measures what is actually rendered.
//
//   const qa = await import('/.claude/skills/mobile-qa/probe.js')
//   await qa.start()   // the ACTIVE list, or { pages: ['advisor-scheduling-app'] }
//   qa.report()   // call again until it says DONE
//
// Ideas taken from help-me-test/free-qa-skills (mobile-viewport-audit) and
// jezweb/claude-skills (responsiveness-check), both MIT; the rules are ours.

// Pages still being designed. Everything up to and including Advisors is already
// with the developers. Add new prototypes here; remove them at handoff.
export const ACTIVE = [
  'advising-action-items-app', 'advisor-progress-reports-app', 'progress-report-instructor-form-app', 'advisor-scheduling-app',
  'advisor-settings-*', 'arm-admin-*', 'assistant-*-app',
  'advisor-sl-*', 'advisor-st-*', 'advisor-ai-*', 'advisor-sch-*', 'advisor-us-*', 'advisor-rp-*', 'analytics-*',
];
// Lists of links and viewer pages: nothing to test in them
export const NOT_PAGES = new Set(['advisor-settings-app', 'arm-admin-app', 'arm-admin-pages', 'analytics-app', 'advisor-pages-app']);

export const DIR = '/docs/designs/';
const PHONE = 768; // below: phone rules
const TABLE_MIN = 1024; // below: tables must be cards
const MIN_TAP = 24; // WCAG 2.2 AA. Not 44: DS controls are 32-40px on purpose
const MIN_INPUT_FONT = 16; // iOS Safari zooms the page on focus below this

let run = null;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function listPages(patterns) {
  const html = await (await fetch(DIR)).text();
  const all = [...html.matchAll(/href="([^"/]+)\.html"/g)].map((m) => m[1]);
  const names = new Set();
  const unmatched = [];
  for (const p of patterns) {
    const re = new RegExp('^' + p.replace(/\.html$/, '').replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$');
    const hit = all.filter((n) => re.test(n));
    if (!hit.length) unmatched.push(p);
    hit.filter((n) => !NOT_PAGES.has(n) || n === p).forEach((n) => names.add(n));
  }
  return { names: [...names], unmatched };
}

function label(e) {
  const cls = typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : '';
  const text = (e.getAttribute('aria-label') || e.placeholder || e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 28);
  return e.tagName.toLowerCase() + (e.id ? '#' + e.id : cls) + (text ? ` "${text}"` : '');
}

// Same component, many instances -> one line in the report
export function kind(e) {
  const cls = typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : '';
  if (cls) return e.tagName.toLowerCase() + cls;
  const near = e.parentElement.closest('[class]');
  return (near ? '.' + String(near.className).trim().split(/\s+/)[0] + ' ' : '') + e.tagName.toLowerCase();
}

function measure(win, doc, add) {
  const vw = win.innerWidth;
  const vh = win.innerHeight;
  const css = (e, pseudo) => win.getComputedStyle(e, pseudo);
  const inSwitcher = (e) => e.closest('.mk');
  const visible = (e) => {
    const r = e.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && !inSwitcher(e) && !e.closest('[inert],[aria-hidden="true"]') &&
      e.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  };
  const everything = [...doc.body.querySelectorAll('*')];

  // 1. Sideways scroll
  const extra = doc.scrollingElement.scrollWidth - vw;
  if (extra > 1) {
    const wide = everything
      .filter((e) => visible(e) && e.getBoundingClientRect().right > vw + 1)
      .filter((e) => {
        for (let p = e.parentElement; p && p !== doc.body; p = p.parentElement) {
          if (css(p).overflowX !== 'visible') return false; // scrolls or clips on its own
        }
        return true;
      });
    add('FAIL', 'page scrolls sideways', wide.length ? label(wide[wide.length - 1]) : 'cause not found', `+${extra}px`);
  }

  // 2. Table below 1024
  if (vw < TABLE_MIN) {
    for (const t of doc.querySelectorAll('table,[role=table],[role=grid]')) {
      if (!visible(t) || t.closest('[role=dialog] .calendar,.calendar,.cal')) continue;
      if (!t.querySelector('th,[role=columnheader]')) continue; // layout table (release emails)
      const row = [...t.querySelectorAll('tr,[role=row]')].find((r) => visible(r) && r.children.length > 1);
      if (!row) continue;
      const tops = [...row.children].filter(visible).map((c) => Math.round(c.getBoundingClientRect().top));
      if (tops.length > 2 && new Set(tops).size === 1) add('CHECK', 'table below 1024px (rule: cards)', label(t), `${tops.length} columns`);
    }
  }

  if (vw < PHONE) {
    // 3. iOS zoom on focus
    for (const e of doc.querySelectorAll('input,textarea,select,[contenteditable=true]')) {
      if (/^(checkbox|radio|range|file|hidden|button|submit|color)$/.test(e.type || '') || !visible(e)) continue;
      const size = parseFloat(css(e).fontSize);
      // Rich text boxes are less predictable than real inputs, so those need a look on a phone
      if (size < MIN_INPUT_FONT) add(e.isContentEditable ? 'CHECK' : 'FAIL', 'input zooms the page on iPhone (text under 16px)', kind(e), `${size}px`, label(e));
    }

    // 4. Tap targets under 24px
    const hitBox = (e) => {
      let host = e;
      if (/^(checkbox|radio)$/.test(e.type || '')) host = e.closest('label') || (e.id && doc.querySelector(`label[for="${CSS.escape(e.id)}"]`)) || e;
      else if (/^(INPUT|TEXTAREA)$/.test(e.tagName)) host = e.parentElement; // the bordered box around the bare input
      const r = host.getBoundingClientRect();
      let w = r.width;
      let h = r.height;
      for (const pseudo of ['::before', '::after']) {
        const s = css(host, pseudo); // a stretched pseudo-element makes the whole row tappable
        if (s.content !== 'none' && s.position === 'absolute') {
          w = Math.max(w, parseFloat(s.width) || 0);
          h = Math.max(h, parseFloat(s.height) || 0);
        }
      }
      return { e, w, h, cx: r.left + r.width / 2, cy: r.top + r.height / 2, r };
    };
    const targets = [...doc.querySelectorAll('a[href],button,input,select,textarea,summary,[role=button],[role=tab],[role=menuitem]')]
      .filter((e) => visible(e) && !e.disabled).map(hitBox);
    for (const t of targets) {
      if (t.w >= MIN_TAP && t.h >= MIN_TAP) continue;
      if (t.e.closest('.chip,.pick')) continue; // people aim at the whole chip, not its × (user, 2026-12-28)
      if (css(t.e).display === 'inline' && t.e.parentElement.textContent.trim().length > t.e.textContent.trim().length + 1) continue; // link inside a sentence
      const row = t.e.parentElement.closest('button,a,label,[onclick],[role=button],tr,li,[class*=card],[class*=row]');
      if (row && css(row).cursor === 'pointer') continue; // the whole row is tappable
      const crowded = targets.some((o) => {
        if (o === t || o.e.contains(t.e) || t.e.contains(o.e)) return false;
        const dx = Math.max(o.r.left - t.cx, 0, t.cx - o.r.right);
        const dy = Math.max(o.r.top - t.cy, 0, t.cy - o.r.bottom);
        return Math.hypot(dx, dy) < MIN_TAP / 2;
      });
      add(crowded ? 'FAIL' : 'CHECK', 'tap target under 24px', kind(t.e), `${Math.round(t.w)}x${Math.round(t.h)}${crowded ? ' crowded' : ''}`, label(t.e));
    }

    // 5. Fixed bars eating the screen (sheets and dialogs are meant to cover it)
    let covered = 0;
    const bars = [];
    for (const e of everything) {
      const pos = css(e).position;
      if ((pos !== 'fixed' && pos !== 'sticky') || !visible(e) || e.closest('dialog,[role=dialog],[popover],.sheet')) continue;
      const r = e.getBoundingClientRect();
      if (r.width < vw * 0.5 || r.height > vh * 0.8) continue;
      const atEdge = r.top <= 1 || r.bottom >= vh - 1;
      if (!atEdge || bars.some((b) => b.contains(e))) continue;
      bars.push(e);
      covered += r.height;
    }
    if (covered / vh > 0.3) add('CHECK', 'fixed bars take over 30% of the screen', bars.map(label).join(' + ').slice(0, 80), `${Math.round((covered / vh) * 100)}%`);
  }

  // 6. Text cut off with no ellipsis
  for (const e of everything) {
    // cheap size test first; style and visibility only for the few that overflow
    if (e.children.length || e.clientWidth < 8 || e.scrollWidth <= e.clientWidth + 1 || !e.textContent.trim() || !visible(e)) continue;
    const s = css(e);
    if (s.overflowX !== 'visible' && s.overflowX !== 'auto' && s.overflowX !== 'scroll' && s.textOverflow !== 'ellipsis') {
      add('CHECK', 'text cut off without an ellipsis', kind(e), `${e.scrollWidth - e.clientWidth}px hidden`, label(e));
    }
  }
}

function checkViewportMeta(doc, add) {
  const m = doc.querySelector('meta[name=viewport]');
  if (!m) return add('FAIL', 'no viewport meta tag', 'head', '');
  const max = parseFloat((m.content.match(/maximum-scale\s*=\s*([\d.]+)/) || [])[1]);
  if (/user-scalable\s*=\s*(no|0)/.test(m.content) || max < 2) add('FAIL', 'pinch zoom is blocked', 'head', m.content);
}

export function still(doc) {
  if (doc.getElementById('qa-still')) return;
  const s = doc.createElement('style');
  s.id = 'qa-still';
  s.textContent = '*,*::before,*::after{transition:none!important;animation-duration:.001s!important;animation-delay:0s!important}';
  doc.head.append(s);
}

async function checkPage(name, opts) {
  const page = { name, states: 0, controls: 0, findings: new Map(), error: null };
  const frame = document.createElement('iframe');
  frame.style.cssText = `position:fixed;left:0;top:0;border:0;height:844px;width:${opts.widths[0]}px`;
  frame.src = `${DIR}${name}.html`;
  const loaded = new Promise((ok, no) => {
    frame.onload = ok;
    setTimeout(() => no(new Error('did not load in 20s')), 20000);
  });
  document.body.append(frame);
  try {
    await loaded;
    await sleep(400);
    if (frame.contentDocument.querySelector('iframe')) throw new Error('viewer page: check its -app file instead');
    const count = opts.states ? frame.contentDocument.querySelectorAll('.mk button').length : 0;
    page.states = Math.max(count, 1);
    for (const width of opts.widths) {
      frame.style.width = width + 'px';
      await sleep(80);
      for (let i = 0; i < page.states; i++) {
        let state = 'as opened';
        if (count) {
          const btn = frame.contentDocument.querySelectorAll('.mk button')[i];
          if (!btn) continue;
          state = btn.textContent.trim();
          btn.click();
          await sleep(120);
        }
        const doc = frame.contentDocument;
        still(doc);
        const add = (level, rule, where, detail, example) => {
          const key = `${rule}|${where}`;
          const f = page.findings.get(key) || { level, rule, where, details: new Set(), widths: new Set(), states: new Set(), examples: new Set() };
          if (level === 'FAIL') f.level = level;
          if (example) f.examples.add(example);
          f.details.add(detail);
          f.widths.add(width);
          f.states.add(state);
          page.findings.set(key, f);
        };
        if (width === opts.widths[0] && i === 0) checkViewportMeta(doc, add);
        measure(frame.contentWindow, doc, add);
        page.controls = Math.max(page.controls, doc.querySelectorAll('a[href],button,input,select,textarea').length);
      }
    }
  } catch (err) {
    page.error = err.message;
  } finally {
    frame.remove();
  }
  return page;
}

export async function start({ pages = ACTIVE, widths = [360, 390, 768, 1023], states = true } = {}) {
  const { names, unmatched } = await listPages(pages);
  const me = { total: names.length, done: [], unmatched, widths, started: Date.now(), ended: null };
  run = me;
  const queue = [...names];
  Promise.all(Array.from({ length: 4 }, async () => {
    while (queue.length) me.done.push(await checkPage(queue.shift(), { widths, states }));
  })).then(() => { me.ended = Date.now(); });
  return `started: ${names.length} page(s)${unmatched.length ? `; NO MATCH: ${unmatched.join(', ')}` : ''}`;
}

export function report({ perPage = 12 } = {}) {
  if (!run) return 'nothing started';
  if (!run.ended) return `RUNNING ${run.done.length}/${run.total}`;
  const out = [`DONE ${run.total} page(s), widths ${run.widths.join('/')}, ${Math.round((run.ended - run.started) / 1000)}s`];
  if (run.unmatched.length) out.push(`NOT CHECKED (no such page): ${run.unmatched.join(', ')}`);
  const clean = [];
  for (const p of run.done.sort((a, b) => a.name.localeCompare(b.name))) {
    if (p.error) { out.push(`\n${p.name}: NOT CHECKED (${p.error})`); continue; }
    const list = [...p.findings.values()].sort((a, b) => b.level.localeCompare(a.level));
    if (!list.length) { clean.push(`${p.name} (${p.states} state${p.states > 1 ? 's' : ''}, ${p.controls} controls)`); continue; }
    out.push(`\n${p.name} (${p.states} state${p.states > 1 ? 's' : ''})`);
    for (const f of list.slice(0, perPage)) {
      const st = [...f.states];
      out.push(`  ${f.level} ${f.rule}: ${f.where}${f.examples.size ? ` x${f.examples.size}, e.g. ${[...f.examples][0]}` : ''} [${[...f.details].sort((a, b) => b.includes('crowded') - a.includes('crowded')).slice(0, 3).join(', ')}] at ${[...f.widths].join('/')}; ${st.length === p.states ? 'every state' : st.slice(0, 3).join(', ') + (st.length > 3 ? ` +${st.length - 3}` : '')}`);
    }
    if (list.length > perPage) out.push(`  ... ${list.length - perPage} more`);
  }
  if (clean.length) out.push(`\nNO FINDINGS: ${clean.join('; ')}`);
  return out.join('\n');
}
